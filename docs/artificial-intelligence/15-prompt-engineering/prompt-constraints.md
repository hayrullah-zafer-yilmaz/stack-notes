---
title: Prompt kısıtları (Prompt Constraints)
description: Uzunluk, kapsam, dil, üslup ve yasaklı içerik kısıtlarını prompt'ta tanımlamak, sert ve yumuşak kısıt ayrımı, modellerin kelime saymakta neden zorlandığı, yasaklamak yerine isteneni tarif etmek, kısıt çakışmaları, Python'da Türkçe harf tuzağı, kısıt denetleyici ve geri bildirimle yeniden deneme.
---

# Prompt kısıtları (Prompt Constraints)

Bir talimat modele ne yapacağını söyler. Kısıt ise bunu hangi sınırlar içinde yapacağını söyler: ne kadar uzun, hangi dilde, hangi üslupla, hangi konuları dışarıda bırakarak. Kısıtlar prompt'un en kolay yazılan, ama en kolay çiğnenen parçasıdır. Bu sayfada kısıtları nasıl açık yazacağınızı, hangilerine güvenip hangilerini kodla denetlemeniz gerektiğini ve bir kısıt çiğnendiğinde ne yapacağınızı göreceksiniz.

::: info Bu konuda
- Kısıt nedir, talimattan farkı ne?
- Sert ve yumuşak kısıtlar
- Uzunluk: kelime, cümle, karakter ve token
- Kapsam, dil, üslup ve yasaklı içerik
- Yasaklamak yerine isteneni tarif etmek ve gerekçe vermek
- Kısıtlar çakıştığında
- Python ile kısıt denetimi ve geri bildirimle yeniden deneme
:::

## Kısıt nedir?

İstem (**prompt**), modele gönderdiğiniz metnin tamamıdır. Prompt'taki talimat (**instruction**) yapılacak işi tanımlar: "Müşterinin sorusunu cevapla." Kısıt (**constraint**) ise bu işin sınırlarını çizer: "En fazla üç cümleyle, Türkçe, fiyat sözü vermeden." Talimatların nasıl yazılacağı [Talimat tasarımı](./instruction-design) konusunda anlatılır. Bu sayfa sınırlarla ilgilidir.

Kısıtları altı grupta toplayabilirsiniz:

| Tür | Soru | Örnek |
| --- | --- | --- |
| Uzunluk | Ne kadar? | "2 ile 4 cümle", "en fazla 160 karakter" |
| Kapsam | Hangi konular, hangi kaynaklar? | "Yalnızca verilen belgeye dayan." |
| Dil | Hangi dilde? | "Cevabı Türkçe yaz." |
| Üslup | Nasıl bir sesle? | "Okura 'siz' diye hitap et, emoji kullanma." |
| Biçim | Hangi düzende? | "Önce tek cümlelik cevap, sonra gerekçe." |
| Yasaklı içerik | Neler asla olmamalı? | "Fiyat ya da teslim tarihi sözü verme." |

Biçim kısıtları (JSON, tablo, belirli alanlar) [Çıktı biçimlendirme](./output-formatting) ve [JSON ile prompt](./json-prompting) konularında ayrıntılı anlatılır. Bu sayfa diğer beş türe odaklanır.

## Sert ve yumuşak kısıtlar

Bütün kısıtlar aynı ağırlıkta değildir. Ayrımı bir soruyla yaparsınız: kısıt çiğnenirse cevap kullanılabilir mi?

<PeConstraintKindsDiagram />

- **Sert kısıt (hard constraint):** Çiğnenirse cevap kullanılamaz. Bir SMS 160 karakteri aşarsa bölünür ya da gönderilmez. Türkçe bir uygulamada İngilizce cevap kullanıcıya gösterilemez. Bir bankanın asistanı faiz oranı sözü verirse bu bir hukuk sorunudur.
- **Yumuşak kısıt (soft constraint):** Çiğnenirse cevap kötüleşir ama bozulmaz. "Yaklaşık 3 ile 5 cümle" isteyip 6 cümle almak bir felaket değildir. "Samimi bir üslup" istenip biraz resmi bir cevap gelmesi de öyle.

Bu ayrım prompt'u nasıl yazdığınızı değil, cevabı nasıl ele aldığınızı belirler. Model iki türü de çoğu zaman izler, ama hiçbirini garanti etmez. Sert kısıtları bu yüzden her cevapta kodla denetlersiniz. Yumuşak kısıtları ise bir değerlendirme kümesi üzerinde, ortalama olarak ne kadar izlendiklerine bakarak ölçersiniz.

::: tip Akılda tutun
Her kısıt için "çiğnenirse cevap kullanılabilir mi?" diye sorun. Cevap hayırsa o kısıt serttir ve modele bırakılmaz, kodla denetlenir.
:::

## Uzunluk: modeller neden kelime sayamaz?

"En fazla 50 kelime yaz" talimatı basit görünür, ama model için zordur. Bunun nedeni modelin kelimeleri değil, token'ları görmesidir. Token, metnin modelin işlediği parçasıdır: bazen bir kelime, bazen bir kelimenin parçası, bazen bir noktalama işareti. OpenAI'nin yardım sayfası İngilizce için kaba bir kural verir: bir token yaklaşık dört karakter ya da üç çeyrek kelimedir; 100 token yaklaşık 75 kelime eder. Aynı sayfa, başka dillerde karakter, kelime ve token arasındaki ilişkinin farklı olabileceğini de not eder.

Türkçe gibi eklemeli bir dilde bu ilişki daha da gevşektir. "Kitaplarımızdan" tek bir kelimedir, ama çoğu token'laştırıcı onu birkaç token'a böler. Model kelime sınırlarını token'lardan dolaylı olarak çıkarmak zorundadır. Üstelik cevabı üretirken o ana kadar kaç kelime yazdığını tutan bir sayacı yoktur; sayımı da yine metin üreterek "tahmin eder". Sonuç olarak "50 kelime" isteği çoğu zaman yaklaşık olarak, ama nadiren tam olarak karşılanır.

Bu sorunu araştırmacılar da ölçtü. Weizhe Yuan ve arkadaşları 2024'te yayımladıkları "Following Length Constraints in Instructions" makalesinde, uzunluk sınırı içeren talimatlar için özel olarak eğittikleri modellerin bu tür değerlendirmelerde GPT-4, Llama 3 ve Mixtral gibi standart talimat izleyen modelleri geçtiğini gösterdi. Bu sonuç, uzunluk sınırını izlemenin sıradan talimat ayarıyla kendiliğinden iyi öğrenilen bir beceri olmadığını düşündürür.

Pratikte işe yarayan yollar şunlardır:

- **Modelin iyi saydığı birimleri kullanın.** Cümle, paragraf ve madde sayısı, kelime sayısından daha kolay izlenir. Her biri metinde görünür bir sınırla (nokta, boş satır, madde işareti) biter. OpenAI'nin yardım sayfası da belirsiz bir "birkaç cümle, çok uzun değil" yerine "3 ile 5 cümlelik bir paragraf" yazmayı önerir.
- **Tam sayı yerine aralık verin.** "Tam 50 kelime" yerine "40 ile 60 kelime arası" yazın. Hem model için daha kolaydır hem de denetiminiz daha az yanlış alarm verir.
- **Gerçek sınırı kodda uygulayın.** Bir alan 160 karakteri kesinlikle aşmamalıysa, bunu prompt'ta söyleyin ama karakterleri kodla sayın.
- **Çıktı token sınırını bir güvenlik payı olarak kullanın.** API'lerdeki çıktı token sınırı cevabı kısaltmaz, yalnızca keser; cümlenin ortasında kalan bir cevap alırsınız. Ayrıntılar [En fazla çıktı token'ı](../10-large-language-models/max-output-tokens) konusundadır.

::: warning Token sınırı bir uzunluk talimatı değildir
"Kısa cevap istiyorum" diye çıktı sınırını 50 token'a çekmek, modele kısa yazmasını söylemez. Model uzun bir cevaba başlar ve 50. token'da kesilir. Kısa cevap istiyorsanız bunu prompt'ta söyleyin; sınırı yalnızca kontrolden çıkan cevaplara karşı bir tavan olarak koyun.
:::

::: tip Akılda tutun
Uzunluğu kelimeyle değil cümle, paragraf ya da madde sayısıyla ve bir aralık olarak isteyin. Kesin sınırları kodla sayın.
:::

## Kapsam, dil ve üslup

**Kapsam** kısıtları modelin hangi konulara ve hangi kaynaklara dayanacağını söyler. "Yalnızca aşağıdaki belgeye dayanarak cevap ver" bir kapsam kısıtıdır. Ama kapsam kısıtı tek başına eksiktir: modele kapsam dışında kalınca ne yapacağını da söylemelisiniz. Aksi halde model ya kuralı çiğner ya da kendi kendine bir ret cümlesi uydurur. Hazır bir kaçış yolu yazın:

```text
Yalnızca <belge> etiketleri arasındaki bilgilere dayanarak cevap ver.
Cevap belgede yoksa yalnızca şunu yaz: "Bu bilgi elimdeki belgede yok."
```

Sabit bir kaçış cümlesinin bir yararı daha vardır: kodunuz bu cümleyi kolayca tanır ve örneğin soruyu bir insana yönlendirebilir.

**Dil** kısıtlarında iki farklı istek vardır ve bunları karıştırmamak gerekir. "Cevabı her zaman Türkçe yaz" sabit bir dil ister. "Kullanıcı hangi dilde yazdıysa o dilde cevap ver" ise kullanıcının dilini izler. Hangisini istediğinizi açıkça yazın. Prompt'un büyük kısmı İngilizce bir belgeyse ya da sistem prompt'u İngilizce yazılmışsa, model Türkçe bir soruya da İngilizce cevap vermeye kayabilir. Dil kısıtını prompt'un sonuna, soruya yakın bir yere koymak bu kaymayı azaltabilir.

**Üslup** (**tone**) kısıtlarında sıfatlar yetersiz kalır. "Profesyonel ama sıcak ol" iki kişiye iki farklı şey anlatır. Üslubu gözlenebilir özelliklerle tarif edin:

```text
Üslup:
- Okura "siz" diye hitap et.
- Cümleleri kısa tut; bir cümlede tek bir bilgi ver.
- Emoji ve ünlem işareti kullanma.
- Özür dilemekle başlama; önce sorunun çözümünü yaz.
```

Her madde, cevaba bakıp "uyuyor mu?" diye denetlenebilecek kadar somuttur. Üslubun bir karakter ya da rol üzerinden verilmesi [Persona ile prompt](./persona-prompting) konusunda anlatılır.

::: tip Akılda tutun
Kapsam kısıtına her zaman bir kaçış yolu ekleyin, dil isteğinin sabit mi yoksa kullanıcıya göre mi olduğunu açıkça yazın ve üslubu sıfatlarla değil gözlenebilir davranışlarla tarif edin.
:::

## Yasaklı içerik: isteneni tarif edin

Yasakları büyük harflerle sıralamak cazip gelir: "ASLA fiyat söyleme. ASLA kullanıcıdan şifre isteme." Ama hem OpenAI hem Anthropic'in rehberleri başka bir yol önerir: yalnızca neyin yapılmayacağını değil, onun yerine ne yapılacağını söyleyin.

OpenAI'nin yardım sayfasındaki örnek bir destek asistanıyla ilgilidir. Zayıf sürüm, kullanıcı adı ya da şifre sormayı büyük harflerle yasaklar. Güçlü sürüm ise asistana, sorunu teşhis etmeye çalışmak yerine kullanıcıyı ilgili yardım makalesine yönlendirmesini söyler. Yasak hala geçerlidir, ama model artık o durumda ne yapacağını da bilir.

```text
Zayıf:  Fiyat söyleme.
Güçlü:  Kullanıcı fiyat sorarsa fiyat verme; güncel fiyatın ürün sayfasında
        yazdığını söyle ve sayfanın bağlantısını ver.
```

İkinci yol, kısıtın **gerekçesini** vermektir. Anthropic'in rehberi (2026) bunu bir örnekle anlatır: "ASLA üç nokta kullanma" yerine "Cevabın bir metin okuma motoruyla sesli okunacak, motor üç noktayı okuyamadığı için üç nokta kullanma" yazmak daha etkilidir. Rehbere göre model gerekçeden genelleme yapabilir: aynı motorun okuyamayacağı başka işaretlerden de kendiliğinden kaçınabilir.

::: warning Büyük harf ve tekrar, kısıtı sert yapmaz
"ASLA", "KESİNLİKLE", "ÇOK ÖNEMLİ" gibi vurgular bir kısıtı modelin gözünde biraz öne çıkarabilir, ama onu garantiye dönüştürmez. Aşırı vurgu ters de tepebilir: model o kurala gereğinden fazla uyar ve meşru durumlarda da çekingen davranır. Anthropic'in rehberi (2026), yeni modellerin sistem prompt'una daha duyarlı olduğunu ve "KRİTİK: Bu aracı MUTLAKA kullan" gibi sert ifadelerin aracın gereğinden sık kullanılmasına yol açabileceğini not eder; önerisi, dili yumuşatıp "Şu durumda bu aracı kullan" gibi sade bir talimat yazmaktır. Önemli bir kısıtı vurguyla değil, gerekçe ve kodla güçlendirin.
:::

## Kısıtlar çakıştığında

Kısıtlar sayısı arttıkça birbiriyle çatışmaya başlar. "En fazla iki cümle" ile "her adımı açıkla" aynı anda karşılanamaz. "Yalnızca belgeye dayan" ile "kullanıcının her sorusunu cevapla" da öyle. Model bu çatışmada birini seçer ve hangisini seçeceği istekten isteğe değişebilir.

Bunu önlemenin yolu önceliği açıkça yazmaktır:

```text
Kurallar önem sırasıyla:
1. Yalnızca belgedeki bilgilere dayan.
2. Cevabı Türkçe yaz.
3. En fazla 4 cümle kullan. Belgedeki bilgi 4 cümleye sığmıyorsa en önemli
   bilgiyi yaz ve "Ayrıntılar için belgenin 3. bölümüne bakın." diye bitir.
```

Numaralar burada bir sıra değil, bir öncelik bildirir. Üçüncü madde ayrıca çatışma anında ne yapılacağını da söylüyor. Sistem prompt'u ile kullanıcı mesajı arasındaki öncelik ise ayrı bir konudur ve [Sistem prompt'ları](./system-prompts) konusunda anlatılır.

::: tip Akılda tutun
Kısıtlarınız çakışabiliyorsa öncelik sırasını ve çatışma anında ne yapılacağını prompt'a yazın. Model bu kararı kendisi verirse her seferinde aynı kararı vermeyebilir.
:::

## Python ile kısıt denetimi

Sert kısıtları denetleyen kodu yazmadan önce, Türkçe metinlerle çalışırken karşılaşacağınız bir tuzağa bakalım. Yasaklı sözcükleri büyük-küçük harften bağımsız aramak için metni küçük harfe çevirmek istersiniz. Python'un `lower()` metodu ise Türkçe kurallarını bilmez:

```python
print("İSTANBUL".lower() == "istanbul")
print(ascii("İ".lower()))
print("ISPARTA".lower())


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


print(tr_kucuk("İSTANBUL"), tr_kucuk("ISPARTA"))
```

```text
False
'i\u0307'
isparta
istanbul ısparta
```

`"İ".lower()` tek bir harf değil, iki karakter verir: "i" ve onun üstüne binen bir birleştirici nokta (`\u0307`). Ekranda "i" gibi görünür, ama "istanbul" metniyle eşit değildir. `ascii` fonksiyonu bu gizli karakteri kaçış dizisiyle gösterir. "I" harfi de Türkçedeki "ı"ya değil, "i"ye çevrilir. `tr_kucuk` önce bu iki harfi Türkçe karşılıklarıyla değiştirir, sonra geri kalanı `lower()` ile küçültür.

::: warning Yasaklı sözcük listesi sessizce çalışmayabilir
Yasaklı sözcükleri `cevap.lower()` ile arıyorsanız, "GARANTİ" sözcüğü sonunda gizli bir birleştirici nokta taşıyan bir metne döner ve listenizdeki "garanti" ile eşleşmez. Denetim hata vermez; yalnızca hiçbir şey bulmaz. Türkçe metinlerde harf dönüşümünü Türkçe kurallarıyla yapın ve denetiminizi büyük harfli örneklerle test edin.
:::

Şimdi asıl denetleyici. Bir kargo asistanının cevapları için dört sert kısıt tanımlıyoruz: en fazla 40 kelime, 2 ile 4 cümle, üç yasaklı sözcük ve Türkçe dil. Dil denetimi çok basit bir sezgiye dayanıyor: cevapta sık kullanılan İngilizce sözcüklerden ("the", "and", "you"...) iki ya da daha fazlası varsa uyarı verir. Gerçek bir uygulamada bir dil tanıma kütüphanesi kullanırsınız; burada amaç fikri göstermek.

`re.findall(r"\w+", ...)` metindeki sözcükleri bulur. `re.split(r"(?<=[.!?])\s+", ...)` metni nokta, ünlem ya da soru işaretinden sonraki boşluklardan böler; `(?<=...)` "öncesinde bu karakter olan" anlamına gelir ve noktanın cümlede kalmasını sağlar.

```python
import re


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def sozcukler(metin):
    return re.findall(r"\w+", tr_kucuk(metin))


def cumleler(metin):
    return [c for c in re.split(r"(?<=[.!?])\s+", metin.strip()) if c]


ingilizce_ipuclari = {"the", "and", "is", "you", "your", "to", "of", "we"}


def kisitlari_denetle(cevap, kisitlar):
    ihlaller = []
    kelimeler = sozcukler(cevap)
    if len(kelimeler) > kisitlar["en_fazla_kelime"]:
        ihlaller.append(f"{len(kelimeler)} kelime; en fazla {kisitlar['en_fazla_kelime']} olmalı")
    alt, ust = kisitlar["cumle_araligi"]
    cumle_sayisi = len(cumleler(cevap))
    if not alt <= cumle_sayisi <= ust:
        ihlaller.append(f"{cumle_sayisi} cümle; {alt} ile {ust} arasında olmalı")
    yasakli = sorted(set(kelimeler) & kisitlar["yasakli_sozcukler"])
    if yasakli:
        ihlaller.append(f"yasaklı sözcükler: {yasakli}")
    ingilizce = sum(1 for k in kelimeler if k in ingilizce_ipuclari)
    if ingilizce >= 2:
        ihlaller.append(f"İngilizce olabilir ({ingilizce} ipucu sözcük)")
    return ihlaller


kisitlar = {
    "en_fazla_kelime": 40,
    "cumle_araligi": (2, 4),
    "yasakli_sozcukler": {"garanti", "kesinlikle", "ücretsiz"},
}

cevaplar = [
    "Siparişiniz yarın kargoya verilecek. Takip numarası e-postanıza gönderilecek.",
    "Siparişiniz KESİNLİKLE yarın elinizde olur, GARANTİ ediyoruz!",
    "Your order will be shipped tomorrow. You will get the tracking number by email.",
]

for cevap in cevaplar:
    print(kisitlari_denetle(cevap, kisitlar) or "uygun")
```

```text
uygun
['1 cümle; 2 ile 4 arasında olmalı', "yasaklı sözcükler: ['garanti', 'kesinlikle']"]
['İngilizce olabilir (3 ipucu sözcük)']
```

Cevaplar bir modelden gelmiyor; denetleyicinin farklı durumlara nasıl tepki verdiğini göstermek için elle yazıldı. İlk cevap bütün kısıtlara uyuyor. İkincisi tek cümle ve iki yasaklı sözcük içeriyor; büyük harfle yazılmış olmaları `tr_kucuk` sayesinde sorun olmadı. `set(kelimeler) & kisitlar["yasakli_sozcukler"]` iki kümenin kesişimini, yani hem cevapta hem yasak listesinde olan sözcükleri verir. Üçüncü cevapta "your", "you" ve "the" bulunduğu için dil uyarısı çıktı.

Fonksiyon bir ihlal listesi döndürüyor, `True` ya da `False` değil. Bunun nedeni bir sonraki adımda görülecek: ihlallerin metni, modele verilecek geri bildirimin ta kendisidir.

::: warning Sözcük listesiyle yasak denetimi kolay atlatılır
Yasaklı sözcük listesi "garanti" sözcüğünü yakalar, ama "söz veriyoruz", "kesin olarak" ya da "g a r a n t i" gibi yazımları yakalamaz. Basit liste denetimleri, modelin kazara yaptığı hataları yakalamak için iyidir. Bir kullanıcının modeli bilerek kuralı çiğnemeye zorladığı durumlarda ise yetmez; o zaman ikinci bir model ya da sınıflandırıcıyla yapılan içerik denetimi gerekir. Bu konu Güvenlik bölümünde (Bölüm 29) ele alınır.
:::

## Geri bildirimle yeniden deneme

Bir cevap sert bir kısıtı çiğnediğinde üç seçeneğiniz vardır: cevabı reddetmek, kendiniz düzeltmek (örneğin fazla karakterleri kesmek) ya da modelden yeniden istemek. Yeniden isterken ihlalleri modele söylemek, aynı prompt'u körü körüne tekrarlamaktan daha iyi sonuç verir.

<PeConstraintCheckLoopDiagram />

Aşağıdaki kod önceki bloğun devamıdır ve `kisitlari_denetle` ile `kisitlar` tanımlarını kullanır. `sahte_model` gerçek bir model değildir: sırayla iki elle yazılmış cevap döndürür. İlki kuralları çiğner, ikincisi uyar. Amaç döngünün nasıl çalıştığını göstermek.

```python
sahte_cevaplar = iter([
    "Siparişiniz KESİNLİKLE yarın elinizde olur, GARANTİ ediyoruz!",
    "Siparişiniz yarın kargoya verilecek. Takip numarası akşam e-postanıza gelecek.",
])


def sahte_model(mesajlar):
    return next(sahte_cevaplar)


def kisitli_uret(mesajlar, kisitlar, deneme_hakki=3):
    for deneme in range(1, deneme_hakki + 1):
        cevap = sahte_model(mesajlar)
        ihlaller = kisitlari_denetle(cevap, kisitlar)
        print(f"Deneme {deneme}: {ihlaller or 'uygun'}")
        if not ihlaller:
            return cevap
        mesajlar = mesajlar + [
            {"role": "assistant", "content": cevap},
            {"role": "user", "content": "Cevabın şu kurallara uymuyor: "
             + "; ".join(ihlaller) + ". Kuralları koruyarak yeniden yaz."},
        ]
    return None


mesajlar = [
    {"role": "system", "content": "Kargo sorularını 2-4 cümleyle, Türkçe ve söz vermeden cevapla."},
    {"role": "user", "content": "Siparişim ne zaman gelir?"},
]
sonuc = kisitli_uret(mesajlar, kisitlar)
print("Sonuç:", sonuc)
```

```text
Deneme 1: ['1 cümle; 2 ile 4 arasında olmalı', "yasaklı sözcükler: ['garanti', 'kesinlikle']"]
Deneme 2: uygun
Sonuç: Siparişiniz yarın kargoya verilecek. Takip numarası akşam e-postanıza gelecek.
```

`mesajlar` listesi, birçok sohbet API'sinin kullandığı rol-içerik biçimindedir: `system` sistem mesajı, `user` kullanıcı mesajı, `assistant` modelin önceki cevabıdır. İlk deneme kuralları çiğneyince kod, modelin hatalı cevabını bir asistan mesajı olarak ve ihlallerin listesini yeni bir kullanıcı mesajı olarak konuşmaya ekler. Böylece model hem ne yazdığını hem de neyin yanlış olduğunu görür. İkinci deneme kurallara uyduğu için döngü cevabı döndürür.

`mesajlar = mesajlar + [...]` yazımı, asıl listeyi değiştirmeden yeni bir liste kurar. `append` kullansaydık, fonksiyonun dışındaki `mesajlar` listesi de değişirdi. Deneme hakkı biterse fonksiyon `None` döndürür; çağıran kod o durumda önceden hazırlanmış güvenli bir cevap gösterir, kuralları çiğneyen cevabı değil. Yeniden deneme kalıbının yapılandırılmış çıktı için ayrıntılı bir sürümü [Yapılandırılmış çıktı](../10-large-language-models/structured-output) konusunda anlatılır.

::: warning Her yeniden deneme maliyet ve gecikmedir
Her deneme yeni bir model çağrısıdır: hem ücret hem bekleme süresi ekler ve konuşma uzadıkça prompt da uzar. Deneme hakkını küçük tutun (2 ya da 3) ve ihlal oranını kaydedin. Aynı kısıt sık sık çiğneniyorsa sorunu döngüde değil, prompt'ta arayın: kısıtı daha açık yazın, gerekçe ekleyin ya da bir örnekle gösterin.
:::

::: tip Akılda tutun
Sert kısıtları üretimden sonra kodla denetleyin. İhlal olursa ihlallerin listesini modele geri bildirim olarak verin, deneme hakkını sınırlayın ve hak bitince güvenli bir yedek cevaba düşün.
:::

## Güvenlik

::: danger Prompt'taki kısıt bir güvenlik sınırı değildir
"Kullanıcıya asla başka müşterilerin bilgilerini gösterme" bir prompt kısıtı olarak yazılabilir, ama bir güvenlik önlemi değildir. Kullanıcı modeli ikna etmeye ya da talimatları geçersiz kılmaya çalışabilir ve model bazen ikna olur. Gerçek bir yasak, modelin o bilgiye hiç erişememesiyle sağlanır: veritabanı sorgusu yalnızca o kullanıcının kayıtlarını getirmeli, model başka kayıtları hiç görmemelidir. Prompt kısıtları kazara hataları azaltır; kasıtlı saldırılara karşı koruma yazılımın kendisinden gelmelidir. Bu saldırılar [İstem enjeksiyonu](./prompt-injection) ve [Jailbreak saldırıları](./jailbreak-attacks) konularında anlatılır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kısıt | Constraint | İşin hangi sınırlar içinde yapılacağını söyleyen kural. |
| Sert kısıt | Hard constraint | Çiğnenirse cevabın kullanılamadığı, kodla denetlenen kısıt. |
| Yumuşak kısıt | Soft constraint | Çiğnenirse cevabın kötüleştiği ama bozulmadığı kısıt. |
| Kapsam | Scope | Modelin dayanacağı konu ve kaynakların sınırı. |
| Üslup | Tone | Cevabın sesi: hitap, resmilik, cümle yapısı. |
| Kaçış yolu | Fallback | Kapsam dışı durumda modelin yazacağı sabit cevap. |
| Geri bildirim | Feedback | Modele bir önceki cevabının neden kabul edilmediğini söyleyen mesaj. |
| Birleştirici nokta | Combining dot above | Kendinden önceki harfin üstüne binen görünmez karakter (`\u0307`). |

## Özet

::: tip Özet
- Talimat işi, kısıt işin sınırlarını tanımlar: uzunluk, kapsam, dil, üslup, biçim ve yasaklı içerik.
- Sert kısıtlar çiğnenince cevap kullanılamaz ve kodla denetlenir. Yumuşak kısıtlar değerlendirme kümesiyle ölçülür.
- Modeller token gördüğü için kelime saymakta zorlanır. Uzunluğu cümle, paragraf ya da madde sayısıyla ve bir aralık olarak isteyin; kesin sınırları kodla sayın.
- Kapsam kısıtına bir kaçış cümlesi ekleyin, dil isteğini açık yazın, üslubu gözlenebilir davranışlarla tarif edin.
- Yalnızca yasaklamayın; o durumda ne yapılacağını ve kuralın gerekçesini yazın.
- Kısıtlar çakışabiliyorsa öncelik sırasını prompt'a yazın.
- Türkçe metinlerde `lower()` "İ" ve "I" harflerini yanlış çevirir; harf dönüşümünü Türkçe kurallarıyla yapın.
- İhlal olursa ihlalleri geri bildirim olarak verip sınırlı sayıda yeniden deneyin, sonra güvenli bir yedeğe düşün.
:::

## Kaynaklar

- [OpenAI Yardım Merkezi: Best practices for prompt engineering with the OpenAI API](https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api)
- [OpenAI Yardım Merkezi: What are tokens and how to count them?](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)
- [Anthropic: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Yuan ve arkadaşları (2024): Following Length Constraints in Instructions (arXiv)](https://arxiv.org/abs/2406.17744)
- [Python belgeleri: str.casefold](https://docs.python.org/3/library/stdtypes.html#str.casefold)
