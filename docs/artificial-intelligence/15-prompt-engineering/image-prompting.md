---
title: "Görüntü prompt'u (Image Prompting)"
description: Görüntüyü anlamak ve görüntü üretmek için prompt yazmak; görüntü anlama prompt'unun parçaları, yaygın görevler, Python'da sayaç okuma ve kodla doğrulama, görüntü üretim prompt'unun konu, ortam, stil, kompozisyon, ışık ve yazı bölümleri, negatif prompt ve hangi araçların desteklediği, Python'da prompt oluşturucu, prompt'un yeniden yazılması, tuzaklar ve güvenlik.
---

# Görüntü prompt'u (Image Prompting)

"Görüntü prompt'u" iki çok farklı iş için kullanılır. Birinde elinizde bir görüntü vardır ve modelden onu anlamasını, okumasını ya da yorumlamasını istersiniz. Diğerinde elinizde yalnızca bir fikir vardır ve modelden o fikri bir görüntüye dönüştürmesini istersiniz. Bu sayfada her iki iş için prompt'un nasıl yazıldığını, hangi parçalardan oluştuğunu ve sonucun nasıl denetlendiğini göreceksiniz.

::: info Bu konuda
- Görüntüyü anlamak ile görüntü üretmek arasındaki fark
- Görüntü anlama prompt'u: görev, bağlam, biçim ve kaçış cevabı
- Yaygın görevler ve her biri için ipuçları
- Python'da bir sayaç okumasını kodla doğrulamak
- Görüntü üretim prompt'unun parçaları
- Görselin üstündeki yazı, en-boy oranı ve yineleme
- Negatif prompt: ne işe yarar, hangi araçlar destekler?
- Tuzaklar ve güvenlik
:::

## İki ayrı iş

<PeImageTwoDirectionsDiagram />

**Görüntüyü anlamak** (**image understanding**, **vision**) için bir görüntü-dil modeli kullanırsınız. Girdi, görüntü ile bir metindir; çıktı metindir. Prompt burada bir sorudur ya da bir görevdir: "Bu faturadaki tutarı oku", "Bu grafikte hangi ay en yüksek?". Görüntünün bir mesaja nasıl eklendiği ve kaç token tuttuğu [Çok modlu prompt](./multimodal-prompting) konusunda anlatıldı.

**Görüntü üretmek** (**image generation**, **text-to-image**) için ayrı bir üretim modeli kullanırsınız. Girdi yalnızca metindir (bazen düzenlenecek bir görüntü de eklenir); çıktı bir görüntüdür. Prompt burada bir tariftir: konu, ortam, stil, ışık. Bölüm 10'da gördüğünüz gibi, metin üreten çok modlu LLM'lerin çoğu görüntü üretmez; sağlayıcılar bunun için ayrı modeller sunar ([Çok modlu LLM'ler](../10-large-language-models/multimodal-llms)).

İki iş için iyi prompt'un özellikleri farklıdır. Anlama prompt'u bir talimat gibi yazılır ve cevabı denetlenebilir olmalıdır. Üretim prompt'u bir sahne tarifi gibi yazılır ve doğru ya da yanlış bir cevabı yoktur; sonucu gözle değerlendirir ve prompt'u yineleyerek iyileştirirsiniz.

::: tip Akılda tutun
Görüntüyü anlamak için soru sorarsınız ve cevabı denetlersiniz. Görüntü üretmek için tarif yazarsınız ve sonucu yineleyerek iyileştirirsiniz.
:::

## Görüntüyü anlamak için prompt

Bir görüntü-dil modeline görüntüyle birlikte yalnızca "Bu ne?" yazarsanız, model görüntüde en çok dikkat çeken şeyi uzun bir paragrafla anlatır. Bir program için bu cevap çoğu zaman işe yaramaz. İyi bir anlama prompt'u, metin prompt'larındaki aynı dört soruyu cevaplar:

1. **Görev ne?** "Açıkla" yerine "sayacın ekranındaki kWh değerini oku" gibi tek ve dar bir iş verin.
2. **Görüntü hakkında ne biliniyor?** "Görüntü bir elektrik sayacının fotoğrafıdır" gibi bir bağlam cümlesi, modelin neye bakacağını daraltır. Ama yalnızca emin olduğunuz bilgileri yazın; model metindeki iddiaya görüntüden çok güvenebilir.
3. **Cevap hangi biçimde?** Tek satır, bir JSON nesnesi ya da sabit bir etiket listesi. Biçim kuralları [Çıktı biçimlendirme](./output-formatting) konusunda.
4. **Görüntü yetmezse ne olacak?** Görüntü bulanıksa, kesilmişse ya da hiç ilgili değilse modelin yazacağı bir kaçış cevabı verin. Bu cümle yoksa model en olası değeri tahmin eder.

Bir örnek: bir enerji şirketi, müşterilerin gönderdiği sayaç fotoğraflarından okuma almak istiyor.

```text
Görüntüde bir elektrik sayacı var. Sayacın ekranındaki kWh değerini rakam rakam oku.
Kurallar:
- Yalnızca ekranda gördüğün rakamları yaz; tahmin etme.
- Okuyamadığın her rakamın yerine ? yaz.
- Ekran görüntüde yoksa yalnızca EKRAN_YOK yaz.
Cevap biçimi: tek satırda yalnızca rakamlar, örneğin 0045821
```

"Rakam rakam oku" ifadesi modelden sayıyı bir bütün olarak tahmin etmek yerine her basamağa ayrı ayrı bakmasını ister. `?` kuralı, okunamayan basamakları uydurmak yerine işaretlemesine izin verir. `EKRAN_YOK` ise yanlış fotoğraf gönderildiğinde çalışır. Örnek cevap (`0045821`) biçimi gösterir; baştaki sıfırların da yazılacağını tek başına anlatır.

## Python ile okumayı denetlemek

Modelin cevabını iki katmanda denetleyeceğiz: önce biçim (yalnızca rakam ve `?` mi?), sonra anlam (bu okuma bu müşteri için makul mü?). Anlam denetimi için bir önceki ayın okumasını kullanıyoruz: sayaç geri gitmez ve bir ayda olağan dışı bir artış şüphelidir.

Aşağıdaki cevaplar bir modelden gelmiyor; denetimin farklı durumlara nasıl tepki verdiğini göstermek için elle yazıldı.

```python
import re

TALIMAT = (
    "Görüntüde bir elektrik sayacı var. Sayacın ekranındaki kWh değerini rakam rakam oku.\n"
    "Kurallar:\n"
    "- Yalnızca ekranda gördüğün rakamları yaz; tahmin etme.\n"
    "- Okuyamadığın her rakamın yerine ? yaz.\n"
    "- Ekran görüntüde yoksa yalnızca EKRAN_YOK yaz.\n"
    "Cevap biçimi: tek satırda yalnızca rakamlar, örneğin 0045821"
)

okuma_kalibi = re.compile(r"[0-9?]{5,8}")


def okumayi_denetle(cevap, onceki_okuma, en_fazla_artis=2000):
    cevap = cevap.strip()
    if cevap == "EKRAN_YOK":
        return "fotoğrafı yeniden iste"
    if not okuma_kalibi.fullmatch(cevap):
        return f"biçim dışı cevap: {cevap!r}"
    if "?" in cevap:
        return f"{cevap.count('?')} rakam okunamadı, insana gönder"
    deger = int(cevap)
    if deger < onceki_okuma:
        return f"{deger} önceki okumadan ({onceki_okuma}) küçük, şüpheli"
    if deger - onceki_okuma > en_fazla_artis:
        return f"artış {deger - onceki_okuma} kWh, olağan dışı"
    return f"kabul: {deger} kWh"


for cevap in ["0045821", "00458?1", "Sayaçta 45821 yazıyor.", "0048521", "0004582", "EKRAN_YOK"]:
    print(f"{cevap!r:26} → {okumayi_denetle(cevap, onceki_okuma=45310)}")
```

```text
'0045821'                  → kabul: 45821 kWh
'00458?1'                  → 1 rakam okunamadı, insana gönder
'Sayaçta 45821 yazıyor.'   → biçim dışı cevap: 'Sayaçta 45821 yazıyor.'
'0048521'                  → artış 3211 kWh, olağan dışı
'0004582'                  → 4582 önceki okumadan (45310) küçük, şüpheli
'EKRAN_YOK'                → fotoğrafı yeniden iste
```

`okuma_kalibi`, 5 ile 8 arasında karakterden oluşan ve yalnızca rakam ya da `?` içeren metinleri kabul eden bir düzenli ifadedir. `fullmatch` cevabın **tamamının** bu kalıba uymasını ister; böylece "Sayaçta 45821 yazıyor." gibi bir cümle, içinde doğru sayı olsa bile reddedilir. Program bu cevabı ayıklamaya çalışmaz, çünkü biçim kuralını çiğneyen bir cevap modelin talimatı tam izlemediğini gösterir.

Kalıba uyan ama `?` içeren bir okuma, model okuyamadığını söylediği için insana gider. Geri kalanlar sayıya çevrilir ve bir önceki okumayla karşılaştırılır.

Son iki satır, biçim denetiminin yakalayamayacağı iki tipik okuma hatasını gösteriyor. `0048521`'de iki basamağın yeri değişmiş (45821 yerine 48521); sayı geçerli görünür ama aylık artış 3.211 kWh'e çıkar. `0004582`'de bir basamak kaymış; sayı önceki okumadan küçüktür. Model bu tür hataları akıcı bir güvenle yapar. Onları yakalayan şey prompt değil, verinin kendi kurallarıdır.

::: tip Akılda tutun
Görüntü anlama prompt'unda dar bir görev, emin olduğunuz bir bağlam cümlesi, sabit bir cevap biçimi ve bir kaçış cevabı verin. Cevabı önce biçimiyle, sonra verinin kendi kurallarıyla kodla denetleyin.
:::

## Yaygın görevler için ipuçları

| Görev | Prompt'ta ne olmalı? | Dikkat |
| --- | --- | --- |
| Açıklama ya da alt metin | Kime yazıldığı (ekran okuyucu kullanan biri, bir katalog), uzunluk sınırı | Uzun açıklamalarda görüntüde olmayan ayrıntılar eklenebilir; kısa tutun |
| Yazı okuma (OCR benzeri) | "Gördüğün gibi yaz", okunamayan için işaret, sabit biçim | Küçük ve döndürülmüş yazılar; ilgili bölgeyi kırpın |
| Grafik ve tablo okuma | Hangi eksen, hangi seri, hangi birim | Benzer renkli ya da kesik çizgili seriler karışabilir |
| Karşılaştırma | Görüntülere ad verin ("Görüntü 1:"), neyin karşılaştırılacağını sayın | Sıra karışmasın; her farkı hangi görüntüde gördüğünü yazdırın |
| Sınıflandırma | Sabit etiket listesi ve her etiketin tanımı, "hiçbiri" seçeneği | Etiket listesi dışında cevap gelirse reddedin |
| Ekran görüntüsü | Hangi uygulama, hangi alan ya da düğme aranıyor | Konum ve koordinatlar yaklaşıktır |

Tablodaki uyarıların çoğu sağlayıcıların kendi belgelerinden gelir. OpenAI belgeleri (2026), çizgi stili (düz, kesik, noktalı) ya da rengi değişen grafiklerde, döndürülmüş yazılarda ve Japonca ya da Korece gibi Latin alfabesi dışındaki yazılarda modelin zorlanabileceğini yazar. Anthropic belgeleri (2026) sayıların ve konumların yaklaşık olduğunu, 200 pikselden küçük görüntülerde hata yapılabileceğini belirtir.

Anthropic'in 2026 prompt rehberi bir teknik daha önerir: modele görüntünün bir bölgesini kırpıp yakından bakmasını sağlayan bir araç vermek. Rehbere göre bu, görüntü değerlendirmelerinde tutarlı bir iyileşme sağladı. Aracınız yoksa aynı fikri elle uygulayabilirsiniz: önce bütün görüntüyü gönderip ilgili bölgenin nerede olduğunu sorun, sonra o bölgeyi kendiniz kırpıp ikinci bir istekle gönderin. Bu iki adımlı yapı bir [Prompt zincirleme](./prompt-chaining) örneğidir.

::: warning Görüntüyü anlatmak ile ondan hüküm çıkarmak ayrı işlerdir
"Bu ürün fotoğrafı kusurlu mu?" gibi bir soruya model doğrudan "evet" ya da "hayır" diyebilir, ama neye bakarak dediği belli olmaz. Önce gördüğünü anlatmasını ("yüzeyde gördüğün çizik, leke ya da kırıkları konumlarıyla listele"), sonra bu listeye göre karar vermesini isteyin. Böylece yanlış kararın nedenini, yani yanlış görülen şeyi, cevapta bulabilirsiniz.
:::

## Görüntü üretmek için prompt

Bir görüntü üretim modeli, verdiğiniz metni bir görsel tarif olarak okur. Google'ın Imagen için yazdığı prompt rehberi (Vertex AI belgeleri), başlangıç noktası olarak üç parçayı önerir: **konu** (**subject**), **bağlam ya da arka plan** (**context**) ve **stil** (**style**). Önce konuyu, sonra ortamı, sonra stili yazmanızı ve temel fikri kurduktan sonra ayrıntı ekleyerek yinelemenizi önerir. Hugging Face'in Diffusers belgeleri de konu, stil ve bağlamı üç temel öğe olarak sayar ve bunları anahtar sözcük listesi olarak değil, bir anlatı olarak yazmayı önerir: yeni modeller dili, anahtar sözcük eşleştirmesinden daha iyi anlar.

Bu üç parçaya pratikte iki parça daha eklenir: **kompozisyon** (çekim mesafesi, açı, nesnenin karedeki yeri) ve **ışık**. Imagen rehberi fotoğraf benzeri görüntüler için şu tür niteleyiciler önerir: kamera yakınlığı ("yakın çekim", "uzaktan"), kamera konumu ("havadan", "aşağıdan"), ışık ("doğal", "dramatik", "sıcak", "soğuk") ve objektif türü ("35 mm", "50 mm", "balık gözü", "geniş açı", "makro").

<PeImagePromptAnatomyDiagram />

Bu parçaları birleştiren bir prompt:

```text
Bir kafenin vitrininde duran tek bir dilim limonlu cheesecake. Arkada bulanık,
yağmurlu bir İstanbul sokağı. Yemek fotoğrafçılığı, 50 mm objektif, sığ alan
derinliği. Yakın çekim, tabak görüntünün sol üçte birinde. Pencereden gelen
yumuşak ve sıcak öğleden sonra ışığı.
```

Her cümle tek bir parçayı anlatıyor. "Tek bir dilim" sayıyı sabitler; yazmazsanız tabakta birkaç dilim çıkabilir. "Sığ alan derinliği" arka planın bulanık olmasını fotoğrafçılık diliyle söyler. "Sol üçte birinde" nesnenin karedeki yerini belirler.

### Görselin üstündeki yazı

Üretim modelleri görselin içine yazı koymakta uzun süre zorlandı ve hala her zaman kusursuz değildir. Imagen rehberi şu önerileri verir: yazıyı en iyi sonuç için 25 karakter ya da daha kısa tutun, iki ya da üç ifadeyi aşmayın, yazı tipini ve boyutunu genel terimlerle yönlendirebilirsiniz ama birebir bir yazı tipi beklemeyin ve birkaç kez yeniden üretmeyi göze alın. Yazıyı tırnak içinde vermek, hangi sözcüklerin görselde birebir görünmesi gerektiğini tarifin geri kalanından ayırır.

### En-boy oranı ve diğer ayarlar

Görselin boyutu, en-boy oranı, kaç görsel üretileceği ya da kalite gibi seçenekler çoğu zaman prompt metniyle değil, API'nin ayrı parametreleriyle verilir. Örneğin Imagen 3 rehberi beş en-boy oranı sayar (1:1, 4:3, 3:4, 16:9 ve 9:16); OpenAI'ın 2026 görüntü üretim belgeleri de boyut, kalite ve biçim gibi seçenekleri parametre olarak tanımlar. "Geniş ekran bir görsel üret" yazmak yerine ilgili parametreyi ayarlayın: parametreler kesin sonuç verir, metin ise yorumlanır.

### Yineleme ve prompt'un yeniden yazılması

Üretimde ilk sonuç nadiren istediğiniz görüntüdür. Sohbet tabanlı araçlarda bir sonraki mesajla değişiklik isteyebilirsiniz: "Aynı sahneyi akşam ışığıyla yeniden üret." OpenAI'ın 2026 belgelerindeki örnek de çok turlu bir düzeltmeyi gösterir ("Now make it look realistic").

Bazı araçlar, sizin prompt'unuzu üretimden önce kendisi yeniden yazar. OpenAI belgelerine göre (2026) Responses API'deki görüntü üretim aracında ana model prompt'u daha iyi sonuç için otomatik olarak yeniden yazar ve kullanılan metin `revised_prompt` alanında döner. Bu metni kaydedin: beklemediğiniz bir sonucun nedeni, sizin prompt'unuz değil, yeniden yazılmış hali olabilir.

::: tip Akılda tutun
Üretim prompt'unu bir sahne tarifi gibi yazın: konu, ortam, stil, kompozisyon ve ışık. Görseldeki yazıyı kısa tutup tırnak içinde verin; boyut ve oran gibi ayarları metne değil parametrelere yazın.
:::

## Negatif prompt

Negatif istem (**negative prompt**), üretilen görüntüde **olmasını istemediğiniz** şeyleri tarif eden ayrı bir metindir. Google'ın Vertex AI belgesindeki tanım budur ve örneği basittir: prompt "a pizza", negatif prompt "pepperoni" olduğunda sucuksuz pizzalar üretilir.

Negatif prompt'un ayrı bir alan olmasının bir nedeni var. Ana prompt'a "insan olmasın" yazarsanız, model "insan" sözcüğünü görüp tam tersine insan ekleyebilir. Vertex AI belgesi bu riski açıkça not eder: model "people" sözcüğünü, çıkarılacak değil eklenecek bir şey olarak yorumlayabilir. Önerilen çözüm, olumsuzlamayı ana prompt'tan çıkarıp istenmeyen öğeyi negatif prompt'a yazmaktır. Imagen prompt rehberi de negatif prompt'ta "no" ya da "don't" gibi talimat sözcükleri yerine istenmeyen öğeleri düz bir liste halinde yazmayı önerir: "wall, frame".

Peki her araç negatif prompt alır mı? Hayır, ve bu sizi yanıltabilir:

- **Stable Diffusion ailesi (Diffusers, 2026):** Diffusers belgelerine göre çoğu işlem hattı örneklemeyi hala sınıflandırıcısız yönlendirme (**classifier-free guidance**) ve isteğe bağlı bir `negative_prompt` ile yönlendirir. Stable Diffusion ailesinde `guidance_scale` ve `negative_prompt` birlikte verilir; `guidance_scale` yükseldikçe model prompt'a daha sıkı uyar, ama çok yüksek değerler doğal olmayan ya da aşırı doygun görüntüler verebilir.
- **Imagen (Vertex AI):** Belgeye göre negatif prompt yalnızca `imagen-3.0-generate-001`, `imagen-3.0-fast-generate-001` ve `imagen-3.0-capability-001` modellerinde desteklenir; `imagen-3.0-generate-002` ve sonraki Imagen modellerinde yoktur. Aynı sayfa, bu üç modelin kullanımdan kaldırıldığını ve uç noktaların 30 Haziran 2026'dan önce güncellenmesini önerdiğini yazar.
- **OpenAI görüntü modelleri (2026):** İncelediğimiz görüntü üretim belgesinde ayrı bir negatif prompt parametresinden söz edilmiyor.

Yani negatif prompt, eski ve açık ağırlıklı difüzyon modellerinde yaygın, yeni barındırılan modellerde ise giderek daha az bulunan bir özelliktir. Desteklemeyen bir araçta istenmeyenleri ana prompt'a "olmasın" diye eklemek yerine, istediğiniz sahneyi olumlu cümlelerle daha kesin tarif edin: "arkada insan olmasın" yerine "boş, ıssız bir sokak".

Aşağıdaki program, bir alan sözlüğünden üretim isteği kuruyor. Araç negatif prompt'u destekliyorsa istenmeyenleri ayrı alana koyuyor; desteklemiyorsa onları ana prompt'a eklemek yerine bir uyarı veriyor. Ayrıca ana prompt'ta olumsuzlama sözcükleri ve uzun görsel yazıları için uyarı üretiyor.

```python
OLUMSUZ_SOZCUKLER = ("no ", "not ", "without", "don't", "yok", "olmasın", "olmadan", "değil")


def uretim_prompt_u(alanlar, negatif_destekli):
    sirali = ["konu", "ortam", "stil", "kompozisyon", "isik"]
    cumleler = [alanlar[a] for a in sirali if alanlar.get(a)]
    uyarilar = []

    yazi = alanlar.get("yazi")
    if yazi:
        cumleler.append(f'Görselin üstünde yalnızca şu yazı olsun: "{yazi}"')
        if len(yazi) > 25:
            uyarilar.append(f"yazı {len(yazi)} karakter; kısa tutun")

    istek = {"prompt": ". ".join(cumleler) + "."}

    for cumle in cumleler:
        if any(s in cumle.lower() for s in OLUMSUZ_SOZCUKLER):
            uyarilar.append(f"olumsuz ifade ana prompt'ta: {cumle!r}")

    istenmeyen = alanlar.get("istenmeyen", [])
    if istenmeyen and negatif_destekli:
        istek["negative_prompt"] = ", ".join(istenmeyen)
    elif istenmeyen:
        uyarilar.append("bu araç negatif prompt almıyor; istenmeyenleri ana prompt'a yazmayın")

    return istek, uyarilar


alanlar = {
    "konu": "Bir kafenin vitrininde duran tek bir dilim limonlu cheesecake",
    "ortam": "Arkada bulanık, yağmurlu bir İstanbul sokağı",
    "stil": "Yemek fotoğrafçılığı, 50 mm objektif, sığ alan derinliği",
    "kompozisyon": "Yakın çekim, tabak görüntünün sol üçte birinde",
    "isik": "Pencereden gelen yumuşak ve sıcak öğleden sonra ışığı",
    "yazi": "Bugünün tatlısı",
    "istenmeyen": ["insan", "logo", "bulanık tabak"],
}

for destek in (True, False):
    istek, uyarilar = uretim_prompt_u(alanlar, destek)
    for anahtar, deger in istek.items():
        print(f"{anahtar}: {deger}")
    print("uyarılar:", uyarilar)
    print()

alanlar["ortam"] = "Arkada hiç insan olmasın"
print(uretim_prompt_u(alanlar, True)[1])
```

```text
prompt: Bir kafenin vitrininde duran tek bir dilim limonlu cheesecake. Arkada bulanık, yağmurlu bir İstanbul sokağı. Yemek fotoğrafçılığı, 50 mm objektif, sığ alan derinliği. Yakın çekim, tabak görüntünün sol üçte birinde. Pencereden gelen yumuşak ve sıcak öğleden sonra ışığı. Görselin üstünde yalnızca şu yazı olsun: "Bugünün tatlısı".
negative_prompt: insan, logo, bulanık tabak
uyarılar: []

prompt: Bir kafenin vitrininde duran tek bir dilim limonlu cheesecake. Arkada bulanık, yağmurlu bir İstanbul sokağı. Yemek fotoğrafçılığı, 50 mm objektif, sığ alan derinliği. Yakın çekim, tabak görüntünün sol üçte birinde. Pencereden gelen yumuşak ve sıcak öğleden sonra ışığı. Görselin üstünde yalnızca şu yazı olsun: "Bugünün tatlısı".
uyarılar: ["bu araç negatif prompt almıyor; istenmeyenleri ana prompt'a yazmayın"]

["olumsuz ifade ana prompt'ta: 'Arkada hiç insan olmasın'"]
```

`uretim_prompt_u` alanları sabit bir sırayla (konu, ortam, stil, kompozisyon, ışık) birleştirir. Böylece konu her zaman başta olur ve aynı alanlardan her seferinde aynı prompt çıkar. Bu, bir [Prompt şablonları](./prompt-templates) örneğidir.

Yazı alanı varsa tırnak içinde ayrı bir cümle olarak eklenir. 25 karakter sınırı Imagen rehberindeki öneriden geliyor; "Bugünün tatlısı" 15 karakter olduğu için uyarı çıkmıyor.

`negatif_destekli` değeri `True` iken istenmeyenler `negative_prompt` alanına gider. `False` iken alan hiç oluşturulmuyor ve istenmeyenler ana prompt'a eklenmiyor; bunun yerine bir uyarı dönüyor. Kod, istenmeyenleri ana prompt'a "olmasın" diye eklemeyi bilerek reddediyor, çünkü bu, istenmeyen şeyin adını modele bir kez daha vermek demektir.

Son satırda ortam alanı "Arkada hiç insan olmasın" olarak değiştirildi. Olumsuzlama denetimi bunu yakalıyor. Basit bir alt dize araması olduğu için bu denetim her olumsuzlamayı bulamaz ve yanlışlıkla eşleşebilir de; bir hatırlatıcı olarak düşünün, kesin bir kural olarak değil.

::: warning Ana prompt'taki olumsuzlama ters tepebilir
"Logosuz", "insan olmasın" ya da "no text" gibi ifadeler, istenmeyen nesnenin adını modele vermiş olur ve o nesne görüntüde belirebilir. Aracınız negatif prompt alıyorsa istenmeyenleri oraya düz bir liste olarak yazın. Almıyorsa sahneyi istenmeyen şeyin adını hiç anmadan, olumlu cümlelerle tarif edin: "logosuz bir fincan" yerine "düz beyaz porselen bir fincan".
:::

## Tuzaklar ve güvenlik

::: warning Üretilen görüntü bir kanıt değildir
Bir üretim modeli, gerçekte var olmayan bir ürünün, bir yerin ya da bir olayın son derece gerçekçi fotoğrafını üretebilir. Ürettiğiniz görselleri gerçek bir fotoğraf gibi sunmayın ve gerektiğinde yapay zeka ile üretildiklerini belirtin.
:::

::: warning Aynı prompt aynı görüntüyü vermez
Üretim modelleri her çağrıda farklı bir görüntü üretir. Bir kampanya için tutarlı bir karakter ya da ürün görünümü istiyorsanız, prompt'taki tarifi sabit tutun, değişen tek şey sahne olsun ve sonuçları gözle karşılaştırın. Bazı araçlar bir referans görüntü ya da görüntü düzenleme seçeneği sunar; tutarlılık gereken işlerde bunları kullanın.
:::

::: danger Gerçek kişiler ve başkalarının eserleri
Gerçek bir kişinin, onun izni olmadan, yanıltıcı ya da onur kırıcı bir görüntüsünü üretmek hem etik hem hukuki bir sorundur. Tanınmış markaların logoları ve başkalarının telifli karakterleri de hukuki risk taşır. Sağlayıcıların kullanım politikaları bu tür üretimleri çoğu zaman sınırlar. Uygulamanız kullanıcıların prompt yazmasına izin veriyorsa, bu prompt'ları ve sonuçları kendi kurallarınıza göre de denetleyin.
:::

::: danger Görüntü anlama girdisi de saldırı yolu olabilir
Anlamak için gönderdiğiniz görüntü bir kullanıcıdan ya da internetten geliyorsa, içine yazılmış talimatlar modeli yönlendirebilir. Görüntüdeki yazıyı veri olarak ele alın ve modelin bu tür girdilerle yapabileceği eylemleri sınırlayın. Ayrıntılar [İstem enjeksiyonu](./prompt-injection) konusunda.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Görüntü anlama | Image understanding, vision | Görüntüyü okuyup hakkında metin üretme. |
| Görüntü üretme | Image generation, text-to-image | Metin tarifinden yeni bir görüntü üretme. |
| Görüntü-dil modeli | Vision-language model | Görüntü ve metni birlikte işleyen model. |
| Konu, bağlam, stil | Subject, context, style | Bir üretim prompt'unun temel üç parçası. |
| Kompozisyon | Composition | Nesnelerin karedeki yeri, çekim mesafesi ve açı. |
| Negatif prompt | Negative prompt | Görüntüde olmasın istenen öğeleri tarif eden ayrı metin. |
| Sınıflandırıcısız yönlendirme | Classifier-free guidance | Difüzyon modellerinde prompt'a ne kadar sıkı uyulacağını ayarlayan yöntem. |
| Yeniden yazılmış prompt | Revised prompt | Aracın üretimden önce sizin prompt'unuzdan türettiği metin. |

## Özet

::: tip Özet
- Görüntü prompt'u iki iştir: görüntüyü anlamak (girdi görüntü, çıktı metin) ve görüntü üretmek (girdi metin, çıktı görüntü).
- Anlama prompt'unda dar bir görev, emin olunan bir bağlam, sabit bir biçim ve bir kaçış cevabı olmalı. Cevabı biçimiyle ve verinin kendi kurallarıyla kodla denetleyin.
- Hüküm gerektiren sorularda önce gördüğünü anlattırın, sonra karar verdirin. İlgili bölgeyi kırpmak ya da modele kırpma aracı vermek doğruluğu artırabilir.
- Üretim prompt'u bir sahne tarifidir: konu, ortam, stil, kompozisyon ve ışık. Imagen rehberi görsel yazıyı 25 karakterin altında tutmayı önerir. Boyut ve oran gibi ayarlar parametrelerle verilir.
- Bazı araçlar prompt'u yeniden yazar (OpenAI'da `revised_prompt`); bu metni kaydedin.
- Negatif prompt, istenmeyenleri ayrı bir alanda listeler. Stable Diffusion ailesi destekler; Imagen'de yalnızca eski ve kullanımdan kaldırılmış modeller destekler. Ana prompt'a "olmasın" yazmak ters tepebilir.
- Üretilen görüntüler kanıt değildir; gerçek kişiler, markalar ve görüntülerdeki gizli talimatlar ayrı risklerdir.
:::

## Kaynaklar

- [Google Cloud belgeleri: Imagen prompt and image attribute guide](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide)
- [Google Cloud belgeleri: Omit content using a negative prompt](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/omit-content-using-a-negative-prompt)
- [Hugging Face Diffusers belgeleri: Prompting](https://huggingface.co/docs/diffusers/main/en/using-diffusers/weighted_prompts)
- [OpenAI belgeleri: Image generation](https://developers.openai.com/api/docs/guides/image-generation)
- [OpenAI belgeleri: Images and vision](https://developers.openai.com/api/docs/guides/images-vision)
- [Anthropic belgeleri: Vision](https://platform.claude.com/docs/en/build-with-claude/vision)
- [Anthropic belgeleri: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
