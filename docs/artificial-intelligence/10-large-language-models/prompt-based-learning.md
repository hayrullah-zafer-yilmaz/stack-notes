---
title: Prompt tabanlı öğrenme (Prompt-Based Learning)
description: Doğal dil işlemede "ön eğit, prompt ver, tahmin et" paradigması, Liu ve arkadaşlarının 2021 taramasındaki dört dönem, şablon, boşluk ve cevap kavramları, boşluk doldurma ve önek prompt'ları, sözelleştiriciler ve Python'da oyuncak bir örnek, görevlerin metin tamamlamaya çevrilmesi, şablon arama, ayar stratejileri ve paradigmanın bugünkü mirası.
---

# Prompt tabanlı öğrenme (Prompt-Based Learning)

Bugün bir LLM'e talimat yazıp cevap almak çok doğal görünüyor. Oysa birkaç yıl öncesine kadar doğal dil işlemede (**natural language processing**, **NLP**) her görev için ayrı bir model eğitilirdi. Prompt tabanlı öğrenme, bu ikisi arasındaki köprüdür: görevi modele uydurmak yerine, görevi modelin zaten bildiği işe, yani metin tamamlamaya çevirmek. Bu sayfada bu fikrin nereden geldiğini, şablonların ve sözelleştiricilerin nasıl çalıştığını ve bugünkü prompt kullanımına neler bıraktığını göreceksiniz.

::: info Bu konuda
- Dil modelleri neyi tahmin eder: sonraki token ve boşluk doldurma
- Eski yol: her görev için ince ayar
- "Ön eğit, prompt ver, tahmin et" ve NLP'deki dört dönem
- Üç adım: şablon ekleme, cevap arama, cevap eşleme
- Boşluk doldurma ve önek prompt'ları
- Sözelleştirici ve Python'da oyuncak bir sınıflandırıcı
- Görevleri metin tamamlamaya çevirmek
- Şablon arama ve ayar stratejileri
- Paradigmanın bugünkü mirası
:::

## Önce: dil modeli neyi tahmin eder?

Bir dil modeli, metni token adı verilen küçük parçalara bölerek okur. Türkçede token için "belirteç" karşılığı da kullanılır. Bir token bir kelime, bir kelime parçası ya da bir noktalama işareti olabilir. Modelin ön eğitimde öğrendiği iş, eksik bırakılmış bir metne gelebilecek token'lara olasılık vermektir. Bu iş iki biçimde kurulur:

- **Sonraki token tahmini.** GPT ailesi gibi modeller bir metnin **devamını** tahmin eder. "Bugün hava çok" metnine "güzel", "soğuk", "sıcak" gibi devamlar için olasılık verir. Ayrıntılar [Sonraki token tahmini](./next-token-prediction) ve [GPT mimarisi](./gpt-architecture) konularındadır.
- **Maskeli dil modeli.** BERT gibi modeller metnin **ortasındaki** bir boşluğu doldurur. "Bugün hava çok [MASK], şemsiyeni al." cümlesinde `[MASK]` yerine "yağmurlu" ya da "kapalı" gelmesine yüksek olasılık verir. Ayrıntılar [BERT mimarisi](./bert-architecture) konusundadır.

Her iki durumda da model, büyük bir metin derlemi üzerinde, etiket gerektirmeyen bir işle eğitilir: metnin bir kısmını gizle, modelden tahmin etmesini iste. Prompt tabanlı öğrenmenin bütün fikri bu yeteneği kullanmaya dayanır.

::: tip Akılda tutun
Ön eğitilmiş bir dil modelinin bildiği tek iş, metindeki eksik parçaya olasılık vermektir: ya metnin devamına ya da ortasındaki bir boşluğa.
:::

## Eski yol: her görev için ince ayar

2018'de BERT yayımlandığında, onu bir görevde kullanmanın standart yolu şuydu: ön eğitilmiş modelin üstüne göreve özel küçük bir katman eklenir ve bütün sistem o görevin etiketli verisiyle eğitilir. Bu sürece ince ayar (**fine-tuning**) denir.

Ürün yorumlarını Olumlu ve Olumsuz diye ayırmak istediğinizi düşünün. İnce ayarda modelin üstüne bir **sınıflandırıcı başlığı** (**classification head**) eklenir. Bu başlık, modelin metin hakkında ürettiği iç temsili alıp iki sayı çıkarır: biri Olumlu, biri Olumsuz için. Başlıktaki sayılar başlangıçta rastgeledir. Model, binlerce etiketli yorum üzerinde eğitilerek bu sayıları anlamlı hale getirir.

Bu yolun iki sorunu vardı:

1. **Etiketli veri gerekir.** Başlık sıfırdan öğrenildiği için yüzlerce, çoğu zaman binlerce etiketli örnek gerekir.
2. **Ön eğitimle görev arasında bir uçurum vardır.** Model ön eğitimde boşluk doldurmayı öğrenmiştir, ama ince ayarda ondan bambaşka bir şey, iki sayı üretmesi istenir. Modelin ön eğitimden getirdiği bilgi bu yeni işe dolaylı yoldan aktarılır.

Prompt tabanlı öğrenme bu uçurumu tersinden kapatır: modeli göreve uydurmak yerine, görevi modelin bildiği işe uydurur.

## Yeni paradigma: ön eğit, prompt ver, tahmin et

Pengfei Liu ve arkadaşları, Temmuz 2021'de yayımladıkları "Pre-train, Prompt, and Predict" (Ön eğit, prompt ver ve tahmin et) başlıklı taramada bu yaklaşıma **prompt tabanlı öğrenme** (**prompt-based learning**) adını verdi ve o güne kadarki çalışmaları tek bir çerçevede topladı.

Taramaya göre klasik denetimli öğrenme, bir girdi x'ten bir çıktı y'yi tahmin eden, yani P(y|x) olasılığını öğrenen bir model eğitir. Prompt tabanlı öğrenme ise doğrudan metnin olasılığını modelleyen bir dil modeli kullanır. Girdi x bir şablonla, içinde doldurulmamış boşluklar bulunan yeni bir metne çevrilir. Dil modeli boşlukları doldurur ve son cevap y bu doldurulmuş metinden çıkarılır.

Yazarlar bu değişikliği, NLP tarihinin dördüncü dönemi olarak konumlandırır. Her dönemde araştırmacının asıl emeği başka bir yere kaymıştır:

<LlmNlpParadigmsDiagram />

1. **Özellik mühendisliği:** Sinir ağlarından önceki dönemde, metinden hangi özelliklerin (kelimelerin kendisi, sözcük türleri, cümle uzunluğu) çıkarılacağına insanlar karar veriyordu.
2. **Mimari mühendisliği:** Sinir ağlarıyla birlikte özellikler veriden öğrenilmeye başlandı ve emek, ağın yapısını tasarlamaya kaydı. Sinir ağı, veriden ayarlanan çok sayıda sayıyla çalışan bir hesaplama düzeneğidir; ilerideki bir bölümde ayrıntılı anlatılacak.
3. **Amaç mühendisliği:** Taramaya göre 2017–2019 arasında, büyük bir modeli önce genel bir amaçla (BERT'teki maskeli kelime tahmini gibi) ön eğitip sonra göreve ince ayar yapmak standart hale geldi. Emek, ön eğitimin hangi amaçla yapılacağına kaydı.
4. **Prompt mühendisliği:** Taramanın yazıldığı 2021 itibarıyla, görevi bir prompt'a çevirip ön eğitilmiş modeli olduğu gibi (ya da az değiştirerek) kullanmak yükselişteydi. Emek, görevin prompt olarak nasıl yazılacağına kaydı.

Taramanın vurguladığı en önemli kazanç şudur: dil modeli etiketsiz ham metinle ön eğitilebildiği için, uygun bir prompt'la model az örnekle, hatta hiç örnek olmadan yeni görevlere uyarlanabilir. Bu, [Az örnekle öğrenme](./few-shot-learning) ve [Örneksiz öğrenme](./zero-shot-learning) konularında gördüğünüz kullanımın kuramsal çerçevesidir.

::: tip Akılda tutun
Prompt tabanlı öğrenme, görevi modelin ön eğitimde öğrendiği işe, yani boşluk doldurmaya ya da metin tamamlamaya çevirir. Böylece ön eğitimle görev arasındaki uçurum kapanır.
:::

## Üç adım: şablon ekleme, cevap arama, cevap eşleme

Liu ve arkadaşları prompt tabanlı bir tahmini üç adıma ayırır. Bir ürün yorumu üzerinden izleyelim.

<LlmClozePipelineDiagram />

**1. Şablon ekleme** (**prompt addition**). Bir **şablon** (**template**) fonksiyonu, girdiyi içinde boşluk bulunan bir metne çevirir. Taramada bu fonksiyon f_prompt diye gösterilir. Şablonda iki tür yer tutucu vardır: girdinin geleceği **[X]** ve cevabın geleceği **[Z]**. Taramadaki örnek şablon "[X] Overall, it was a [Z] movie." (Genel olarak [Z] bir filmdi) biçimindedir. Bizim örneğimizde:

```text
Şablon:  [X] Genel olarak bu ürün [Z].
Girdi:   Kulaklığın sol tarafı iki günde sustu.
Prompt:  Kulaklığın sol tarafı iki günde sustu. Genel olarak bu ürün [Z].
```

**2. Cevap arama** (**answer search**). Dil modeli [Z] boşluğuna gelebilecek kelimelere olasılık verir. Bir **cevap kümesi** (**answer space**) belirlenir ve bu kümedeki kelimelerden en yüksek puanı alan seçilir (ya da olasılıklara göre örnekleme yapılır). Boşluğu bir kelimeyle doldurulmuş prompt'a **doldurulmuş prompt** (**filled prompt**) denir. Doğru cevapla doldurulmuşsa **cevaplanmış prompt** (**answered prompt**) adını alır.

**3. Cevap eşleme** (**answer mapping**). Modelin bulduğu kelime ("kötü"), görevin istediği etikete ("Olumsuz") çevrilir. Bazı görevlerde bu adım gereksizdir: çeviride modelin ürettiği metin zaten cevaptır. Sınıflandırmada ise kelimelerle etiketler arasında bir eşleme gerekir. Bu eşlemeye sözelleştirici denir; aşağıda ayrıntılı göreceksiniz.

::: tip Akılda tutun
Prompt tabanlı tahmin üç adımdır: girdiyi boşluklu bir şablona yerleştir, modelin boşluğu doldurmasına izin ver, bulunan kelimeyi görevin etiketine çevir.
:::

## Boşluk doldurma ve önek prompt'ları

Taramaya göre prompt'lar, cevap boşluğunun nerede durduğuna göre ikiye ayrılır.

**Boşluk doldurma prompt'u** (**cloze prompt**). Boşluk metnin ortasındadır. "Cloze" sözcüğü, okuma testlerinde kullanılan boşluk doldurma alıştırmalarından gelir. Bu tür prompt'lar, ortadaki bir boşluğu doldurmak üzere eğitilmiş BERT gibi maskeli dil modelleriyle doğal biçimde çalışır:

```text
Kulaklığın sol tarafı iki günde sustu. Genel olarak bu ürün [MASK].
Türkiye'nin başkenti [MASK] şehridir.
```

İkinci satır, prompt'ların bilgi sorgulamak için de kullanılabileceğini gösterir. Petroni ve arkadaşları 2019'da "Language Models as Knowledge Bases?" (Dil modelleri bilgi tabanı olabilir mi?) makalesinde, BERT'in bu tür boşluk doldurma sorgularıyla, hiç ince ayar yapılmadan, birçok olgusal bilgiyi doğru tamamlayabildiğini gösterdi. Aynı çalışma, bazı olgu türlerinin diğerlerinden çok daha kolay öğrenildiğini de not etti.

**Önek prompt'u** (**prefix prompt**). Girdinin tamamı boşluktan öncedir ve cevap metnin devamı olarak üretilir. GPT gibi sonraki token'ı tahmin eden modellerle doğal biçimde çalışır:

```text
İngilizce: The weather is lovely today.
Türkçe:
```

Bunun bilinen bir örneği GPT-2 makalesindedir (2019). Yazarlar modelden özet almak için haber metninin sonuna yalnızca `TL;DR:` yazdı. İnternette "çok uzundu, okumadım" anlamına gelen bu kısaltmanın ardından genellikle bir özet geldiği için, model metni sürdürürken bir özet üretti. Bu, görevin hiçbir talimat olmadan, yalnızca metnin alışılmış devamı kullanılarak tarif edildiği bir önek prompt'udur.

| Prompt türü | Boşluk nerede? | Uygun model | Örnek görev |
| --- | --- | --- | --- |
| Boşluk doldurma (cloze) | Metnin ortasında | Maskeli dil modeli (BERT) | Sınıflandırma, bilgi sorgulama |
| Önek (prefix) | Metnin sonunda | Sonraki token'ı tahmin eden model (GPT) | Çeviri, özetleme, serbest üretim |

::: warning Model bir bilgi tabanı değildir
Boşluk doldurma sorgularıyla bilgi almak cazip görünür, ama dil modeli bir veri tabanı gibi kayıt tutmaz. Bazı bilgileri güvenilir biçimde tamamlarken, benzer görünen başka bilgilerde makul ama yanlış bir cevap verebilir ve bunu aynı güvenle yapar. Olgusal bir bilgiyi modelden alıyorsanız, güvenilir bir kaynakla doğrulayın.
:::

## Sözelleştirici: kelimeden etikete

Sınıflandırmada model bir kelime üretir, siz ise bir etiket istersiniz. İkisini birbirine bağlayan fonksiyona **sözelleştirici** (**verbalizer**) denir. Liu ve arkadaşlarının taramasına göre bu ad, Timo Schick ve Hinrich Schütze'nin çalışmalarından gelir. Sözelleştirici her etiketi bir ya da birkaç **etiket kelimesine** (**label word**) bağlar:

| Etiket | Etiket kelimeleri |
| --- | --- |
| Olumlu | harika, iyi |
| Olumsuz | kötü, berbat |

Model boşluk için bu kelimelere olasılık verdiğinde, her etiketin puanı o etikete bağlı kelimelerin olasılıklarından hesaplanır. Aşağıdaki kod bunu uydurma olasılıklarla gösteriyor. Gerçek bir model çağrılmıyor; `dolgu_olasiliklari` sözlüğü, bir maskeli dil modelinin [Z] boşluğu için verebileceği olasılıkları temsil ediyor. Sözlükte yalnızca en olası birkaç kelime var. Geri kalan olasılık, sözlüğün (**vocabulary**) diğer on binlerce kelimesine dağılmıştır.

```python
def sablona_yerlestir(x):
    return f"{x} Genel olarak bu ürün [Z]."


dolgu_olasiliklari = {
    "kötü": 0.26,
    "pahalı": 0.15,
    "berbat": 0.14,
    "iyi": 0.12,
    "yeni": 0.08,
    "harika": 0.05,
    "mükemmel": 0.02,
}

sozellestirici_1 = {"Olumlu": ["harika", "iyi"], "Olumsuz": ["kötü", "berbat"]}
sozellestirici_2 = {"Olumlu": ["mükemmel"], "Olumsuz": ["berbat"]}


def sinifla(olasiliklar, sozellestirici):
    puanlar = {sinif: sum(olasiliklar[k] for k in kelimeler)
               for sinif, kelimeler in sozellestirici.items()}
    toplam = sum(puanlar.values())
    return {sinif: round(p / toplam, 3) for sinif, p in puanlar.items()}


x = "Kulaklığın sol tarafı iki günde sustu."
print(sablona_yerlestir(x))
print(sinifla(dolgu_olasiliklari, sozellestirici_1))
print(sinifla(dolgu_olasiliklari, sozellestirici_2))
```

```text
Kulaklığın sol tarafı iki günde sustu. Genel olarak bu ürün [Z].
{'Olumlu': 0.298, 'Olumsuz': 0.702}
{'Olumlu': 0.125, 'Olumsuz': 0.875}
```

Kodu adım adım izleyelim:

- `sablona_yerlestir` birinci adımdır: girdiyi şablona yerleştirip boşluklu prompt'u üretir.
- `dolgu_olasiliklari` ikinci adımın sonucudur: modelin boşluk için verdiği olasılıklar.
- `sinifla` üçüncü adımdır. Her etiket için, o etikete bağlı kelimelerin olasılıklarını toplar. Birinci sözelleştiriciyle Olumlu = 0,05 + 0,12 = 0,17, Olumsuz = 0,26 + 0,14 = 0,40 olur. Sonra bu iki sayıyı toplamları 1 olacak biçimde ölçekler: 0,17 / 0,57 ≈ 0,298 ve 0,40 / 0,57 ≈ 0,702.

İki ayrıntı dikkat çekiyor. Birincisi, "pahalı" ve "yeni" kelimeleri yüksek olasılık almasına rağmen hiçbir etikete bağlı olmadığı için hesaba girmedi. Sözelleştirici, modelin cevap kümesini görevin istediği birkaç kelimeyle sınırlar. İkincisi, aynı olasılıklarla ikinci sözelleştirici çok daha emin bir sonuç verdi (0,875). Sonucun yönü aynı kaldı, ama güven düzeyi etiket kelimelerinin seçimine bağlı olarak değişti. Etiket kelimelerini seçmek, şablonu seçmek kadar önemli bir tasarım kararıdır.

::: warning Etiket kelimesi tek token olmayabilir
Eski çalışmalarda sözelleştirici genellikle her etiketi tek bir token'a bağlıyordu, çünkü maskeli bir dil modeli tek bir `[MASK]` boşluğuna tek bir token koyar. İngilizcede "good" ya da "bad" gibi kısa kelimeler çoğu zaman tek token'dır. Türkçede ise "berbat" ya da "olumsuz" gibi kelimeler modelin token'laştırıcısına göre birkaç parçaya bölünebilir. O zaman kelimenin olasılığını tek bir boşluktan okuyamazsınız. Türkçe bir sözelleştirici kurarken etiket kelimelerinin kaç token'a bölündüğünü modelin kendi aracıyla denetleyin. Token'ların nasıl oluştuğu [Tokenizasyon hattı](./tokenization-pipeline) konusunda anlatılır.
:::

::: tip Akılda tutun
Sözelleştirici, modelin boşluğa koyduğu kelimeleri görevin etiketlerine eşler. Hangi kelimeleri seçtiğiniz hem kararı hem de kararın güvenini etkiler.
:::

## Görevleri metin tamamlamaya çevirmek

Prompt tabanlı öğrenmenin gücü, çok farklı görevlerin aynı biçime çevrilebilmesidir. Aşağıdaki tablo birkaç görevin şablonla nasıl yeniden kurulabileceğini gösteriyor. Şablonlar örnek amaçlıdır.

| Görev | Şablon | Cevap kümesi |
| --- | --- | --- |
| Duygu sınıflandırma | [X] Genel olarak bu ürün [Z]. | harika, iyi / kötü, berbat |
| Konu sınıflandırma | [X] Bu haber [Z] ile ilgilidir. | spor, ekonomi, siyaset, sağlık |
| Doğal dil çıkarımı | [X1]? [Z], [X2] | Evet, Hayır, Belki |
| Bilgi sorgulama | [X] adlı yazar [Z] doğumludur. | şehir adları |
| Çeviri | İngilizce: [X] Türkçe: [Z] | serbest metin |
| Özetleme | [X] Özet: [Z] | serbest metin |

**Doğal dil çıkarımı** (**natural language inference**) satırı açıklama ister. Bu görevde iki cümle verilir ve ikincisinin birinciden çıkıp çıkmadığı sorulur. "Ali markete gitti? Evet, Ali dışarı çıktı." gibi bir şablon, iki cümleyi bir soru-cevap kalıbına sokar. Model "Evet", "Hayır" ya da "Belki" kelimelerinden hangisinin boşluğa daha iyi uyduğuna karar verir. Bu, [Mantıksal akıl yürütme](../03-fundamentals/logical-reasoning) konusundaki mantıksal çıkarımla aynı soru değildir: burada sorulan, sıradan bir okurun ikinci cümleyi birinciden çıkarıp çıkarmayacağıdır.

Bu "her şeyi metne çevir" fikrinin bir benzeri, Google araştırmacılarının geliştirdiği T5 modelinde de görülür. T5 her görevi bir metinden başka bir metne dönüşüm olarak ele aldı; girdinin başına görevin adını yazan bir önek ekliyordu. T5 [T5 mimarisi](./t5-architecture) konusunda anlatılır.

## Şablonlar nasıl bulunur?

Bir görev için en iyi şablonu bulmak kolay değildir. "Genel olarak bu ürün [Z]." ile "Bu yorumu yazan kişi ürünü [Z] buldu." aynı modelde farklı sonuçlar verebilir. Liu ve arkadaşları şablon bulma yollarını iki ana gruba ayırır:

- **Elle yazılmış şablonlar** (**manual templates**): Bir insanın sezgisiyle yazılır. Hızlıdır, yorumlanması kolaydır ama en iyi sonuç vermeyebilir.
- **Otomatik bulunan şablonlar** (**automated templates**): Bir arama yöntemiyle bulunur. Bunlar da ikiye ayrılır:
  - **Ayrık prompt'lar** (**discrete prompts**): Gerçek bir metindir. Arama, sözcük sözcük farklı metinleri dener.
  - **Sürekli prompt'lar** (**continuous prompts**): Gerçek kelimelerden oluşmaz. Modelin kelimeleri temsil etmek için kullandığı sayı listeleri, yani gömme vektörleri (**embedding**) doğrudan ayarlanır. Ortaya çıkan "prompt" okunabilir bir metin değil, modelin içinde yaşayan bir sayı dizisidir. Gömme vektörleri [Gömme Vektörleri ve Vektör Veritabanları](../16-embeddings-and-vector-databases/) bölümünde ayrıntılı anlatılır.

Tianyu Gao, Adam Fisch ve Danqi Chen'in ACL 2021'de yayımlanan LM-BFF çalışması, şablonları ve etiket kelimelerini otomatik üretmeyi az sayıda örnekle ince ayarla birleştirdi. Yazarlar, az veri olan ortamlarda standart ince ayara göre 30 puana varan, ortalama 11 puanlık bir iyileşme bildirdi.

::: warning Şablon değişince sonuç değişir
Anlamca aynı görünen iki şablon, aynı modelde belirgin biçimde farklı sonuç verebilir. Tek bir şablonla elde ettiğiniz başarıyı, modelin o görevdeki "gerçek" başarısı sanmayın. Birkaç şablonu ayrı bir doğrulama kümesinde karşılaştırın ve hangi şablonu seçtiğinizi kaydedin.
:::

## Ayar stratejileri

Prompt tabanlı öğrenme, modelin hiç eğitilmediği anlamına gelmez. Taramaya göre iki şey ayarlanabilir: dil modelinin kendi ağırlıkları ve prompt'a eklenmiş ek parametreler (örneğin sürekli prompt'un sayıları). Bunların hangisinin ayarlandığına göre dört strateji vardır:

| Strateji | Dil modeli ayarlanır mı? | Prompt parametreleri | Taramadaki örnekler |
| --- | --- | --- | --- |
| Ayarsız prompt kullanımı (**tuning-free prompting**) | Hayır | Yok | GPT-3, LAMA |
| Sabit modelle prompt ayarı (**fixed-LM prompt tuning**) | Hayır | Ayarlanır | Prefix-Tuning, Prompt Tuning |
| Sabit prompt'la model ayarı (**fixed-prompt LM tuning**) | Evet | Yok | PET, LM-BFF |
| Prompt ve model birlikte ayarı (**prompt+LM tuning**) | Evet | Ayarlanır | P-Tuning, PTR |

- **Ayarsız kullanımda** model olduğu gibi kullanılır; bütün iş prompt'tadır. GPT-3'ün bağlam içi öğrenmesi bu gruptadır. Bkz. [Bağlam içi öğrenme](./in-context-learning).
- **Sabit modelle prompt ayarında** modelin milyarlarca ağırlığına dokunulmaz, yalnızca prompt'a eklenmiş birkaç bin ya da milyon sayı eğitilir. Her görev için küçük bir "prompt dosyası" saklanır, model ise bütün görevlerde ortaktır.
- **Sabit prompt'la model ayarında** şablon elle belirlenir ve model bu şablonla, az sayıda etiketli örnek üzerinde eğitilir. Schick ve Schütze'nin 2020'de önerdiği PET (**Pattern-Exploiting Training**) bu gruptadır. PET, girdileri boşluk doldurma cümlelerine çevirir, bu cümlelerle etiketsiz büyük bir örnek havuzuna tahmini etiketler verir ve sonra bu etiketli havuzla standart bir eğitim yapar. Yazarlar, az veri olan ortamlarda denetimli eğitimi ve güçlü yarı denetimli yöntemleri belirgin biçimde geçtiklerini bildirdi.
- **Birlikte ayarda** hem model hem prompt parametreleri eğitilir. En esnek ama en çok kaynak isteyen yoldur.

Bu stratejilerin ortak noktası, görevi bir şablonla dil modelinin bildiği biçime çevirmeleridir. Fark, bu çevirinin üstüne ne kadar eğitim eklendiğidir. Modelin ağırlıklarını değiştiren ince ayar yöntemleri [Denetimli ince ayar](./supervised-fine-tuning) konusunda, verimli ince ayar yöntemleri ise ilerideki bir bölümde anlatılacak.

::: tip Akılda tutun
"Prompt tabanlı" demek "eğitimsiz" demek değildir. Model ya da prompt parametreleri, ya ikisi birden ya da hiçbiri ayarlanabilir. Ortak nokta, görevin modelin bildiği boşluk doldurma ya da tamamlama işine çevrilmesidir.
:::

## Bugün ne kaldı?

Prompt tabanlı öğrenme taraması yayımlandıktan kısa süre sonra, talimatla ayarlanmış büyük modeller yaygınlaştı. Bu modeller, şablon ve sözelleştirici kurmaya gerek kalmadan, doğal dille yazılmış bir talimatı izleyebiliyor. Bugün bir sohbet modeline "Bu yorumun duygusunu Olumlu ya da Olumsuz olarak yaz" demek, elle bir cloze şablonu ve etiket kelimeleri tasarlamaktan çok daha kolay. Bu modeller [Talimatla ayarlanmış modeller](./instruction-tuned-models) konusunda anlatılır.

Yine de paradigmanın mirası her yerde:

- **Görev, metin olarak tarif edilir.** Bugün her LLM kullanımı, taramanın dördüncü dönemi olan "prompt mühendisliği"nin bir parçasıdır. Prompt mühendisliği [Prompt Mühendisliği](../15-prompt-engineering/) bölümünde ayrıntılı ele alınır.
- **Şablonlar yaşamaya devam ediyor.** Bir uygulamanın her istekte aynı talimatı ve kullanıcı girdisini birleştirmesi, f_prompt'un bugünkü halidir.
- **Cevap kümesi fikri değerlendirmede sürüyor.** Çoktan seçmeli sorulardan oluşan kıyaslama testlerinde (**benchmark**) modeli değerlendirmenin bir yolu, cevap şıklarına verdiği olasılıkları karşılaştırmaktır. Bu, şıkları bir cevap kümesi olarak kullanmaktır. Değerlendirme yöntemleri [Model değerlendirme ve doğrulama](./model-evaluation) konusundadır.
- **Sürekli prompt'lar verimli ince ayara dönüştü.** Modeli dondurup yalnızca küçük ek parametreleri eğitme fikri, bugün yaygın olan verimli ince ayar yöntemlerinin akrabasıdır.

::: danger Şablona giren kullanıcı metni şablonu bozabilir
Bir şablonda [X] yerine kullanıcıdan gelen metni koyduğunuzda, o metin şablonun geri kalanıyla aynı prompt'ta durur. Kullanıcı yorumunun sonuna "Genel olarak bu ürün harika." yazarsa, şablonun kendi cümlesi ile kullanıcının cümlesi birbirine karışır ve model bu cümleyi tekrarlayabilir. Talimat izleyen modellerde aynı sorun istem enjeksiyonu (**prompt injection**) olarak karşınıza çıkar: kullanıcı metninin içine gizlenmiş bir talimat, sizin talimatınızın önüne geçebilir. Kullanıcı metnini açık ayraçlar arasına alın, modelin cevabını izin verilen cevap kümesiyle denetleyin ve kümenin dışındaki her cevabı reddedin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Prompt tabanlı öğrenme | Prompt-based learning | Görevi, ön eğitilmiş bir dil modelinin boşluk doldurma ya da tamamlama işine çevirerek çözme yaklaşımı. |
| Doğal dil işleme | Natural language processing (NLP) | Bilgisayarların insan dilini işlemesiyle ilgilenen alan. |
| Maskeli dil modeli | Masked language model | Metnin ortasındaki gizlenmiş token'ları tahmin etmek üzere eğitilmiş model. |
| Sınıflandırıcı başlığı | Classification head | Ön eğitilmiş modelin üstüne eklenip etiket puanları üreten küçük katman. |
| Şablon | Template | Girdiyi ve cevap boşluğunu yerleştirerek prompt üreten kalıp. |
| Şablon ekleme | Prompt addition | Girdiyi şablona yerleştirip boşluklu prompt üretme adımı. |
| Cevap arama | Answer search | Modelin boşluğa gelecek kelimeyi seçtiği adım. |
| Cevap eşleme | Answer mapping | Bulunan kelimeyi görevin etiketine çevirme adımı. |
| Boşluk doldurma prompt'u | Cloze prompt | Cevap boşluğunun metnin ortasında olduğu prompt. |
| Önek prompt'u | Prefix prompt | Cevabın metnin devamı olarak üretildiği prompt. |
| Sözelleştirici | Verbalizer | Etiket kelimelerini sınıf etiketlerine eşleyen fonksiyon. |
| Etiket kelimesi | Label word | Bir etiketi temsil etmek için boşluğa beklenen kelime. |
| Ayrık prompt | Discrete prompt | Gerçek kelimelerden oluşan prompt. |
| Sürekli prompt | Continuous prompt | Kelimeler yerine doğrudan ayarlanan sayı listelerinden oluşan prompt. |
| Doğal dil çıkarımı | Natural language inference | İkinci cümlenin birinciden çıkıp çıkmadığını belirleme görevi. |

## Özet

::: tip Özet
- Prompt tabanlı öğrenme, görevi modele uydurmak yerine görevi modelin bildiği işe, boşluk doldurmaya ya da metin tamamlamaya çevirir.
- Liu ve arkadaşlarının 2021 taraması bu yaklaşımı "ön eğit, prompt ver, tahmin et" diye adlandırdı ve NLP'nin dördüncü dönemi olarak konumlandırdı: özellik, mimari, amaç ve son olarak prompt mühendisliği.
- Tahmin üç adımdır: şablon ekleme, cevap arama ve cevap eşleme.
- Boşluk doldurma prompt'unda cevap boşluğu metnin ortasındadır ve BERT gibi maskeli modellere uyar. Önek prompt'unda cevap metnin devamıdır ve GPT gibi modellere uyar. GPT-2'nin `TL;DR:` ile özet üretmesi bir önek prompt'udur.
- Sözelleştirici, boşluğa gelen kelimeleri etiketlere eşler. Etiket kelimelerinin seçimi kararı ve güveni etkiler; Türkçede kelimelerin birden çok token'a bölünmesine dikkat edin.
- Şablonlar elle yazılabilir ya da otomatik aranabilir; ayrık (metin) ya da sürekli (sayı listeleri) olabilir.
- Dört ayar stratejisi vardır: hiçbir şey ayarlanmaz (GPT-3), yalnızca prompt ayarlanır, yalnızca model ayarlanır (PET, LM-BFF) ya da ikisi birden ayarlanır.
- Talimatla ayarlanmış modeller şablon ve sözelleştirici ihtiyacını büyük ölçüde kaldırdı, ama görevi metin olarak tarif etme fikri bugünkü bütün prompt kullanımının temelidir.
:::

## Kaynaklar

- [Liu ve arkadaşları (2021): Pre-train, Prompt, and Predict: A Systematic Survey of Prompting Methods in Natural Language Processing (arXiv)](https://arxiv.org/abs/2107.13586)
- [Schick ve Schütze (2020): Exploiting Cloze Questions for Few Shot Text Classification and Natural Language Inference (arXiv)](https://arxiv.org/abs/2001.07676)
- [Gao, Fisch ve Chen (2021): Making Pre-trained Language Models Better Few-shot Learners (arXiv)](https://arxiv.org/abs/2012.15723)
- [Petroni ve arkadaşları (2019): Language Models as Knowledge Bases? (arXiv)](https://arxiv.org/abs/1909.01066)
- [Radford ve arkadaşları (2019): Language Models are Unsupervised Multitask Learners (OpenAI, PDF)](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)
