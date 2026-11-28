---
title: Veri küratörlüğü (Data Curation)
description: Eğitim verisinin neden modeli belirlediği, ham web sayfasından token dizisine uzanan küratörlük hattı, kaynak karışımı ve örnekleme ağırlıkları, GPT-3 karışımı üzerinde Python hesabı, kalite ile miktar dengesi, küçük deney modelleri, veri belgeleme, telif ve kişisel veri sorunları.
---

# Veri küratörlüğü (Data Curation)

Bir büyük dil modeli (**LLM**), yalnızca eğitim verisinde gördüğü metinlerden öğrenir. Verideki bilgi, dil, üslup, hata ve önyargı modele de geçer. Veri küratörlüğü (**data curation**), bu veriyi bilinçli olarak toplamak, seçmek, temizlemek, dengelemek ve belgelemek işidir. Bu sayfada sürecin bütününü göreceksiniz; filtreleme, tekilleştirme ve tokenizasyon gibi adımların her biri ayrı sayfalarda ayrıntılı anlatılır.

::: info Bu konuda
- Eğitim verisi neden modelin kendisi kadar önemlidir?
- Küratörlük hattı: toplamadan tokenizasyona dokuz adım
- Kaynak karışımı: hangi kaynaktan ne kadar örnek alınır?
- GPT-3'ün eğitim karışımı ve Python ile tur hesabı
- Kalite ile miktar arasındaki denge ve küçük deney modelleri
- Veriyi belgelemek: içinde ne olduğunu bilmek
- Telif, lisans ve kişisel veri riskleri
:::

## Veri neden bu kadar önemli?

Bir LLM'in yaptığı tek iş, bir metnin devamında gelecek parçayı tahmin etmektir. Bu parçalara token (Türkçede "belirteç" de denir) adı verilir. Token, bir kelime, bir kelimenin parçası ya da bir noktalama işareti olabilir. "evlerimizden" kelimesi örneğin "evler", "imiz" ve "den" gibi parçalara bölünebilir. Metnin token'lara nasıl bölündüğü [Tokenizasyon hattı](./tokenization-pipeline) konusunda anlatılır.

Model, bu tahmini ön eğitim (**pretraining**) sırasında öğrenir. Ön eğitimde modele milyarlarca belge gösterilir ve model her token'ı bir öncekilere bakarak tahmin etmeye çalışır. Tahmin yanlışsa modelin içindeki sayılar, yani parametreler, biraz düzeltilir. Bu düzeltmenin matematiği ilerideki bir bölümde anlatılacak; burada bilmeniz gereken, modelin ne öğreneceğine verinin karar verdiğidir. Ayrıntılar: [Ön eğitim](./pretraining).

Bunu bir öğrencinin kütüphanesine benzetebilirsiniz. Öğrenci ne kadar çalışkan olursa olsun, kütüphanede yalnızca reklam broşürleri varsa iyi bir şey öğrenemez. Aynı kitabın bin kopyası varsa o kitabı ezberler, ama başka bir şey öğrenmez. Kütüphanede hiç Türkçe kitap yoksa Türkçe yazamaz. Küratörlük, bu kütüphaneyi kurma işidir.

Bu sezgiyi ölçümler de destekler:

- **RefinedWeb (2023):** Falcon modellerini eğiten ekip, iyi filtrelenmiş ve yinelenenleri ayıklanmış web verisinin tek başına yeterli olabileceğini gösterdi. Bu veriyle eğitilen 1,3 ve 7,5 milyar parametreli modeller, el ile seçilmiş kaynakların karışımı olan The Pile ile eğitilen modelleri geçti.
- **FineWeb-Edu (2024):** Hugging Face ekibi, web sayfalarını "eğitsel değerine" göre puanlayıp yalnızca yüksek puanlıları tuttu. 1,71 milyar parametreli deney modellerinde (350 milyar token ile eğitilmiş) MMLU puanı %33'ten %37'ye, ARC puanı %46'dan %57'ye çıktı. Model mimarisi değişmedi; değişen yalnızca veriydi.

Buradaki "1,71 milyar parametre", modelin içinde eğitimle ayarlanan 1,71 milyar sayı olduğu anlamına gelir. Ayrıntılar: [Model parametreleri](./model-parameters). MMLU ve ARC ise birer kıyaslama testidir (**benchmark**): modele çoktan seçmeli bilgi ve akıl yürütme soruları sorup doğru cevap oranını ölçen standart sınavlar. Kıyaslama testleri [Model değerlendirme ve doğrulama](./model-evaluation) konusunda anlatılır.

::: tip Akılda tutun
Model, verisinden daha iyi olamaz. Aynı mimari ve aynı hesaplama bütçesiyle, daha iyi seçilmiş veri daha iyi bir model verir.
:::

## Küratörlük hattı

Ön eğitim verisinin büyük kısmı web'den gelir. Ham web ise karmaşıktır: menüler, çerez uyarıları, reklamlar, aynı haberin yüzlerce kopyası, makine çevirisiyle üretilmiş sayfalar, spam ve zararlı içerik. Küratörlük, bu ham malzemeyi adım adım bir eğitim verisine dönüştüren bir hat (**pipeline**) olarak kurulur:

<LlmDataCurationPipelineDiagram />

1. **Toplama:** Web sayfaları, kod depoları, kitaplar, makaleler ve ansiklopediler gibi kaynaklar bir araya getirilir. Web için genellikle Common Crawl kullanılır. Kaynakların ayrıntısı [Eğitim derlemi](./training-corpus) konusundadır.
2. **Metin çıkarma:** HTML sayfasından asıl metin ayrılır, menü ve reklam gibi çevre öğeleri atılır. Bu adım sanıldığından önemlidir. FineWeb ekibi, Common Crawl'un hazır metin dosyaları yerine ham HTML arşivlerinden trafilatura kütüphanesiyle metin çıkardığında, aynı ayarlarla eğitilen modelin belirgin biçimde daha iyi olduğunu gördü. Hazır metin dosyalarında çok fazla menü ve kalıp metin kalıyordu.
3. **Dil tespiti:** Her belgenin hangi dilde olduğu tahmin edilir ve istenen diller tutulur.
4. **Kalite filtresi:** Çok kısa, anlamsız, sembolle dolu ya da reklam gibi görünen sayfalar kurallarla veya küçük bir sınıflandırıcı modelle atılır. Ayrıntılar: [Veri kümesi filtreleme](./dataset-filtering).
5. **Tekilleştirme:** Aynı ya da çok benzer belgelerden yalnızca biri bırakılır. Ayrıntılar: [Yinelenen verinin ayıklanması](./data-deduplication).
6. **Güvenlik:** E-posta adresi ve telefon numarası gibi kişisel veriler maskelenir, zararlı içerik ayıklanır.
7. **Test ayıklama:** Modeli sınamak için kullanılacak kıyaslama testlerinin soruları eğitim verisinden çıkarılır. Çıkarılmazsa model sınav sorularını önceden görmüş olur. Ayrıntılar: [Veri kirlenmesi](./data-contamination).
8. **Karıştırma:** Kaynaklardan hangi oranda örnek alınacağı belirlenir. Bu sayfanın geri kalanı bu adıma ağırlık veriyor.
9. **Tokenizasyon:** Metin token kimliklerine çevrilir ve eğitimde hızla okunabilecek dosyalara yazılır. Ayrıntılar: [Tokenizasyon hattı](./tokenization-pipeline).

Her adım verinin bir kısmını atar. FineWeb'in raporuna göre temel filtrelerden sonra yaklaşık 36 trilyon token kaldı, yinelenenler ve ek filtrelerden sonra yayımlanan veri 15 trilyon token oldu. Yani ham veriden kalan her adımda azalır, ama kalan her token daha değerlidir.

::: warning Sıra önemlidir
Adımların sırası sonucu değiştirir. Örneğin metin çıkarmadan önce tekilleştirme yaparsanız, aynı haberi taşıyan ama menüleri farklı olan iki sayfa farklı görünür ve ikisi de kalır. Pahalı adımlar (sınıflandırıcı modeller gibi) genellikle ucuz kurallar verinin büyük kısmını attıktan sonra çalıştırılır. Hattı kurarken her adımın girdisinin ne olduğunu açıkça yazın.
:::

::: tip Akılda tutun
Küratörlük tek bir filtre değil, bir hattır: topla, metni çıkar, dili seç, kaliteyi süz, yinelenenleri at, kişisel veriyi ve test sorularını ayıkla, karıştır, token'lara çevir.
:::

## Kaynak karışımı

Temizlenmiş veri tek bir yığın değildir; farklı kaynaklardan gelir. Web sayfaları çok ama karışık kalitededir. Kitaplar uzun ve tutarlı metin verir. Kod, modelin programlama öğrenmesini sağlar. Wikipedia küçük ama bilgi yoğundur. Küratörün sorusu şudur: eğitimde her kaynaktan ne kadar örnek gösterilmeli? Bu oranlara veri karışımı (**data mixture**) denir.

Karışımı ayarlamak için iki araç vardır:

- **Fazla örnekleme** (**upsampling**): Küçük ama değerli bir kaynağı eğitimde birden fazla kez göstermek.
- **Az örnekleme** (**downsampling**): Büyük ama gürültülü bir kaynağın yalnızca bir kısmını kullanmak.

Bir kaynağın eğitim boyunca kaç kez baştan sona görüldüğüne tur (**epoch**) denir. 2 tur, o kaynaktaki her belgenin ortalama iki kez görülmesi demektir.

### Örnek: GPT-3'ün karışımı

OpenAI, 2020'de yayımladığı GPT-3 makalesinde eğitim karışımını bir tabloyla açıkladı. Model toplam 300 milyar token ile eğitildi. Kaynaklar ve ağırlıkları şöyleydi:

| Kaynak | Token sayısı | Eğitimdeki ağırlık | Makaledeki tur sayısı |
| --- | --- | --- | --- |
| Common Crawl (filtrelenmiş) | 410 milyar | %60 | 0,44 |
| WebText2 | 19 milyar | %22 | 2,9 |
| Books1 | 12 milyar | %8 | 1,9 |
| Books2 | 55 milyar | %8 | 0,43 |
| Wikipedia | 3 milyar | %3 | 3,4 |

WebText2, Books1 ve Books2, OpenAI'ın kendi derlediği koleksiyonlardır. Books1 ve Books2'nin içeriği makalede ayrıntılı açıklanmamıştır.

<LlmDataMixtureBarsDiagram />

Şekil, tablodaki asıl kararı gösteriyor. Filtrelenmiş Common Crawl elde bulunan token'ların %82'sini oluşturuyordu, ama eğitimin %60'ını aldı. WebText2 ise token'ların yalnızca %3,8'iydi, ama eğitimin %22'sini aldı. Ekip, kaliteli bulduğu kaynakları paylarından çok daha sık gösterdi.

Tur sayılarını kendiniz hesaplayabilirsiniz. Bir kaynağın eğitimde görülen token sayısı, toplam eğitim token'ı ile ağırlığın çarpımıdır. Bunu kaynağın boyutuna bölünce tur sayısı çıkar:

```python
kaynaklar = {
    "Common Crawl (filtreli)": (410, 0.60),
    "WebText2":               (19, 0.22),
    "Books1":                 (12, 0.08),
    "Books2":                 (55, 0.08),
    "Wikipedia":              (3, 0.03),
}

toplam_egitim = 300

for ad, (boyut, agirlik) in kaynaklar.items():
    gorulen = toplam_egitim * agirlik
    tur = gorulen / boyut
    print(f"{ad:<24} {gorulen:6.1f} milyar token  {tur:4.2f} tur")
```

```text
Common Crawl (filtreli)   180.0 milyar token  0.44 tur
WebText2                   66.0 milyar token  3.47 tur
Books1                     24.0 milyar token  2.00 tur
Books2                     24.0 milyar token  0.44 tur
Wikipedia                   9.0 milyar token  3.00 tur
```

`kaynaklar` sözlüğünde her kaynağın boyutu (milyar token) ve ağırlığı duruyor. Döngü her kaynak için görülen token sayısını (`toplam_egitim * agirlik`) ve tur sayısını hesaplıyor. Common Crawl'dan 180 milyar token görülmüş, bu da 410 milyarın 0,44'ü eder: web verisinin yarısından fazlası modele hiç gösterilmemiştir. WebText2 ise üç kereden fazla tekrar edilmiştir.

Sonuçlar makaledeki tur sayılarına yakın ama tam aynı değil (WebText2 için 3,47'ye karşı 2,9). Bunun nedeni, makaledeki ağırlıkların yuvarlanmış olmasıdır; tablodaki ağırlıkların toplamı %100 değil %101'dir. Yayımlanmış bir tabloyu yeniden hesapladığınızda bu tür küçük farklar normaldir.

### Karışım nasıl uygulanır?

Eğitim sırasında karışım, her yeni örnek için kaynağı ağırlıklarla rastgele seçerek uygulanır. Aşağıdaki kod, dört kaynaklı uydurma bir karışımdan örnek çeker. Sayılar gerçek bir modele ait değildir, yalnızca mekanizmayı göstermek içindir:

```python
import random
from collections import Counter

agirliklar = {"web": 0.60, "kitap": 0.16, "kod": 0.14, "ansiklopedi": 0.10}

rng = random.Random(42)
secimler = rng.choices(list(agirliklar), weights=list(agirliklar.values()), k=20)
print(secimler[:8])

sayim = Counter(rng.choices(list(agirliklar), weights=list(agirliklar.values()), k=10_000))
for kaynak, adet in sayim.most_common():
    print(kaynak, adet, f"%{adet / 100:.1f}")
```

```text
['kitap', 'web', 'web', 'web', 'kitap', 'kitap', 'kod', 'web']
web 5953 %59.5
kitap 1675 %16.8
kod 1387 %13.9
ansiklopedi 985 %9.8
```

`rng.choices`, listedeki kaynaklardan `weights` ile verilen olasılıklarla seçim yapar. `random.Random(42)` ile kurulan üreteç, kod her çalıştığında aynı sonucu verir. İlk sekiz seçimde kitap üç kez çıkmış; kısa bir dizide oranlar dalgalanır. On bin seçimde ise oranlar hedefe çok yaklaşır: web %59,5, kitap %16,8. Gerçek eğitimde milyonlarca örnek çekildiği için karışım, ağırlıklara neredeyse tam uyar.

### Karışım nasıl seçilir?

Ağırlıkları seçmenin tek bir formülü yoktur. DeepMind'ın Gopher modeli için 2021'de hazırladığı MassiveText veri kümesinde örnekleme oranları, aşağı akış başarımını en yükseğe çıkaracak biçimde ayarlandı: web %48, kitaplar %27, C4 %10, haberler %10, GitHub kodu %3, Wikipedia %2. Bu oranlar, küçük modellerle yapılan denemelerle bulunur.

Bu denemelere ablasyon deneyi (**ablation**) denir: her şeyi sabit tutup yalnızca bir şeyi (bir filtreyi ya da bir ağırlığı) değiştirir, küçük bir model eğitir ve sonuçları karşılaştırırsınız. FineWeb ekibi de kararlarını, 1,71 milyar parametreli küçük modelleri aynı koşullarda eğitip karşılaştırarak sınadı. Büyük bir modeli her seçenek için eğitmek çok pahalı olduğundan, küçük modellerde görülen farkların büyük modelde de korunacağı varsayılır.

::: warning Fazla tekrar ezberlemeye yol açar
Küçük bir kaynağı çok fazla tur göstermek, modelin o metinleri kelimesi kelimesine ezberlemesine yol açabilir. Ezberlenen metin, modelin çıktısında aynen tekrar edebilir. Kişisel veri ya da telifli metin içeren bir kaynakta bu ciddi bir sorundur. Değerli bir kaynağı ne kadar tekrar edeceğinize karar verirken, o kaynağın yinelenen kopyalarını önceden ayıkladığınızdan emin olun.
:::

::: tip Akılda tutun
Karışım, "hangi kaynaktan ne kadar?" sorusunun cevabıdır. Değerli ama küçük kaynaklar fazla örneklenir, büyük ama gürültülü kaynaklar az örneklenir. Doğru oran, küçük modellerle yapılan deneylerle bulunur.
:::

## Ne kadar veri?

Veri miktarı da bir küratörlük kararıdır. Meta, Nisan 2024'te yayımladığı Llama 3 modelleri için 15 trilyondan fazla token kullandığını açıkladı. Bu, Llama 2'nin verisinin yaklaşık yedi katıdır ve dört kat daha fazla kod içerir. Bu sayının ne kadar büyük olduğunu kabaca görmek için: OpenAI'ın kuralına göre İngilizcede 100 token yaklaşık 75 kelime eder. 15 trilyon token yaklaşık 11 trilyon kelimedir. 300 sayfalık, sayfası 500 kelimelik bir kitap 150.000 kelime tuttuğuna göre, bu 75 milyon kitaba yakın bir metindir.

Modelin boyutuna göre ne kadar veri gerektiği ölçekleme yasalarının konusudur: [Eğitim token'ları](./training-tokens) ve [Ölçekleme yasaları](./scaling-laws).

Meta aynı açıklamada verinin dil dağılımını da verdi: eğitim verisinin yalnızca %5'ten biraz fazlası İngilizce dışıydı ve 30'dan fazla dile dağılıyordu. Meta, bu dillerde başarımın İngilizce kadar yüksek olmasının beklenmemesi gerektiğini de belirtti.

::: warning Türkçe, karışımda küçük bir paydır
Web'de en çok İngilizce metin bulunur ve büyük veri kümelerinin çoğu bu yüzden İngilizce ağırlıklıdır. FineWeb, Dolma ve RefinedWeb'in ilk sürümleri yalnızca İngilizce metin içerir. Bir modelin Türkçe başarısı, Türkçe verinin miktarına ve kalitesine bağlıdır. "Çok dilli" etiketi taşıyan bir modelin Türkçeyi iyi bildiğini varsaymayın; kendi Türkçe sorularınızla sınayın. Ayrıntılar: [Çok dilli modeller](./multilingual-models).
:::

## Kalite ile miktar arasındaki denge

Kaliteyi artırmanın en kolay yolu daha çok atmaktır. Ama çok atarsanız veri azalır ve model aynı metinleri tekrar tekrar görmek zorunda kalır. Küratörlük bu iki ucu dengeler.

FineWeb raporundaki bir deney bunun güzel bir örneğidir. Ekip, 96 Common Crawl kopyasının (her biri web'in belli bir dönemdeki taramasıdır) hepsini birlikte tekilleştirdiğinde geriye yaklaşık 4 trilyon token kaldı ve bu veriyle eğitilen model kötü sonuç verdi. Sebebi araştırıldığında, eski taramalardan geriye kalan verinin, atılan veriden daha düşük kaliteli olduğu görüldü. Her taramayı kendi içinde tekilleştirmek ise yaklaşık 20 trilyon token bıraktı ve RefinedWeb ile aynı başarımı verdi. "Daha çok temizlik her zaman daha iyidir" sezgisi bu deneyde yanlış çıktı.

::: tip Akılda tutun
Her filtre, bir miktar iyi veriyi de atar. Bir küratörlük kararının doğru olup olmadığını sezgi değil, aynı koşullarda eğitilmiş küçük modellerin karşılaştırması söyler.
:::

## Veriyi belgelemek

Trilyonlarca token'lık bir veri kümesinin içinde ne olduğunu kimse tek tek okuyamaz. Bu yüzden belgeleme, küratörlüğün bir parçasıdır: veri nereden geldi, hangi filtrelerden geçti, hangi dilleri içeriyor, hangi lisansla dağıtılıyor?

Belgelemenin neden gerektiğini 2021'deki bir çalışma iyi gösterir. Jesse Dodge ve arkadaşları, Google'ın T5 modeli için hazırladığı C4 veri kümesini incelediler ve beklenmedik şeyler buldular: patent metinleri ve ABD ordusuna ait web sitelerinden önemli miktarda metin, makine çevirisi gibi makinelerin ürettiği metinler, hatta başka kıyaslama testlerinden alınmış değerlendirme örnekleri. Bu içeriklerin hiçbiri veri kümesini hazırlayanların bilinçli bir seçimi değildi; filtrelerden sessizce geçmişti.

Belgeleme bugün yasal bir yükümlülüğe de dönüşüyor. Avrupa Birliği'nin Yapay Zeka Yasası (**AI Act**) 53. maddesi, genel amaçlı yapay zeka modeli sağlayıcılarından eğitimde kullanılan içeriğin "yeterince ayrıntılı bir özetini" kamuya açıklamalarını ister. Bu yükümlülük 2 Ağustos 2025'ten beri uygulanmaktadır ve açık kaynaklı modeller için de geçerlidir. Yönetişim konusunun genel çerçevesi: [Yapay zeka yönetişimi](../03-fundamentals/governance).

::: tip Akılda tutun
Bir veri kümesinin içinde ne olduğunu bilmiyorsanız, modelinizin ne öğrendiğini de bilemezsiniz. Her adımda neyin atıldığını ve neyin kaldığını kaydedin.
:::

## Hukuki ve etik riskler

Küratörlük yalnızca teknik bir iş değildir. Toplanan her metnin bir sahibi, bazen de içinde adı geçen kişiler vardır.

::: danger Telif hakkı ve lisans riski
Web'de herkese açık olan bir metin, herkesin her amaçla kullanabileceği bir metin değildir. The Pile veri kümesinin Books3 bölümü, korsan bir siteden derlenmiş telifli kitaplar içeriyordu. Danimarkalı korsanlıkla mücadele grubu Rights Alliance, Temmuz 2023'te bu bölümü telif bildirimleriyle yayından kaldırttı ve veri kümesi yazarların açtığı davalara konu oldu. Bir veri kümesi kullanmadan önce kaynaklarının lisansını kontrol edin. Telif sahiplerinin "eğitimde kullanılmasın" talebini (örneğin AB'de metin ve veri madenciliği için yapılan hak saklı tutma bildirimlerini) dikkate alın. Haziran 2025'te EleutherAI'ın yayımladığı Common Pile v0.1 gibi yalnızca eğitime izin veren lisanslı içerikten oluşan veri kümeleri bu riski azaltmak için hazırlanır.
:::

::: danger Kişisel veri modelde kalabilir
Web sayfalarında e-posta adresleri, telefon numaraları, adresler ve sağlık bilgileri bulunabilir. Bu bilgiler eğitim verisine girerse model onları ezberleyip başka bir kullanıcıya aynen yazabilir. Bir model eğitildikten sonra belirli bir bilgiyi ondan güvenilir biçimde silmek çok zordur. Kişisel veriyi küratörlük sırasında, eğitimden önce maskeleyin ya da çıkarın. AB'de GDPR, Türkiye'de KVKK gibi kişisel veri yasaları, bu verinin hangi amaçla işlenebileceğini sınırlar. Teknik ayrıntılar [Veri kümesi filtreleme](./dataset-filtering) konusundadır; etik çerçeve için [Yapay zeka etiği](../03-fundamentals/ethics).
:::

::: warning Veri kümesinin lisansı, içeriğin lisansı değildir
FineWeb, ODC-By adlı açık bir veri lisansıyla dağıtılır. Ama bu lisans, derlemeyi hazırlayanların kendi katkısını kapsar. Veri kümesinin belgesi, kullanımın ayrıca Common Crawl'un kullanım koşullarına da bağlı olduğunu belirtir. İçerideki her sayfanın telif durumu ise o sayfanın sahibine bağlıdır. "Veri kümesi açık lisanslı, öyleyse içindeki her şeyi kullanabilirim" sonucunu çıkarmayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Veri küratörlüğü | data curation | Eğitim verisini toplama, seçme, temizleme, dengeleme ve belgeleme işi. |
| Token (belirteç) | token | Modelin okuduğu ve ürettiği en küçük metin parçası. |
| Ön eğitim | pretraining | Modelin büyük bir metin yığınında sonraki token'ı tahmin etmeyi öğrendiği ilk eğitim aşaması. |
| Hat | pipeline | Verinin sırayla geçtiği işlem adımları. |
| Veri karışımı | data mixture | Eğitimde her kaynaktan hangi oranda örnek alınacağı. |
| Fazla örnekleme | upsampling | Küçük bir kaynağı eğitimde birden fazla kez göstermek. |
| Az örnekleme | downsampling | Büyük bir kaynağın yalnızca bir kısmını kullanmak. |
| Tur | epoch | Bir veri kaynağının eğitimde baştan sona bir kez görülmesi. |
| Ablasyon deneyi | ablation | Tek bir şeyi değiştirip küçük bir modelle etkisini ölçen deney. |
| Kıyaslama testi | benchmark | Modelleri karşılaştırmak için kullanılan standart soru seti. |
| Veri belgesi | datasheet / data card | Bir veri kümesinin kaynağını, işlenişini ve lisansını anlatan belge. |

## Özet

::: tip Özet
- Bir LLM yalnızca eğitim verisinden öğrenir. Aynı mimari ve bütçeyle, daha iyi seçilmiş veri daha iyi model verir: FineWeb-Edu deneylerinde MMLU %33'ten %37'ye çıktı.
- Küratörlük bir hattır: toplama, metin çıkarma, dil tespiti, kalite filtresi, tekilleştirme, güvenlik, test ayıklama, karıştırma ve tokenizasyon.
- Veri karışımı, her kaynaktan ne kadar örnek alınacağını belirler. GPT-3'te filtrelenmiş Common Crawl token'ların %82'siydi ama eğitimin %60'ını aldı; WebText2 yaklaşık üç tur tekrarlandı.
- Ağırlıklar ve filtreler, küçük modellerle yapılan ablasyon deneyleriyle seçilir. FineWeb'de bütün taramaları birlikte tekilleştirmek beklenenin tersine daha kötü sonuç verdi.
- Veri kümesini belgelemek gerekir; AB Yapay Zeka Yasası 2 Ağustos 2025'ten beri eğitim içeriğinin özetini istiyor.
- Telif, lisans ve kişisel veri riskleri küratörlük sırasında, eğitimden önce ele alınmalıdır.
:::

## Kaynaklar

- [Brown ve diğerleri (2020): Language Models are Few-Shot Learners (GPT-3)](https://arxiv.org/abs/2005.14165)
- [Penedo ve diğerleri (2024): The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale](https://arxiv.org/abs/2406.17557)
- [Rae ve diğerleri (2021): Scaling Language Models: Methods, Analysis & Insights from Training Gopher](https://arxiv.org/abs/2112.11446)
- [Dodge ve diğerleri (2021): Documenting Large Webtext Corpora: A Case Study on the Colossal Clean Crawled Corpus](https://arxiv.org/abs/2104.08758)
- [Meta AI (2024): Introducing Meta Llama 3](https://ai.meta.com/blog/meta-llama-3/)
- [EU AI Act, Madde 53: Genel amaçlı yapay zeka modeli sağlayıcılarının yükümlülükleri](https://artificialintelligenceact.eu/article/53/)
