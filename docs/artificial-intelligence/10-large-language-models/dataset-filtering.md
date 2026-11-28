---
title: Veri kümesi filtreleme (Dataset Filtering)
description: Ham web verisinin neden filtrelendiği, URL, dil, kural tabanlı, tekrar, model tabanlı ve zararlı içerik filtreleri, C4, Gopher ve FineWeb kuralları, Python ile sezgisel kalite filtresi, dil tespiti, eşik seçimi ve kişisel veri maskeleme, filtrelerin önyargı ve bedeli.
---

# Veri kümesi filtreleme (Dataset Filtering)

Web'den toplanan ham metnin büyük kısmı bir dil modeline öğretmek istemeyeceğiniz şeylerdir: menüler, çerez uyarıları, spam, anlamsız sembol yığınları, zararlı içerik. Veri kümesi filtreleme (**dataset filtering**), bu metinleri kurallar ve küçük modeller yardımıyla ayıklama işidir. Bu sayfada büyük veri kümelerinde kullanılan gerçek filtreleri görecek, bir kısmını Python ile Türkçe ve İngilizce örnekler üzerinde deneyeceksiniz.

::: info Bu konuda
- Ham web neden doğrudan kullanılamaz?
- Filtre türleri: URL, dil, kural tabanlı, tekrar, model tabanlı, kişisel veri
- C4, Gopher ve FineWeb'in kuralları
- Python ile sezgisel bir kalite filtresi ve basit bir dil tespiti
- Kalite sınıflandırıcıları ve eşik seçimi (FineWeb-Edu)
- Engel listelerinin yan etkileri ve kişisel verinin maskelenmesi
- Her filtrenin bir bedeli vardır
:::

## Ham web neden doğrudan kullanılamaz?

Common Crawl, 2008'den beri web'i düzenli olarak tarayan ve arşivini ücretsiz yayımlayan kar amacı gütmeyen bir kuruluştur. Google'ın T5 modelini anlatan 2019 tarihli makaleye göre, Common Crawl'un her ay taradığı sayfalardan yaklaşık 20 TB metin çıkıyordu. Makaleyi yazan ekip aynı yerde, bu metnin büyük kısmının doğal dil olmadığını da söyler: menüler, hata mesajları ve tekrarlanan kalıp metinler.

Bir web sayfasından çıkarılmış ham metin şöyle görünebilir:

```text
Ana sayfa | Hakkımızda | İletişim | Giriş yap | Sepet (0)
Bu site çerez kullanır. Devam ederek çerez politikamızı kabul etmiş olursunuz.
Mercimek çorbası için önce soğanı yağda kavurun. Ardından mercimeği ekleyin.
© 2024 Tüm hakları saklıdır.
```

Dört satırdan yalnızca biri bir modele öğretmek isteyeceğiniz türden bir metindir. Filtrelemenin amacı, bu oranı trilyonlarca token boyunca otomatik olarak düzeltmektir. Token, modelin okuduğu metin parçasıdır; bir kelime ya da kelime parçası gibi düşünebilirsiniz. Ayrıntılar: [Tokenizasyon hattı](./tokenization-pipeline).

Filtreleme, [Veri küratörlüğü](./data-curation) hattının bir adımıdır. Aynı metnin kopyalarını ayıklamak ayrı bir adım olarak [Yinelenen verinin ayıklanması](./data-deduplication) konusunda anlatılır.

::: tip Akılda tutun
Ham web, eğitim verisi değil, eğitim verisinin hammaddesidir. Filtrelerin işi, bu hammaddeden modele öğretmek istediğiniz metni ayırmaktır.
:::

## Filtre türleri

Büyük veri kümelerinde filtreler genellikle ucuzdan pahalıya doğru sıralanır. Ucuz kurallar verinin büyük kısmını attıktan sonra, daha pahalı modeller kalan küçük kısım üzerinde çalışır.

<LlmDatasetFilteringStagesDiagram />

| Tür | Neye bakar? | Örnek |
| --- | --- | --- |
| URL filtresi | Sayfanın adresi | Yetişkin içerikli alan adlarının engel listesi |
| Dil tespiti | Metnin hangi dilde olduğu | fastText adlı küçük modelin dil puanı |
| Kural tabanlı kalite | Uzunluk, sembol oranı, noktalama gibi ölçümler | "Belge en az 50 kelime olmalı" |
| Tekrar kuralları | Belgenin kendi içindeki tekrar | "Satırların %30'undan fazlası aynıysa at" |
| Model tabanlı kalite | Küçük bir sınıflandırıcının verdiği puan | Eğitsel değer puanı 3'ün altındaysa at |
| Zararlı içerik | Belirli kelimeler ya da bir sınıflandırıcı | Kötü kelime listesi |
| Kişisel veri | E-posta, telefon, IP adresi kalıpları | Adresleri `<EPOSTA>` gibi bir etiketle değiştir |

## Kural tabanlı (sezgisel) filtreler

En yaygın filtreler, insanların yazdığı basit kurallardır. Bu kurallara sezgisel (**heuristic**) denir: kesin bir doğruluk garantisi yoktur, ama çoğu durumda işe yarayan pratik kurallardır. Yapay zekada "sezgisel" sözcüğünün genel anlamını [Sezgisel arama](../03-fundamentals/heuristic-search) konusunda görmüştünüz; buradaki kullanım aynı fikrin veri temizliğine uygulanmasıdır.

### C4'ün kuralları

2019'da T5 makalesiyle yayımlanan C4 (**Colossal Clean Crawled Corpus**), Common Crawl'dan yaklaşık 750 GB temiz İngilizce metin çıkardı. Makalede listelenen kurallar şunlardır:

- Yalnızca nokta, ünlem, soru işareti ya da tırnak gibi bir bitiş işaretiyle biten satırlar tutulur.
- Üç cümleden kısa sayfalar atılır, en az beş kelime içeren satırlar tutulur.
- "Kirli, ahlak dışı ya da başka biçimde kötü kelimeler" listesindeki bir kelimeyi içeren sayfa atılır.
- "Javascript" kelimesini içeren satırlar atılır (bunlar genellikle "JavaScript'i etkinleştirin" uyarılarıdır).
- "lorem ipsum" geçen sayfalar atılır (bu, tasarımcıların kullandığı yer tutucu metindir).
- Süslü parantez (`{` ya da `}`) içeren sayfalar atılır, çünkü bunlar genellikle koddur.
- "terms of use", "privacy policy", "cookie policy" gibi ifadeleri içeren satırlar atılır.
- Veri kümesinde birden fazla geçen üç cümlelik parçaların yalnızca biri bırakılır.
- İngilizce olma olasılığı 0,99'un altında olan sayfalar atılır.

### Gopher'ın kuralları

DeepMind, 2021'de Gopher modeli için hazırladığı MassiveText veri kümesinin web bölümünde daha ölçülebilir kurallar kullandı:

| Kural | Eşik |
| --- | --- |
| Kelime sayısı | 50 ile 100.000 arasında olmalı |
| Ortalama kelime uzunluğu | 3 ile 10 karakter arasında olmalı |
| `#` ve `...` sembollerinin kelimelere oranı | 0,1'i geçmemeli |
| Madde imiyle başlayan satırlar | %90'ı geçmemeli |
| `...` ile biten satırlar | %30'u geçmemeli |
| En az bir harf içeren kelimeler | %80'den az olmamalı |
| İngilizce durak kelimeleri | "the, be, to, of, and, that, have, with" kelimelerinden en az ikisi bulunmalı |

Son kuralda geçen **durak kelimeleri** (**stop words**), bir dilde çok sık geçen bağlaç ve edatlardır. Gerçek bir İngilizce cümlede bunlardan en az birkaçı mutlaka bulunur; ürün listelerinde ve anahtar kelime yığınlarında bulunmaz.

Gopher ayrıca belgenin kendi içindeki tekrarı ölçer. Satırların %30'undan fazlası tekrarsa, paragrafların %30'undan fazlası tekrarsa ya da en sık geçen iki kelimelik dizi karakterlerin %20'sinden fazlasını kaplıyorsa belge atılır. Bu kurallar, "ucuz fiyat ucuz fiyat ucuz fiyat" gibi arama motorlarını kandırmak için yazılmış sayfaları yakalar.

### Python ile sezgisel bir filtre

Aşağıdaki kod, bu kuralların basitleştirilmiş bir sürümünü altı küçük belge üzerinde dener. Eşikler Gopher ve C4'ten esinlenmiştir ama örnek belgeler çok kısa olduğu için ölçeklendirilmiştir; gerçek bir hatta kullanılacak değerler değildir:

```python
import re

belgeler = {
    "tarif": "Mercimek çorbası için önce soğanı yağda kavurun. Ardından yıkanmış mercimeği ve suyu ekleyin. Kısık ateşte yarım saat pişirin.",
    "menu": "Ana sayfa | Hakkımızda | İletişim | Giriş yap | Sepet (0)",
    "spam": "UCUZ!!! $$$ ### >>> TIKLA >>> %%% $$$ ### !!!",
    "kisa": "Merhaba dünya.",
    "tekrar": "Kampanya başladı.\nKampanya başladı.\nKampanya başladı.\nKampanya başladı.\nHemen alın.",
    "english": "The museum opens at nine in the morning. Tickets can be bought online or at the door.",
}

def kelimeler(metin):
    return metin.split()

def sembol_orani(metin):
    sembol = sum(1 for k in metin if not k.isalnum() and not k.isspace())
    return sembol / max(len(kelimeler(metin)), 1)

def harfli_kelime_orani(metin):
    kel = kelimeler(metin)
    harfli = sum(1 for w in kel if any(k.isalpha() for k in w))
    return harfli / max(len(kel), 1)

def tekrar_satir_orani(metin):
    satirlar = [s.strip() for s in metin.split("\n") if s.strip()]
    tekrar = len(satirlar) - len(set(satirlar))
    return tekrar / max(len(satirlar), 1)

def noktalama_ile_biten(metin):
    return metin.rstrip()[-1:] in ".!?"

def kontrol_et(metin):
    sorunlar = []
    if len(kelimeler(metin)) < 5:
        sorunlar.append("çok kısa")
    if sembol_orani(metin) > 0.5:
        sorunlar.append("sembol fazla")
    if harfli_kelime_orani(metin) < 0.8:
        sorunlar.append("harfsiz kelime fazla")
    if tekrar_satir_orani(metin) > 0.3:
        sorunlar.append("satır tekrarı")
    if not noktalama_ile_biten(metin):
        sorunlar.append("cümle gibi bitmiyor")
    return sorunlar

for ad, metin in belgeler.items():
    sorunlar = kontrol_et(metin)
    karar = "KALIR" if not sorunlar else "ATILIR"
    print(f"{ad:<8} {karar:<7} {sorunlar}")
```

```text
tarif    KALIR   []
menu     ATILIR  ['harfsiz kelime fazla', 'cümle gibi bitmiyor']
spam     ATILIR  ['sembol fazla', 'harfsiz kelime fazla']
kisa     ATILIR  ['çok kısa']
tekrar   ATILIR  ['satır tekrarı']
english  KALIR   []
```

Her fonksiyon bir ölçüm yapar, `kontrol_et` de ölçümleri eşiklerle karşılaştırıp bulduğu sorunları bir listeye ekler. Liste boşsa belge kalır. Ölçümlerin değerleri şöyledir:

| Belge | Kelime | Sembol oranı | Harfli kelime oranı | Tekrar satır oranı | Bitiş işareti |
| --- | --- | --- | --- | --- | --- |
| tarif | 18 | 0,17 | 1,00 | 0,00 | var |
| menu | 12 | 0,50 | 0,58 | 0,00 | yok |
| spam | 10 | 2,70 | 0,20 | 0,00 | var |
| kisa | 2 | 0,50 | 1,00 | 0,00 | var |
| tekrar | 10 | 0,50 | 1,00 | 0,60 | var |
| english | 17 | 0,12 | 1,00 | 0,00 | var |

Menü satırındaki `|` ve `(0)` gibi parçalar harf içermediği için harfli kelime oranı 0,58'e düşer; satır bir bitiş işaretiyle de bitmez. Spam metninde her kelimeye 2,7 sembol düşer. "tekrar" belgesinde beş satırın üçü öncekilerin kopyasıdır: oran 3/5 = 0,6. Tarif ve İngilizce metin bütün kuralları geçer.

İngilizce metnin geçmesi dikkatinizi çekmiş olmalı. Bu kurallar dile bakmaz. Türkçe bir veri kümesi hazırlıyorsanız, dili ayrıca kontrol etmeniz gerekir.

::: warning İngilizce için ayarlanmış eşikler Türkçede yanlış çalışır
Gopher'ın "ortalama kelime 3 ile 10 karakter" kuralı İngilizce için ayarlanmıştır. Türkçe sondan eklemeli bir dildir: "evlerimizden", "çalışabileceklerimizden" gibi kelimeler eklerle uzar ve ortalama kelime uzunluğu İngilizceden yüksektir. Durak kelimesi kuralı ise "the, and, of" aradığı için Türkçe her belgeyi atar. Bir filtreyi başka bir dile uygulamadan önce, o dilden gerçek örnekler üzerinde ne kadar metin attığını ölçün ve eşikleri o dile göre yeniden seçin.
:::

### FineWeb'in seçimleri

Hugging Face'in 2024'te yayımladığı FineWeb, Gopher'ın kurallarını olduğu gibi aldı, C4'ün kurallarının çoğunu da ekledi. Bir istisna yaptı: C4'ün "yalnızca bitiş işaretiyle biten satırları tut" kuralı, deneylerde token'ların yaklaşık %30'unu attığı için kullanılmadı. Bunun yerine ekip, 16 aday kural arasından deneylerle seçtiği üç kural ekledi:

- Bitiş işaretiyle biten satırların oranı 0,12 ya da daha azsa belgeyi at.
- Tekrarlanan satırlar karakterlerin %10'unu ya da fazlasını kaplıyorsa at.
- Satırların %67'si ya da fazlası 30 karakterden kısaysa at (menü ve liste sayfaları).

Bu üç kural birlikte token'ların yaklaşık %22'sini attı. Buradaki ders, kuralların kağıt üzerinde makul görünmesinin yetmediğidir. FineWeb ekibi her kuralı, onunla ve onsuz küçük modeller eğitip karşılaştırarak seçti.

::: tip Akılda tutun
Kural tabanlı filtreler ucuz ve anlaşılırdır. Ama her kural, attığı metin miktarı ve modele etkisi ölçülerek seçilmelidir; bir dilde iyi çalışan eşik başka bir dilde zarar verebilir.
:::

## Dil tespiti

Çok dilli bir derlem hazırlarken her belgenin dilini bilmeniz gerekir. Büyük veri kümelerinde bu iş, fastText gibi küçük ve hızlı sınıflandırıcılarla yapılır. Sınıflandırıcı her belge için "bu belgenin İngilizce olma olasılığı 0,92" gibi bir puan verir. FineWeb, İngilizce puanı en az 0,65 olan belgeleri tutar; C4 ise çok daha katı davranıp 0,99 eşiğini kullanmıştı.

Dil tespitinin mantığını, durak kelimelerini sayan çok basit bir yöntemle görebilirsiniz. Gerçek sistemler karakter dizilerine bakan istatistiksel modeller kullanır; bu örnek yalnızca fikri göstermek içindir:

```python
durak_tr = {"ve", "bir", "bu", "için", "ile", "da", "de", "çok", "ama", "önce"}
durak_en = {"the", "and", "of", "to", "a", "in", "is", "at", "or", "can"}

def dil_tahmini(metin):
    kel = [w.strip(".,!?").lower() for w in metin.split()]
    tr = sum(w in durak_tr for w in kel)
    en = sum(w in durak_en for w in kel)
    if tr == en:
        return "bilinmiyor", tr, en
    return ("tr" if tr > en else "en"), tr, en

print(dil_tahmini("Mercimek çorbası için önce soğanı yağda kavurun."))  # → ('tr', 2, 0)
print(dil_tahmini("The museum opens at nine in the morning."))         # → ('en', 0, 4)
print(dil_tahmini("Toplantı yarın saat onda."))                          # → ('bilinmiyor', 0, 0)
```

Fonksiyon kelimeleri noktalamadan arındırıp küçük harfe çevirir ve her dilin durak kelimelerinden kaçının geçtiğini sayar. İlk cümlede "için" ve "önce", ikincisinde "the" (iki kez), "at" ve "in" bulunur. Üçüncü cümle kusursuz bir Türkçe cümle olduğu halde hiçbir durak kelimesi içermez ve yöntem karar veremez.

::: warning Kısa ve karışık metinlerde dil tespiti yanılır
Dil sınıflandırıcıları kısa metinlerde, özel adlarla dolu metinlerde ve iki dilin karıştığı metinlerde (örneğin İngilizce teknik terimlerle dolu Türkçe bir yazılım forumunda) daha sık yanılır. Eşiği çok yüksek tutarsanız bu tür değerli metinleri kaybedersiniz, çok düşük tutarsanız başka dillerden metin karışır. Eşiği, kendi dilinizden el ile etiketlenmiş birkaç yüz örnek üzerinde deneyerek seçin.
:::

## Model tabanlı kalite filtreleri

Kurallar "bu bir menü mü?" sorusunu iyi cevaplar, ama "bu iyi yazılmış, bilgilendirici bir metin mi?" sorusunu cevaplayamaz. Bunun için küçük bir sınıflandırıcı model kullanılır: model bir metni okur ve ona bir kalite puanı verir.

### GPT-3'ün yaklaşımı

OpenAI, 2020'de GPT-3 için Common Crawl'u filtrelerken basit bir sınıflandırıcı eğitti. Olumlu örnekler, kaliteli kabul edilen WebText ve diğer seçilmiş kaynaklardı; olumsuz örnekler ise filtrelenmemiş Common Crawl sayfalarıydı. Sınıflandırıcı, bir sayfanın kaliteli kaynaklara ne kadar benzediğini ölçtü. Makaleye göre bu filtre ve ardından yapılan tekilleştirme, 2016 ile 2019 arasındaki taramalardan gelen 45 TB sıkıştırılmış metni 570 GB'a indirdi.

### FineWeb-Edu'nun yaklaşımı

FineWeb-Edu (2024), bu fikri bir adım ileri götürdü. Ekip önce büyük bir LLM'i öğretmen gibi kullandı:

1. FineWeb'den rastgele seçilen yaklaşık 460.000 sayfa, Llama-3-70B-Instruct modeline verildi. Modelden her sayfayı, ilkokul ve ortaokul düzeyinde eğitsel değerine göre 0 ile 5 arasında puanlaması istendi.
2. Bu puanlarla küçük ve hızlı bir sınıflandırıcı eğitildi. Sınıflandırıcı, her sayfayı bir gömme vektörüne (**embedding**) çeviren hazır bir model ile onun üstüne eklenen basit bir puan tahmincisinden oluşuyordu. Gömme vektörü, bir metnin anlamını özetleyen uzun bir sayı listesidir; anlamca benzer metinlerin vektörleri birbirine yakın düşer. Bu kavram ilerideki bir bölümde ayrıntılı anlatılacak.
3. Sınıflandırıcı 15 trilyon token'lık FineWeb'in tamamına uygulandı. Bu iş yaklaşık 6.000 H100 GPU saati sürdü.
4. Puanı 3 ve üstü olan sayfalar tutuldu. Geriye yaklaşık 1,3 trilyon token kaldı.

Büyük modelin her sayfayı tek tek puanlaması çok pahalı olurdu. Küçük sınıflandırıcı, büyük modelin yargısını taklit etmeyi öğrenip aynı işi çok daha ucuza yapar. Meta da Nisan 2024'te Llama 3 için kalite sınıflandırıcılarının eğitim verisini Llama 2 ile ürettiğini açıkladı.

### Eşiği seçmek

Eşik, ne kadar verinin kalacağını belirler. Aşağıdaki kod, on uydurma belge için eşiğin etkisini gösteriyor:

```python
puanlar = {
    "fotosentez anlatımı": 4.6, "kesirler dersi": 4.1, "tarih özeti": 3.4,
    "ürün yorumu": 1.8, "spor haberi": 2.2, "forum sohbeti": 1.1,
    "tarif": 2.7, "haber analizi": 3.1, "reklam": 0.4, "şiir": 1.5,
}

for esik in (2, 3, 4):
    kalanlar = [ad for ad, p in puanlar.items() if p >= esik]
    print(f"eşik {esik}: {len(kalanlar)}/10 kalır | {kalanlar}")
```

```text
eşik 2: 6/10 kalır | ['fotosentez anlatımı', 'kesirler dersi', 'tarih özeti', 'spor haberi', 'tarif', 'haber analizi']
eşik 3: 4/10 kalır | ['fotosentez anlatımı', 'kesirler dersi', 'tarih özeti', 'haber analizi']
eşik 4: 2/10 kalır | ['fotosentez anlatımı', 'kesirler dersi']
```

Liste üreteci (`[ad for ... if p >= esik]`), puanı eşiğe eşit ya da büyük olan belgelerin adlarını toplar. Eşik 2'den 4'e çıktıkça kalan belge sayısı 6'dan 2'ye düşer. Eşik 4'te yalnızca ders anlatımları kalır; tarif, haber ve şiir gibi türler tamamen kaybolur.

<LlmDatasetFilteringThresholdDiagram />

FineWeb-Edu ekibi eşiği bu dengeye bakarak seçti. Eşik 3, bilgi ve akıl yürütme ağırlıklı testlerde (MMLU, ARC) en iyi sonucu verirken, gündelik dil anlayışını ölçen HellaSwag gibi testlerde kaybı sınırlı tuttu. 1,71 milyar parametreli deney modellerinde MMLU puanı %33'ten %37'ye, ARC puanı %46'dan %57'ye çıktı.

::: warning "Kaliteli" kimin tanımına göre?
Bir kalite sınıflandırıcısı, kendisine "iyi" diye gösterilen örneklere benzeyen metni ödüllendirir. GPT-3'ün sınıflandırıcısı WebText'e benzeyen sayfaları, FineWeb-Edu'nunki ders kitabına benzeyen sayfaları sever. Bu tanımın dışında kalan ağız ve lehçeler, gündelik konuşma dili, edebi metinler ve azınlık toplulukların yazıları "düşük kaliteli" sayılıp atılabilir. Sonuçta model de bu dar tanıma göre şekillenir. Kalite filtresinin neyi attığına düzenli olarak örnekler alıp bakın.
:::

::: tip Akılda tutun
Model tabanlı filtre, "iyi metin neye benzer?" sorusunun cevabını örneklerden öğrenir. Seçtiğiniz örnekler ve eşik, modelin hangi türden metinle büyüyeceğini belirler.
:::

## Zararlı içerik ve engel listeleri

Yetişkin içeriği, nefret söylemini ve şiddeti ayıklamak için iki yol kullanılır: URL ve kelime engel listeleri ya da zararlı içerik sınıflandırıcıları. FineWeb, yetişkin içerikli alan adlarını bir URL engel listesiyle atar. C4 ise bir kötü kelime listesindeki herhangi bir kelimeyi içeren sayfanın tamamını atıyordu.

::: danger Kelime listeleri azınlıkları susturabilir
Dodge ve arkadaşlarının 2021'de C4 üzerine yaptığı inceleme, kötü kelime listesi filtresinin azınlık bireylerin yazdığı ve onlar hakkında yazılan metinleri orantısız biçimde attığını gösterdi. Bir topluluğun kendini anlatırken kullandığı kelimeler listede olabilir; filtre bu sayfaları da zararlı sanıp atar. Sonuçta model o topluluk hakkında daha az şey öğrenir ve onların diline yabancı kalır. Zararlı içerik filtrelerini kurarken neyin atıldığını gruplara göre ölçün. Kelime listesi yerine bağlama bakan sınıflandırıcılar ve el ile incelenmiş örnekler kullanın. Ayrıntılı çerçeve için: [Sorumlu yapay zeka](../03-fundamentals/responsible-ai).
:::

## Kişisel verinin maskelenmesi

Web sayfalarında e-posta adresleri, telefon numaraları ve IP adresleri bulunur. FineWeb, herkese açık sürümünde e-posta ve IP adreslerini düzenli ifadelerle (**regular expression**) bulup anonim hale getirir. Düzenli ifade, metinde belirli bir kalıba uyan parçaları bulan küçük bir desen dilidir. Aşağıdaki örnek, e-posta adreslerini ve Türkiye'deki cep telefonu numaralarını bir etiketle değiştirir:

```python
import re

eposta = re.compile(r"[\w.+-]+@[\w-]+\.[\w.-]+")
telefon = re.compile(r"(?:\+90\s?)?0?5\d{2}\s?\d{3}\s?\d{2}\s?\d{2}")

def maskele(metin):
    metin = eposta.sub("<EPOSTA>", metin)
    return telefon.sub("<TELEFON>", metin)

ornek = "Sipariş için ayse.kaya@example.com adresine yazın ya da 0532 123 45 67 numarasını arayın."
print(maskele(ornek))
print(maskele("Komşum Ayşe Kaya, Lale Sokak 5 numarada oturuyor."))
```

```text
Sipariş için <EPOSTA> adresine yazın ya da <TELEFON> numarasını arayın.
Komşum Ayşe Kaya, Lale Sokak 5 numarada oturuyor.
```

`eposta` deseni, "@" işaretinin iki yanında harf, rakam ve nokta dizileri arar. `telefon` deseni, isteğe bağlı bir "+90" ile başlayıp "5" ile devam eden ve arada boşluk olabilen on haneli numaraları yakalar. `sub` metodu bulduğu her parçayı etiketle değiştirir. İlk cümlede iki kişisel veri de maskelenir.

İkinci cümle ise hiç değişmeden çıkar. İçinde bir kişinin adı ve ev adresi vardır, ama bunlar sabit bir kalıba uymaz.

::: danger Düzenli ifadeler kişisel verinin yalnızca bir kısmını yakalar
E-posta ve telefon numarası gibi kalıplı veriler kolay bulunur. Ad, adres, sağlık durumu ya da bir kişiyi tanımlayan bir anlatım ise kalıba uymaz ve maskelemeden geçer. Model eğitildikten sonra öğrendiği bir bilgiyi ondan güvenilir biçimde silmenin kolay bir yolu yoktur. Bu yüzden kişisel veri, eğitimden önce ele alınmalıdır: hassas kaynakları en baştan toplamayın, kalıplı verileri maskeleyin, kişi adlarını bulan sınıflandırıcılar kullanın ve AB'de GDPR, Türkiye'de KVKK gibi yasaların gerektirdiklerini hukuk ekibinizle birlikte kontrol edin.
:::

## Her filtrenin bir bedeli vardır

Her filtre iki tür hata yapar. Kötü bir metni tutabilir (kaçırma) ya da iyi bir metni atabilir (yanlış alarm). Yukarıdaki dil tespiti örneğinde "Toplantı yarın saat onda." cümlesi, kusursuz Türkçe olduğu halde karar verilemeyen bir metin olarak kaldı. Sezgisel filtremiz de "Merhaba dünya." gibi kısa ama temiz bir metni attı.

Trilyonlarca token ölçeğinde küçük oranlar büyük miktarlara dönüşür. FineWeb deneyinde tek bir C4 kuralının token'ların %30'unu atması bunun örneğidir. Bu yüzden iyi bir filtreleme hattında üç alışkanlık vardır: her filtrenin ne kadar veri attığı kaydedilir, atılan ve tutulan metinlerden rastgele örnekler okunur ve filtrenin modele etkisi küçük deney modelleriyle ölçülür.

::: tip Akılda tutun
Bir filtreyi değerlendirirken iki soru sorun: Ne kadar metin atıyor? Attığı metinler gerçekten atılmalı mı? İkinci sorunun cevabını ancak örnekleri okuyarak öğrenirsiniz.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Veri kümesi filtreleme | dataset filtering | İstenmeyen metinleri kurallar ve modellerle ayıklama. |
| Sezgisel kural | heuristic | Kesin garantisi olmayan ama çoğu durumda işe yarayan pratik kural. |
| Durak kelimesi | stop word | Bir dilde çok sık geçen bağlaç ve edatlar ("ve", "the"). |
| Dil tespiti | language identification | Bir metnin hangi dilde yazıldığını tahmin etme. |
| Kalite sınıflandırıcısı | quality classifier | Bir metne kalite puanı veren küçük model. |
| Eşik | threshold | Bir puanın altındaki belgelerin atıldığı sınır değer. |
| Gömme vektörü | embedding | Bir metnin anlamını özetleyen sayı listesi. |
| Engel listesi | blocklist | Atılacak alan adlarının ya da kelimelerin listesi. |
| Kişisel veri | personally identifiable information (PII) | Bir kişiyi tanımlayan ya da tanımlanabilir kılan bilgi. |
| Düzenli ifade | regular expression | Metinde belirli bir kalıba uyan parçaları bulan desen. |

## Özet

::: tip Özet
- Ham web metninin büyük kısmı menü, kalıp metin, spam ve tekrardır. Filtreler, modele öğretmek istediğiniz metni bu yığından ayırır.
- Filtreler ucuzdan pahalıya sıralanır: URL, dil, kural tabanlı kalite, tekrar kuralları, model tabanlı kalite, zararlı içerik ve kişisel veri.
- C4 bitiş işareti, kelime sayısı ve kötü kelime listesi gibi kurallar kullandı. Gopher kelime sayısı (50 ile 100.000), ortalama kelime uzunluğu (3 ile 10) ve sembol oranı gibi ölçülebilir eşikler koydu.
- İngilizce için ayarlanmış eşikler Türkçede yanlış çalışabilir; eşikler her dil için yeniden seçilmelidir.
- FineWeb-Edu, Llama-3-70B-Instruct'ın puanlarıyla eğittiği küçük bir sınıflandırıcıyla 15 trilyon token'dan 1,3 trilyon token'lık eğitsel bir alt küme çıkardı; eşik 3 seçildi.
- Kelime listesi filtreleri azınlıkların metinlerini orantısız biçimde atabilir. Düzenli ifadeler kişisel verinin yalnızca kalıplı kısmını yakalar.
- Her filtrenin bir bedeli vardır: ne kadar attığını ölçün, attıklarını okuyun, modele etkisini deneyle sınayın.
:::

## Kaynaklar

- [Raffel ve diğerleri (2019): Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer (T5 ve C4)](https://arxiv.org/abs/1910.10683)
- [Rae ve diğerleri (2021): Scaling Language Models: Methods, Analysis & Insights from Training Gopher (Ek A: MassiveText)](https://arxiv.org/abs/2112.11446)
- [Penedo ve diğerleri (2024): The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale](https://arxiv.org/abs/2406.17557)
- [Dodge ve diğerleri (2021): Documenting Large Webtext Corpora: A Case Study on the Colossal Clean Crawled Corpus](https://arxiv.org/abs/2104.08758)
- [Brown ve diğerleri (2020): Language Models are Few-Shot Learners (GPT-3)](https://arxiv.org/abs/2005.14165)
