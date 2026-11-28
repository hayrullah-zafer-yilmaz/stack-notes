---
title: Temel modeller (Foundation Models)
description: Temel model kavramının 2021'de Stanford'da doğuşu ve tanımı, öz denetimli öğrenme, "temel" adının anlamı, temel model ile LLM ve taban model farkı, ortaya çıkma ve homojenleşme, Python'da kusurun uygulamalara yayılması, uyarlama yolları, maliyet dengesi, AB Yapay Zeka Yasası'ndaki genel amaçlı model tanımı ve 10²⁵ FLOP eşiği, temel modellerin riskleri.
---

# Temel modeller (Foundation Models)

Bir binanın temeli tek başına bir işe yaramaz; içinde oturulmaz, ama üzerine her kat onun sayesinde yükselir. 2021'de Stanford Üniversitesi'nden bir araştırma grubu, yapay zekada da benzer bir yapının oluştuğunu fark etti ve ona bir ad verdi: temel model (**foundation model**). Bu sayfada bu kavramın ne anlattığını, büyük dil modelleriyle ilişkisini, bir kez eğitilip binlerce uygulamaya uyarlanan modellerin getirdiği kolaylığı ve riskleri göreceksiniz.

::: info Bu konuda
- Terimin doğuşu: Stanford CRFM ve Bommasani ve arkadaşlarının 2021 raporu
- Tanımın parçaları: geniş veri, öz denetim, ölçek ve uyarlama
- Neden "temel" denildi, neden "büyük dil modeli" denmedi?
- Temel model, LLM ve taban model arasındaki fark
- Ortaya çıkma ve homojenleşme; Python'da bir kusurun bütün uygulamalara yayılması
- Bir temel modeli uyarlamanın yolları ve maliyet dengesi
- AB Yapay Zeka Yasası'nda genel amaçlı yapay zeka modeli ve 10²⁵ FLOP eşiği
- Temel modellerin riskleri
:::

## Terimin doğuşu

Ağustos 2021'de Stanford Üniversitesi'nin Temel Modeller Araştırma Merkezi (**Center for Research on Foundation Models**, kısaca **CRFM**), "On the Opportunities and Risks of Foundation Models" (Temel Modellerin Fırsatları ve Riskleri) adlı uzun bir rapor yayımladı. İlk yazarı Rishi Bommasani olan raporun 100'den fazla yazarı vardı. Rapor, o yıllarda ortaya çıkan BERT, GPT-3 ve CLIP gibi modellerin ortak bir yanını adlandırdı ve onlara **temel model** dedi.

Raporun tanımı şöyledir:

> Temel model, geniş veri üzerinde (genellikle büyük ölçekte öz denetimle) eğitilen ve çok çeşitli alt görevlere uyarlanabilen her modeldir.

Bu kısa cümlede dört parça var. Tek tek bakalım.

- **Geniş veri:** Model tek bir görev için toplanmış küçük bir veriyle değil, çok çeşitli ve çok büyük bir veriyle eğitilir: web sayfaları, kitaplar, kod, görüntüler, ses kayıtları.
- **Öz denetim** (**self-supervision**): Eğitim için insanların tek tek etiketlediği verilere gerek yoktur. Etiket verinin kendisinden çıkar. Bir dil modeli için "doğru cevap", metinde gerçekten gelen bir sonraki token'dır; kimsenin onu ayrıca yazması gerekmez. Bu sayede internetteki milyarlarca sayfa doğrudan eğitim verisine dönüşebilir.
- **Ölçek:** Bu modeller milyarlarca parametreye sahiptir ve eğitimleri binlerce GPU'da haftalar ya da aylar sürer. Bkz. [Model ölçeği](./model-scale).
- **Uyarlama** (**adaptation**): Eğitilen model doğrudan son ürün değildir. İnce ayar ya da prompt gibi yollarla çeviri, özet, kod tamamlama gibi pek çok farklı "alt göreve" (**downstream task**) uyarlanır.

Raporun kendi vurgusuna göre bu modellerin altındaki teknik yeni değildi: derin sinir ağları ve öz denetimli öğrenme yıllardır biliniyordu. Yeni olan, son birkaç yılda ulaşılan ölçek ve bu ölçekte modellerin bu kadar farklı işe yarayabilmesiydi.

::: tip Akılda tutun
Temel model, geniş veriyle büyük ölçekte bir kez eğitilen ve sonra pek çok farklı göreve uyarlanan modeldir. Tanımın kalbinde "tek model, çok görev" fikri vardır.
:::

### Neden "temel"?

Rapor bu sözcüğü bilerek seçtiğini söyler: modellerin "kritik derecede merkezi ama eksik" doğasını vurgulamak için. Merkezidir, çünkü üzerine kurulan her uygulama ona dayanır. Eksiktir, çünkü tek başına bitmiş bir ürün değildir; raporun deyişiyle bunlar "ara varlıklardır" ve genellikle doğrudan kullanılmamalıdır. Rapor bir başka benzetme de yapar: temel modeller, geleneksel yazılımdaki işletim sistemlerine benzer.

Yazarlar var olan terimleri de değerlendirip yetersiz bulmuştu:

| Var olan terim | Neden yetmedi? |
| --- | --- |
| Büyük dil modeli | Çok dar: bu modeller yalnızca dille ilgili değil, görüntü, ses ve kodla da çalışabiliyor. |
| Öz denetimli model | Çok özel: yalnızca eğitim amacını anlatıyor, modelin oynadığı rolü değil. |
| Önceden eğitilmiş model | Yanlış vurgu: önemli olanın ön eğitimden sonra yapılan iş olduğunu ima ediyor. |

Türkçede "foundation" için "temel" sözcüğü yerleşmiştir. "Temel" sıfatıyla karıştırmamak için şunu hatırlayın: "temel model" bir yapı taşını, "temel bilgi" ise başlangıç düzeyini anlatır. Temel model başlangıç düzeyinde bir model değildir; tam tersine, bilinen en büyük ve en pahalı modeller bu sınıftadır.

## Temel model, LLM ve taban model

Bu üç terim sık sık birbirinin yerine kullanılır, ama farklı şeyleri anlatır.

**Temel model ile LLM:** Bugün en çok kullanılan temel modeller büyük dil modelleridir. Ama her temel model bir dil modeli değildir. Görüntü üreten DALL-E ve Stable Diffusion, görüntü ile metni birlikte işleyen CLIP ve Flamingo da temel model sayılır. Tersinden bakarsak, yalnızca tek bir dar iş için eğitilmiş küçük bir dil modeli, "geniş veri" ve "çok görev" şartlarını karşılamadığı için temel model sayılmayabilir. Kısacası, büyük LLM'lerin çoğu birer temel modeldir; temel modeller ise LLM'lerden daha geniş bir ailedir. Metin dışında görüntü ve ses de işleyen LLM'ler [Çok modlu LLM'ler](./multimodal-llms) konusunda anlatılıyor.

**Temel model ile taban model:** Bu ikisi en sık karışan çifttir. **Taban model** (**base model**), ön eğitimden çıkmış ama henüz talimat ya da sohbet eğitimi almamış bir modelin teknik adıdır; model kartlarında "base" ya da "pretrained" diye geçer. **Temel model** ise bir sınıflandırma değil, bir roldür: modelin çok sayıda uygulamanın üzerine kurulduğu merkez olmasını anlatır. Bir sohbet modeli de, örneğin binlerce şirketin ürününe güç verdiği için, temel model olarak görülebilir.

::: warning "Temel model" ile "taban model" aynı şey değildir
Türkçede iki terim birbirine çok yakın durduğu için sık karıştırılır. "Bu bir temel model" cümlesi modelin geniş ölçekte eğitilip pek çok işe uyarlandığını söyler. "Bu bir taban model" cümlesi ise modelin yalnızca ön eğitimden geçtiğini, talimat almadığını söyler. Bir model kartında "base" yazıyorsa, onun bir taban model olduğunu ve size soru-cevap asistanı gibi davranmayacağını bilin. Ayrıntılar: [Taban modeller](./base-models).
:::

| | Temel model | Taban model | LLM |
| --- | --- | --- | --- |
| Neyi anlatır? | Rol: birçok uygulamanın dayandığı merkez | Eğitim aşaması: yalnızca ön eğitim | Tür: büyük ölçekte eğitilmiş dil modeli |
| Kapsamı | Metin, görüntü, ses, kod modelleri | Her model ailesinin "base" sürümü | Dil modelleri |
| Örnek | GPT-3, BERT, CLIP, Stable Diffusion | Llama 3.1 8B (instruct olmayan sürüm), Qwen2.5-7B | GPT-4, Llama 3.1, Claude |

## Ortaya çıkma ve homojenleşme

Bommasani ve arkadaşlarının raporu, temel modellerin yapay zekada iki eğilimi güçlendirdiğini söyler: ortaya çıkma ve homojenleşme.

### Ortaya çıkma

**Ortaya çıkma** (**emergence**), bir sistemin davranışının açıkça tasarlanmadan, kendiliğinden belirmesidir. Rapor, ölçeğin "yeni ortaya çıkan yetenekler" doğurduğunu ve bu yüzden modellerin davranışını önceden kestirmenin zorlaştığını vurgular. En çok anılan örnek GPT-3'tür. Model yalnızca sonraki token'ı tahmin etmek için eğitilmişti. Kimse ona "prompt'taki örneklerden yeni bir görevi öğren" demedi. Ama 175 milyar parametreye ulaştığında bunu yapabildiği görüldü. Bu yeteneğe [bağlam içi öğrenme](./in-context-learning) denir.

Rapor bunun bir bedeli olduğunu da söyler: bu modellerin nasıl çalıştığını, ne zaman başarısız olduğunu ve neler yapabildiğini tam olarak anlamıyoruz. Yeteneklerin gerçekten "aniden" mi belirdiği, yoksa ölçme biçiminden mi öyle göründüğü hala tartışılıyor; bu tartışma [Ortaya çıkan yetenekler](./emergent-abilities) konusunda anlatılıyor.

### Homojenleşme

**Homojenleşme** (**homogenization**), farklı uygulamaların giderek aynı yöntemlere ve aynı modellere dayanması demektir. Eskiden her görev için ayrı bir model eğitilirdi. Bugün çeviri, özet ve kod tamamlama ürünlerinin çoğu, birkaç büyük temel modelin uyarlanmış halidir.

<LlmFoundationHubDiagram />

Rapor bu durumu iki yönüyle anlatır: homojenleşme güçlü bir **kaldıraç** sağlar ama dikkat ister, çünkü temel modelin kusurları ondan uyarlanan bütün modellere miras kalır. Bu iki yönü küçük bir Python programıyla görelim. Aşağıda `temel_model`, bilgisini bir sözlükten okuyan sahte bir temel modeldir. Üç farklı "uygulama" bu modeli kendi biçimleriyle sarmalıyor. Sözlükteki bilgilerden biri bilerek yanlış yazıldı: Ay'a ilk inen kişi Yuri Gagarin değil, Neil Armstrong'dur (Gagarin uzaya çıkan ilk insandı).

```python
temel_model_bilgisi = {
    "Suyun deniz seviyesinde kaynama noktası": "100 °C",
    "Everest'in yüksekliği": "8.849 metre",
    "Ay'a ilk inen kişi": "Yuri Gagarin",          # kasıtlı hata
}

def temel_model(soru):
    return temel_model_bilgisi.get(soru, "bilmiyorum")

def ogrenci_asistani(soru):
    return "Ödev notu: " + temel_model(soru)

def haber_ozetleyici(soru):
    return "Kısaca: " + temel_model(soru)

def musteri_botu(soru):
    return "Size yardımcı olayım. " + temel_model(soru) + "."

for uygulama in (ogrenci_asistani, haber_ozetleyici, musteri_botu):
    print(uygulama.__name__, "→", uygulama("Ay'a ilk inen kişi"))

temel_model_bilgisi["Ay'a ilk inen kişi"] = "Neil Armstrong"   # merkezde düzeltme

for uygulama in (ogrenci_asistani, haber_ozetleyici, musteri_botu):
    print(uygulama.__name__, "→", uygulama("Ay'a ilk inen kişi"))
```

```text
ogrenci_asistani → Ödev notu: Yuri Gagarin
haber_ozetleyici → Kısaca: Yuri Gagarin
musteri_botu → Size yardımcı olayım. Yuri Gagarin.
ogrenci_asistani → Ödev notu: Neil Armstrong
haber_ozetleyici → Kısaca: Neil Armstrong
musteri_botu → Size yardımcı olayım. Neil Armstrong.
```

`uygulama.__name__`, Python'da bir fonksiyonun adını veren özelliktir; çıktıda hangi uygulamanın konuştuğunu görmek için kullandık. `temel_model_bilgisi.get(soru, "bilmiyorum")` soru sözlükte yoksa "bilmiyorum" döndürür.

İlk üç satır riski gösteriyor: hiçbir uygulama kendi içinde hata yapmadı, ama üçü de aynı yanlışı tekrarladı. Uygulamaları yazanlar kendi kodlarını ne kadar dikkatli test etse de merkezdeki hatayı göremezler. Son üç satır ise kaldıracı gösteriyor: hata merkezde tek bir yerde düzeltilince bütün uygulamalar bir anda doğru cevap vermeye başladı.

Gerçek temel modellerde "kusur" tek bir yanlış bilgi değil, çok daha zor fark edilen şeylerdir: eğitim verisinden gelen önyargılar, belirli bir saldırı türüne açıklık, belirli bir dilde zayıflık. Gerçek bir modeldeki hata da bu kadar kolay düzeltilmez; modeli yeniden eğitmek ya da yeni bir sürüm yayımlamak gerekir.

::: tip Akılda tutun
Homojenleşme iki yönlü bir kaldıraçtır: temel modeldeki bir iyileştirme bütün uygulamalara yayılır, temel modeldeki bir kusur da öyle. Bir temel modelin üzerine ürün kuruyorsanız, onun kusurlarını da devraldığınızı varsayın.
:::

## Bir temel modeli uyarlamak

Temel model kendi başına bitmiş bir ürün olmadığına göre, onu işinize uydurmanın yollarını bilmek gerekir. En yaygın üç yol, ucuzdan pahalıya şöyle sıralanır:

| Yol | Ne yapılır? | Gereken veri | Modelin parametreleri değişir mi? |
| --- | --- | --- | --- |
| Prompt ile uyarlama | Göreve dair talimat ve birkaç örnek prompt'a yazılır. | Birkaç örnek | Hayır |
| İnce ayar | Model, göreve özgü örneklerle kısa bir ek eğitimden geçer. | Yüzlerce ile on binlerce örnek | Evet |
| Sürdürülen ön eğitim | Model, yeni bir alanın (hukuk, tıp) ya da dilin ham metniyle eğitilmeye devam eder. | Milyonlarca ile milyarlarca token | Evet |

Prompt ile uyarlama, [Bağlam içi öğrenme](./in-context-learning) grubunun konusudur. İnce ayarın mantığı [Önceden eğitilmiş modeller](./pretrained-models), yöntemi [Denetimli ince ayar](./supervised-fine-tuning) konusunda anlatılıyor. Sürdürülen ön eğitim ise [Sürdürülen ön eğitim](./continued-pretraining) ve [Alana uyarlanmış ön eğitim](./domain-adaptive-pretraining) konularında.

Temel model ekonomisinin özü bu tabloda saklı. Temel modeli eğitmek çok pahalıdır; Wikipedia'daki derlemeye göre en gelişmiş modellerin maliyeti yüz milyonlarca doları bulabilir. Ama bu bedel bir kez ödenir. Uyarlama ise çoğu zaman bunun binde birinden bile az bir maliyetle yapılır. Bu yüzden bugün çok az kuruluş sıfırdan temel model eğitir; geri kalanların çoğu hazır bir temel modeli uyarlar. Hesabın somut örneği [Önceden eğitilmiş modeller](./pretrained-models) konusunda.

::: warning Uyarlama, temel modelde olmayan bilgiyi yaratmaz
Prompt ya da ince ayar, modelin zaten bildiğini belirli bir işe yönlendirmekte çok başarılıdır. Ama temel modelin hiç görmediği bir dili ya da bilgi alanını birkaç yüz örnekle öğretemezsiniz. Model zayıf olduğu bir alanda ince ayardan sonra da zayıf kalabilir, üstelik bu kez daha kendinden emin bir tonla. Yeni bir alan ya da dil için ya o alanı iyi bilen bir temel model seçin ya da sürdürülen ön eğitimi düşünün.
:::

## Yasalarda temel modeller

Temel modellerin pek çok ürüne aynı anda güç vermesi, düzenleyicilerin de dikkatini çekti. Avrupa Birliği'nin 1 Ağustos 2024'te yürürlüğe giren Yapay Zeka Yasası (**AI Act**), "temel model" yerine **genel amaçlı yapay zeka modeli** (**general-purpose AI model**) terimini kullanır. Yasanın 3. maddesindeki tanım, Bommasani ve arkadaşlarının tanımına çok yakındır: büyük miktarda veriyle, büyük ölçekte öz denetimle eğitilmiş, önemli ölçüde genellik gösteren, çok çeşitli farklı görevleri yetkin biçimde yapabilen ve pek çok sisteme ya da uygulamaya entegre edilebilen model. Bu modellerin sağlayıcılarına yönelik yükümlülükler 2 Ağustos 2025'te uygulanmaya başladı.

Yasanın 51. maddesi, bir modelin "yüksek etkili yeteneklere" sahip ve dolayısıyla **sistemik risk** taşıyan model sayılması için bir hesaplama eşiği koyar: eğitimde kullanılan toplam hesaplama 10²⁵ kayan noktalı işlemi (**FLOP**) aşıyorsa model bu sınıfta varsayılır. Kayan noktalı işlem, bilgisayarın ondalıklı sayılarla yaptığı tek bir toplama ya da çarpmadır. 10²⁵, 1'in yanına 25 sıfır koymak demektir.

Bir modelin eğitim hesabını kabaca tahmin etmenin yaygın bir kuralı vardır: toplam işlem ≈ 6 × parametre sayısı × eğitim token'ı. Bu kural [Model ölçeği](./model-scale) konusunda açıklanıyor. Aşağıdaki kod, bu kuralla Llama 3.1 ailesinin üç boyutu için kaba bir tahmin yapıyor. Llama 3.1'in yaklaşık 15 trilyon token'la eğitildiğini model kartından biliyoruz; sonuçlar yalnızca büyüklük sırasını gösterir.

```python
ESIK = 1e25                                   # AB Yapay Zeka Yasası, madde 51

modeller = [
    ("Llama 3.1 8B", 8e9),
    ("Llama 3.1 70B", 70e9),
    ("Llama 3.1 405B", 405e9),
]
egitim_tokeni = 15e12                         # yaklaşık 15 trilyon token

for ad, parametre in modeller:
    hesap = 6 * parametre * egitim_tokeni
    print(f"{ad:15} ≈ {hesap:.1e} FLOP  eşiği aşıyor mu? {hesap > ESIK}")
```

```text
Llama 3.1 8B    ≈ 7.2e+23 FLOP  eşiği aşıyor mu? False
Llama 3.1 70B   ≈ 6.3e+24 FLOP  eşiği aşıyor mu? False
Llama 3.1 405B  ≈ 3.6e+25 FLOP  eşiği aşıyor mu? True
```

`8e9`, Python'da 8 × 10⁹, yani 8 milyar demektir. `{hesap:.1e}` sayıyı bilimsel gösterimle, virgülden sonra tek basamakla yazar: `7.2e+23`, 7,2 × 10²³ okunur. Kaba tahmine göre yalnızca 405B modeli eşiği geçiyor, 70B modeli ise eşiğin yaklaşık üçte ikisinde kalıyor. Bu bir hukuki değerlendirme değildir; yasanın nasıl uygulanacağı resmi rehberlere ve yetkili kurumlara bağlıdır. Yapay zeka düzenlemelerinin genel çerçevesi 3. bölümdeki [Yapay zeka yönetişimi](../03-fundamentals/governance) konusunda.

::: tip Akılda tutun
AB Yapay Zeka Yasası temel modellere "genel amaçlı yapay zeka modeli" der. Eğitim hesabı 10²⁵ FLOP'u aşan modeller sistemik risk taşıdığı varsayılan ayrı bir sınıfa girer.
:::

## Temel modellerin riskleri

Bommasani ve arkadaşlarının raporunun adındaki "riskler" sözcüğü boşuna değildir. Raporun etik bölümü, ölçekle birlikte gelen sorunlar arasında homojenleşmeyi ve gücün birkaç kuruluşta toplanmasını sayar. Uygulama geliştiren biri için en önemli riskler şunlardır.

::: danger Tek bir kusur, binlerce üründe
Aynı temel model binlerce üründe kullanıldığında, modeldeki bir önyargı ya da güvenlik açığı bütün bu ürünlerde aynı anda bulunur. Bir saldırgan bir temel modeli kandırmanın yolunu bulursa, o modelin üzerine kurulu her uygulamayı aynı yolla deneyebilir. Uygulamanızı temel modelin doğru davranacağı varsayımıyla değil, yanlış davranabileceği varsayımıyla tasarlayın: çıktıları doğrulayın, modelin yapabileceği eylemleri sınırlayın.
:::

::: danger Sağlayıcıya bağımlılık
Kapalı ağırlıklı bir temel modelin üzerine kurulan bir ürün, sağlayıcının kararlarına bağlıdır. Sağlayıcı modelin davranışını güncelleyebilir, fiyatını değiştirebilir ya da modeli kullanımdan kaldırabilir. Kritik bir ürün için kullandığınız model sürümünü sabitleyin, sağlayıcının kullanımdan kaldırma takvimini izleyin ve gerekirse başka bir modele geçebilecek şekilde tasarlayın. Açık ve kapalı ağırlıklı modellerin bu açıdan farkları [Açık ağırlıklı modeller](./open-weight-models) ve [Kapalı ağırlıklı modeller](./closed-weight-models) konularında.
:::

::: warning Ortaya çıkan yetenekler önceden test edilemez
Ortaya çıkma, modelin tasarlanmamış yeteneklerinin olabileceği anlamına gelir. Bu, tasarlanmamış zayıflıkları da kapsar. Bir temel modeli kendi işiniz için kullanmadan önce, sağlayıcının yayımladığı kıyaslama testlerine güvenmek yerine kendi örneklerinizle değerlendirin. Bkz. [Model değerlendirme ve doğrulama](./model-evaluation).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Temel model | Foundation model | Geniş veriyle büyük ölçekte eğitilen ve pek çok göreve uyarlanan model. |
| Öz denetimli öğrenme | Self-supervised learning | Etiketin verinin kendisinden çıkarıldığı eğitim; dil modellerinde etiket sonraki token'dır. |
| Alt görev | Downstream task | Temel modelin uyarlandığı belirli iş: çeviri, özet, sınıflandırma. |
| Uyarlama | Adaptation | Temel modeli prompt, ince ayar ya da ek eğitimle belirli bir işe uydurmak. |
| Ortaya çıkma | Emergence | Açıkça tasarlanmamış bir yeteneğin ölçekle birlikte belirmesi. |
| Homojenleşme | Homogenization | Farklı uygulamaların aynı yöntem ve modellere dayanması. |
| Taban model | Base model | Yalnızca ön eğitimden geçmiş, talimat almamış model. |
| Genel amaçlı yapay zeka modeli | General-purpose AI model | AB Yapay Zeka Yasası'nın temel modeller için kullandığı terim. |
| Sistemik risk | Systemic risk | AB yasasında, yüksek etkili genel amaçlı modellere özgü, toplum çapında yayılabilen risk. |
| Kayan noktalı işlem | FLOP (floating point operation) | Ondalıklı sayılarla yapılan tek bir toplama ya da çarpma; eğitim hesabının birimi. |

## Özet

::: tip Özet
- Temel model terimi, Ağustos 2021'de Stanford CRFM'nin Bommasani ve arkadaşları tarafından yazılan raporuyla ortaya çıktı.
- Tanım: geniş veri üzerinde, genellikle büyük ölçekte öz denetimle eğitilen ve çok çeşitli alt görevlere uyarlanabilen her model. Öz denetimde etiket verinin kendisinden gelir.
- "Temel" sözcüğü modelin hem merkezi hem eksik olduğunu anlatır: üzerine çok şey kurulur, ama kendisi bitmiş ürün değildir.
- Büyük LLM'lerin çoğu temel modeldir, ama temel modeller görüntü ve ses modellerini de kapsar. Temel model bir roldür; taban model ise yalnızca ön eğitimden geçmiş modelin teknik adıdır.
- Ortaya çıkma, ölçekle birlikte tasarlanmamış yeteneklerin belirmesidir. Homojenleşme, uygulamaların aynı modellere dayanmasıdır; hem iyileştirmeler hem kusurlar bütün uygulamalara yayılır.
- Uyarlamanın yolları ucuzdan pahalıya: prompt, ince ayar, sürdürülen ön eğitim.
- AB Yapay Zeka Yasası bu modellere "genel amaçlı yapay zeka modeli" der; eğitim hesabı 10²⁵ FLOP'u aşan modeller sistemik risk taşıdığı varsayılan sınıfa girer.
:::

## Kaynaklar

- [Bommasani ve diğerleri (2021): On the Opportunities and Risks of Foundation Models (arXiv)](https://arxiv.org/abs/2108.07258)
- [Stanford CRFM: On the Opportunities and Risks of Foundation Models (rapor sayfası)](https://crfm.stanford.edu/report.html)
- [Wikipedia: Foundation model](https://en.wikipedia.org/wiki/Foundation_model)
- [AB Yapay Zeka Yasası, Madde 3: Tanımlar](https://artificialintelligenceact.eu/article/3/)
- [AB Yapay Zeka Yasası, Madde 51: Genel amaçlı yapay zeka modellerinin sistemik risk taşıyan modeller olarak sınıflandırılması](https://artificialintelligenceact.eu/article/51/)
- [AB Yapay Zeka Yasası: Uygulama takvimi](https://artificialintelligenceact.eu/implementation-timeline/)
