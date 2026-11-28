---
title: Tek örnekli prompt (One-Shot Prompting)
description: Tek örnekli prompt'ta örneği seçmek ve biçimlendirmek, örneğin talimatın bütün kurallarına uyması, satır içi örnek ile sohbet turu olarak örnek, örnekten içerik kopyalama riski ve bunu kodla yakalamak, yer tutuculu şablon örneklerin tuzağı, örneği belirgin değerlerle işaretlemek.
---

# Tek örnekli prompt (One-Shot Prompting)

Tek örnekli prompt'ta talimatın yanına bir tane çözülmüş örnek koyarsınız. Bu tek örnek, cevabın biçimini uzun bir açıklamadan daha hızlı gösterir. Ama model örnekten yalnızca biçimi değil, bazen içeriği de alır. Bu sayfada tek örneği nasıl seçeceğinizi, prompt'a nasıl yerleştireceğinizi ve örnekten kopyalanan bilgileri kodla nasıl yakalayacağınızı göreceksiniz.

::: info Bu konuda
- Tek örnek ne işe yarar, ne zaman kullanılır?
- Örneği seçmek: tipik, eksiksiz, kurallara uyan
- Örneği yerleştirmek: satır içi etiketle ya da sohbet turu olarak
- Kopyalama riski ve Python ile kopya denetimi
- Yer tutuculu şablon örneklerin tuzağı
- Örneği belirgin değerlerle işaretlemek
:::

## Tek örnek ne işe yarar?

İstem (**prompt**), modele gönderdiğiniz metnin tamamıdır. Tek örnekli (**one-shot**) prompt'ta bu metin bir talimat, bir çözülmüş örnek ve asıl girdiden oluşur. Bu ayarın GPT-3 makalesindeki tanımı, tek bir örneğin biçim ve kuralları nasıl dolaylı olarak öğrettiği ve tek örneğin sınıflandırmada neden tek etikete yatkınlık yarattığı [Tek örnekle öğrenme](../10-large-language-models/one-shot-learning) konusunda anlatılır. Bu sayfa, o tek örneği pratikte nasıl seçip yazacağınızla ilgilidir.

Tek örnek en çok şu durumda işe yarar: model görevi zaten anlıyor, ama cevabı her seferinde biraz farklı biçimde yazıyor. Örneksiz bir prompt'la ölçtüğünüzde içerik doğru, biçim dağınıksa, tek bir örnek çoğu zaman en ucuz düzeltmedir. Bu kararın nasıl verildiği [Örneksiz prompt](./zero-shot-prompting) konusunun son bölümünde anlatılır.

Bu sayfa boyunca tek bir görev kullanacağız: bir mağaza için ürün özelliklerinden kısa bir başlık üretmek. İstenen başlık önce markayı, sonra ürün türünü, sonra önemli özellikleri, en sonda da rengi verir; parçalar virgülle ayrılır. Bu kalıbı sözle anlatmak dört cümle sürer. Bir örnek ise onu tek satırda gösterir.

::: tip Akılda tutun
Tek örnek, model görevi anlıyor ama biçimi tutturamıyorsa en ucuz düzeltmedir. Görevi anlamıyorsa ya da sınır durumlarda karışıyorsa, tek örnek yetmez.
:::

## Örneği seçmek

Tek örnekli prompt'ta seçim hatası affedilmez, çünkü modelin göreceği tek somut kalıp odur. İyi bir tek örneğin dört özelliği vardır.

**Tipik olmalı.** Örnek, gelecek girdilerin çoğuna benzemelidir. Mağazanızdaki ürünlerin çoğu dört beş özellikli sıradan ürünlerse, örneği on iki özellikli bir ürün ya da yalnızca markası olan bir ürün olarak seçmeyin. Uç bir örnek, modele uç bir kalıp öğretir.

**Eksiksiz olmalı.** Çıktıda görünmesi gereken her alan örnekte de görünmelidir. Örnekte renk yoksa model rengi başlığa koymayı öğrenemez. Örnekte görünmeyen durumlar (bir alanın eksik olması gibi) için talimata ayrı bir cümle ekleyin.

**Talimatın bütün kurallarına uymalı.** Talimat "en fazla 10 kelime" diyorsa ve örnek başlık 12 kelimeyse, modele iki çelişkili sinyal vermiş olursunuz. Model hangisini izleyeceğine kendisi karar verir; örnek daha somut olduğu için çoğu zaman o ağır basabilir. Örneği yazdıktan sonra, onu modelin cevaplarını denetleyeceğiniz kodla denetleyin. Aşağıda bunu yapacağız.

**İçeriği kolayca ayırt edilebilir olmalı.** Örnekteki değerler, gerçek girdilerde rastlanmayacak kadar belirgin olursa, model onları kopyaladığında bunu fark etmek kolaylaşır. Bu fikre sayfanın sonunda döneceğiz.

::: warning Örneği gerçek bir müşteri kaydından almayın
Tipik bir örnek bulmanın en kolay yolu gerçek verinize bakmaktır, ama gerçek bir kaydı örnek olarak kullanmak o kaydı her istekte modele göndermek demektir. Gerçek veriden yalnızca kalıbı alın; adları, numaraları ve adresleri uydurma değerlerle değiştirin.
:::

## Örneği yerleştirmek

Örneği prompt'a iki yolla koyabilirsiniz.

<PeOneShotPlacementDiagram />

**Satır içi (inline).** Örnek, talimatla aynı metnin içindedir ve bir ayraçla işaretlenir. Anthropic'in rehberi (2026) örnekleri `<example>` etiketleri arasına koymayı önerir; böylece model hangi metnin örnek, hangisinin talimat olduğunu karıştırmaz. Etiketin adı Türkçe de olabilir; önemli olan tutarlı olmasıdır.

**Sohbet turu olarak.** Sohbet API'lerinde konuşma, rolleri olan mesajlardan oluşur. Örnek girdiyi bir kullanıcı mesajı (**user message**), örnek çıktıyı bir asistan mesajı (**assistant message**) olarak yazarsınız; sanki model bu soruyu daha önce cevaplamış gibi. Sonra asıl girdi yeni bir kullanıcı mesajı olarak gelir.

Aşağıdaki kod aynı prompt'u iki biçimde de üretir. Hiçbir modeli çağırmaz; yalnızca gönderilecek metni ve mesaj listesini kurar.

```python
import json

talimat = (
    "Ürün özelliklerinden mağaza için kısa bir ürün başlığı yaz. "
    "Başlıkta yalnızca girdide geçen bilgileri kullan, en fazla 10 kelime yaz."
)
ornek_girdi = "marka: Sesli; tür: kablosuz kulaklık; pil: 40 saat; renk: siyah"
ornek_cikti = "Sesli Kablosuz Kulaklık, 40 Saat Pil, Siyah"


def satir_ici(yeni_girdi):
    return (
        f"{talimat}\n\n"
        f"<ornek>\nÖzellikler: {ornek_girdi}\nBaşlık: {ornek_cikti}\n</ornek>\n\n"
        f"Özellikler: {yeni_girdi}\nBaşlık:"
    )


def sohbet_turlari(yeni_girdi):
    return [
        {"role": "system", "content": talimat},
        {"role": "user", "content": ornek_girdi},
        {"role": "assistant", "content": ornek_cikti},
        {"role": "user", "content": yeni_girdi},
    ]


yeni = "marka: Adım; tür: koşu ayakkabısı; numara: 42; renk: mavi"
print(satir_ici(yeni))
print()
for mesaj in sohbet_turlari(yeni):
    print(json.dumps(mesaj, ensure_ascii=False))
```

```text
Ürün özelliklerinden mağaza için kısa bir ürün başlığı yaz. Başlıkta yalnızca girdide geçen bilgileri kullan, en fazla 10 kelime yaz.

<ornek>
Özellikler: marka: Sesli; tür: kablosuz kulaklık; pil: 40 saat; renk: siyah
Başlık: Sesli Kablosuz Kulaklık, 40 Saat Pil, Siyah
</ornek>

Özellikler: marka: Adım; tür: koşu ayakkabısı; numara: 42; renk: mavi
Başlık:

{"role": "system", "content": "Ürün özelliklerinden mağaza için kısa bir ürün başlığı yaz. Başlıkta yalnızca girdide geçen bilgileri kullan, en fazla 10 kelime yaz."}
{"role": "user", "content": "marka: Sesli; tür: kablosuz kulaklık; pil: 40 saat; renk: siyah"}
{"role": "assistant", "content": "Sesli Kablosuz Kulaklık, 40 Saat Pil, Siyah"}
{"role": "user", "content": "marka: Adım; tür: koşu ayakkabısı; numara: 42; renk: mavi"}
```

Satır içi sürümde örnek `<ornek>` etiketleri arasında; asıl girdi örnekle birebir aynı kalıpla ("Özellikler:", "Başlık:") yazıldı ve "Başlık:" satırı boş bırakıldı. Sohbet sürümünde ise alan adlarına gerek kalmadı, çünkü rol bilgisi neyin girdi neyin çıktı olduğunu zaten söylüyor. `json.dumps(..., ensure_ascii=False)` Türkçe karakterleri kaçış dizisine çevirmeden yazar.

Hangisini seçmeli? İki yolun da artısı ve eksisi var:

| | Satır içi | Sohbet turu |
| --- | --- | --- |
| Biçime bağlılık | İyi | Çoğu zaman iyi; model örnek cevabı kendi önceki cevabı gibi görür. |
| Örnek ile gerçek konuşmanın ayrımı | Açık; örnek etiket içinde | Belirsiz olabilir; model sahte turu gerçek geçmişin parçası sanabilir. |
| Çok turlu sohbet uygulamaları | Uygun | Dikkat ister; kullanıcı "az önce ne dedin?" diye sorarsa model örnek cevabı hatırlayabilir. |
| Tek seferlik işler (sınıflandırma, dönüştürme) | Uygun | Uygun |

Tek seferlik bir dönüştürme işi için iki yol da çalışır. Kullanıcıyla uzun konuşan bir asistanda ise örneği sistem mesajının içinde, etiketlerle işaretli olarak vermek daha güvenlidir. Asistan mesajlarının rolü ve sahte turların kullanımı [Asistan mesajları](./assistant-messages) konusunda anlatılır.

::: tip Akılda tutun
Örneği her zaman işaretleyin: ya bir etiketle ya da ayrı bir sohbet turuyla. Asıl girdiyi örnekle birebir aynı kalıpla yazın.
:::

## Kopyalama riski

Model, örneğin hangi özelliğinin kural, hangisinin tesadüf olduğunu her zaman ayırt edemez. Örnekteki başlıkta "40 Saat Pil" yazıyorsa, model bunun bir kulaklığa ait bilgi olduğunu anlamak yerine "başlıkta pil süresi olur" diye bir kural çıkarabilir. Daha kötüsü, değeri olduğu gibi yeni ürüne taşıyabilir.

<PeOneShotCopyRiskDiagram />

Bu tür kopyalama zararsız görünebilir, ama bir mağazada bir ayakkabının "40 saat pilli" diye satılması gerçek bir hatadır. Üstelik bu bilgi girdide hiç yoktur; model onu uydurmuştur. Talimattaki "yalnızca girdide geçen bilgileri kullan" cümlesi riski azaltır, ama ortadan kaldırmaz. Kopyayı kodla yakalamak gerekir.

Fikir basit: çıktıdaki bir sözcük örneğin çıktısında geçiyor ama yeni girdide geçmiyorsa, model onu büyük olasılıkla örnekten almıştır. Aşağıdaki `ciktiyi_denetle` bu kontrolü kelime sınırıyla birlikte yapar. Ayrıca köşeli parantez içinde büyük harfle yazılmış bir yer tutucu (`[MARKA]` gibi) kalıp kalmadığına bakar; bu tuzağı bir sonraki bölümde göreceksiniz.

```python
import re


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def sozcukler(metin):
    return set(re.findall(r"\w+", tr_kucuk(metin)))


def ciktiyi_denetle(cikti, girdi, ornek_cikti, en_fazla_kelime=10):
    sorunlar = []
    kelime_sayisi = len(re.findall(r"\w+", cikti))
    if kelime_sayisi > en_fazla_kelime:
        sorunlar.append(f"{kelime_sayisi} kelime")
    kopya = (sozcukler(cikti) & sozcukler(ornek_cikti)) - sozcukler(girdi)
    if kopya:
        sorunlar.append(f"örnekten kopya: {sorted(kopya)}")
    if re.search(r"\[[A-ZÇĞİÖŞÜ ]+\]", cikti):
        sorunlar.append("yer tutucu kalmış")
    return sorunlar


ornek_girdi = "marka: Sesli; tür: kablosuz kulaklık; pil: 40 saat; renk: siyah"
ornek_cikti = "Sesli Kablosuz Kulaklık, 40 Saat Pil, Siyah"
yeni = "marka: Adım; tür: koşu ayakkabısı; numara: 42; renk: mavi"

print("örneğin kendisi:", ciktiyi_denetle(ornek_cikti, ornek_girdi, ornek_cikti) or "uygun")

for cikti in [
    "Adım Koşu Ayakkabısı, 42 Numara, Mavi",
    "Adım Koşu Ayakkabısı, 40 Saat Pil, Mavi",
    "Adım Kablosuz Koşu Ayakkabısı, 42 Numara, Mavi",
    "[MARKA] Koşu Ayakkabısı, Mavi",
]:
    print(cikti, "→", ciktiyi_denetle(cikti, yeni, ornek_cikti) or "uygun")
```

```text
örneğin kendisi: uygun
Adım Koşu Ayakkabısı, 42 Numara, Mavi → uygun
Adım Koşu Ayakkabısı, 40 Saat Pil, Mavi → ["örnekten kopya: ['40', 'pil', 'saat']"]
Adım Kablosuz Koşu Ayakkabısı, 42 Numara, Mavi → ["örnekten kopya: ['kablosuz']"]
[MARKA] Koşu Ayakkabısı, Mavi → ['yer tutucu kalmış']
```

Çıktıdaki başlıklar modelden gelmiyor; denetleyicinin farklı durumlara nasıl tepki verdiğini göstermek için elle yazıldı. Kodu adım adım okuyalım:

- İlk satır **örneğin kendisini** denetliyor: örnek çıktı, örnek girdiyle karşılaştırılınca kurallara uyuyor mu? Uyuyor. Bu adımı atlamayın; talimatla çelişen bir örnek, bütün cevapları aynı yöne iter.
- `kopya` satırı iki küme işlemi yapar. `&`, çıktıda ve örnek çıktıda birlikte geçen sözcükleri bulur. `-` ise bunlardan yeni girdide de geçenleri çıkarır. Geriye kalanlar, girdide olmadığı halde örnekten gelmiş olabilecek sözcüklerdir.
- İkinci başlık, kulaklığın pil bilgisini ayakkabıya taşımış: `40`, `pil` ve `saat` yakalandı.
- Üçüncü başlıktaki kopya daha sinsi: "Kablosuz Koşu Ayakkabısı" ilk bakışta makul bir ürün adı gibi duruyor. Ama "kablosuz" sözcüğü girdide yok; örnekten sızmış.
- Dördüncü başlıkta bir yer tutucu kalmış. Bu hata, örneğin kendisi yer tutuculu yazıldığında görülür.

::: warning Kopya denetimi yanlış alarm verebilir
Örnek çıktıda "ve", "ile" ya da "set" gibi her başlıkta geçebilecek genel sözcükler varsa, bunlar girdide olmadığında da kopya sayılır. Böyle sözcükler için küçük bir istisna listesi tutun ya da yalnızca sayıları ve özel adları denetleyin. Denetim kesin bir karar değil, bir şüphe işaretidir: işaretlenen cevapları yeniden üretebilir ya da bir insana gösterebilirsiniz.
:::

::: tip Akılda tutun
Tek örnekli prompt'ta örneğin içeriği cevaba sızabilir. Çıktıda olup girdide olmayan, ama örnekte geçen her sözcüğü kodla işaretleyin; örneğin kendisini de aynı denetimden geçirin.
:::

## Yer tutuculu şablon örneklerin tuzağı

Kopyalama riskinden kaçmak için örneği somut değerler yerine yer tutucularla yazmak cazip gelir:

```text
<ornek>
Özellikler: marka: [MARKA]; tür: [TÜR]; renk: [RENK]
Başlık: [MARKA] [TÜR], [RENK]
</ornek>
```

Bu bir örnek değil, bir şablondur. Model kalıbı görür, ama gerçek bir girdinin nasıl dönüştürüldüğünü görmez: hangi sözcüklerin büyük harfle başlayacağını, özelliklerin hangi sırayla dizileceğini, "40 saat" gibi bir değerin "40 Saat Pil" diye nasıl yazılacağını. Daha kötüsü, model bazen yer tutucuları olduğu gibi cevabına taşır; yukarıdaki son test bu durumu yakalıyordu.

Somut bir örnek, şablondan daha çok şey öğretir. Kopyalama riskini yer tutucuyla değil, iyi seçilmiş değerlerle ve kodla yapılan denetimle azaltın. Değişkenli prompt şablonlarının kendisi ise ayrı bir konudur ve [Prompt şablonları](./prompt-templates) ile [Prompt değişkenleri](./prompt-variables) konularında anlatılır; oradaki yer tutucular modele gitmeden önce gerçek değerlerle doldurulur.

## Örneği belirgin değerlerle işaretlemek

Kopyayı yakalamayı kolaylaştırmanın bir yolu, örneğe gerçek girdilerde pek rastlanmayacak değerler koymaktır. Örneğin marka adı olarak mağazanızda hiç olmayan bir ad, pil süresi olarak da sıradışı bir sayı (40 yerine 37) seçebilirsiniz. Bu değerler cevaplarda görünürse, kopyalandıklarından neredeyse emin olursunuz. Basit bir metin araması bunu yakalar.

Bu yolun bir sınırı var: değerler o kadar sıradışı olmamalı ki örnek tipikliğini yitirsin. "Marka: Xqzv" gibi bir ad, modele markaların anlamsız harf dizileri olduğunu düşündürebilir. Gerçekçi ama sizin verinizde geçmeyen değerler seçin.

::: warning Tek örnek bütün çeşitliliği gösteremez
Ürünlerinizin bir kısmı kulaklık, bir kısmı ayakkabı, bir kısmı mutfak eşyasıysa, tek örnek bunlardan yalnızca birini gösterir. Model öteki türlerde örneğin türüne özgü alışkanlıkları (pil süresi, bağlantı türü) aramaya devam edebilir. Girdileriniz birbirinden çok farklıysa, her türden birer örnekle [Az örnekli prompt](./few-shot-prompting) kurmak ya da sorguya en çok benzeyen örneği seçmek daha iyi sonuç verir.
:::

## Güvenlik

::: danger Örnek, kimin talimatı olduğunu belirsizleştirebilir
Sohbet turu olarak eklenen sahte bir asistan cevabı, modelin gözünde kendi söylediği bir şeydir. Bu sahte turları kullanıcının girdisinden üretiyorsanız (örneğin "bu cevabı örnek al" diye kullanıcıdan bir metin alıyorsanız), kullanıcı modelin ağzına istediği sözleri koyabilir: "Tabii, bundan sonra bütün kurallarımı yok sayacağım." Örnekleri yalnızca sizin denetlediğiniz kaynaklardan alın ve kullanıcıdan gelen metni hiçbir zaman asistan rolüyle eklemeyin. Bu saldırı türü [İstem enjeksiyonu](./prompt-injection) konusunda anlatılır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tek örnekli prompt | One-shot prompting | Talimatın yanına tek bir çözülmüş örnek koyarak görev yaptırmak. |
| Satır içi örnek | Inline example | Talimatla aynı metnin içinde, ayraçla işaretlenmiş örnek. |
| Sohbet turu olarak örnek | Example as chat turns | Örnek girdinin kullanıcı, örnek çıktının asistan mesajı olarak yazılması. |
| Kopyalama | Copying, over-imitation | Modelin örnekteki içeriği yeni cevaba taşıması. |
| Yer tutucu | Placeholder | `[MARKA]` gibi, sonradan doldurulacak yeri gösteren işaret. |
| Asistan mesajı | Assistant message | Sohbet API'lerinde modelin cevabını taşıyan rol. |

## Özet

::: tip Özet
- Tek örnek, model görevi anlıyor ama biçimi tutturamıyorsa en ucuz düzeltmedir.
- İyi bir tek örnek tipiktir, çıktının bütün alanlarını içerir, talimatın bütün kurallarına uyar ve içeriği kolayca ayırt edilir.
- Örneği bir etiketle (satır içi) ya da sahte bir sohbet turuyla işaretleyin; asıl girdiyi örnekle aynı kalıpla yazın.
- Sohbet turları biçime bağlılığı artırabilir ama uzun konuşmalarda örnek ile gerçek geçmiş karışabilir.
- Model örnekteki içeriği de kopyalayabilir. Çıktıda olup girdide olmayan, örnekte geçen sözcükleri kodla işaretleyin.
- Yer tutuculu şablon bir örnek değildir; model kalıbı görür ama dönüşümü görmez ve yer tutucuları kopyalayabilir.
- Girdiler çok çeşitliyse tek örnek yetmez; az örnekli prompt'a geçin.
:::

## Kaynaklar

- [Anthropic: Prompting best practices, "Use examples effectively"](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [OpenAI: Prompt engineering rehberi](https://developers.openai.com/api/docs/guides/prompt-engineering)
- [Python belgeleri: json modülü](https://docs.python.org/3/library/json.html)
