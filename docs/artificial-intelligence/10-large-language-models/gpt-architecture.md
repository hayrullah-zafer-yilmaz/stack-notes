---
title: GPT mimarisi (GPT Architecture)
description: GPT ailesinin ortak kökü Transformer, yalnızca kod çözücüden oluşan yapı, nedensel dikkat maskesi, bir GPT bloğunun içi, GPT-1, GPT-2 ve GPT-3'ün doğrulanmış boyutları, Python ile parametre sayısı hesabı, GPT-4 ve sonrasında OpenAI'ın neyi açıklayıp neyi açıklamadığı ve sık yapılan hatalar.
---

# GPT mimarisi (GPT Architecture)

GPT, "Generative Pre-trained Transformer" sözlerinin kısaltmasıdır: üretken, önceden eğitilmiş Transformer. OpenAI 2018'de bu adla küçük bir model yayımladı ve sonraki iki yılda aynı tasarımı yaklaşık 1.500 kat büyüttü. Bu sayfada GPT'nin içinin nasıl kurulduğunu, GPT-1, GPT-2 ve GPT-3 arasında neyin değişip neyin aynı kaldığını ve sonraki modeller hakkında gerçekten neyin bilindiğini göreceksiniz.

::: info Bu konuda
- Token, gömme vektörü, katman ve dikkat kavramlarına kısa bir giriş
- Ortak kök: 2017'deki Transformer ve ondan çıkan üç dal
- GPT'nin tek işi: bir sonraki token'ı tahmin etmek ve nedensel dikkat maskesi
- Bir GPT bloğunun içi ve metin üretme döngüsü
- GPT-1 (2018), GPT-2 (2019) ve GPT-3 (2020): boyutlar, veriler ve her birinin getirdiği fikir
- Python ile bir GPT modelinin parametre sayısını hesaplamak
- GPT-3'ten sonra: InstructGPT, ChatGPT, GPT-4, GPT-5, gpt-oss ve neyin açıklanmadığı
- Sık yapılan hatalar
:::

## Önce birkaç kavram

Bu sayfa, sinir ağlarını henüz görmemiş bir okur için yazıldı. GPT'yi anlatırken dört kavrama ihtiyacımız olacak. Her birinin ayrıntısı ilerideki bir bölümde gelecek; burada yalnızca işimize yetecek kadarını tanıyalım.

**Token.** Bir dil modeli metni harf harf ya da kelime kelime değil, token (Türkçede "belirteç" de denir) adı verilen parçalar halinde okur. Bir token bazen bütün bir kelime ("kedi"), bazen bir kelimenin parçası ("okul" + "a"), bazen de bir noktalama işaretidir. Modelin tanıdığı bütün token'ların listesine sözlük (**vocabulary**) denir. Metnin token'lara nasıl bölündüğü [Tokenizasyon hattı](./tokenization-pipeline) konusunda anlatılır.

**Gömme vektörü.** Bilgisayar "kedi" sözcüğüyle doğrudan hesap yapamaz. Bu yüzden her token, yüzlerce ya da binlerce sayıdan oluşan bir listeye çevrilir. Bu listeye gömme vektörü (**embedding**) denir. Bunu bir kelimenin "koordinatları" gibi düşünebilirsiniz: anlamca yakın kelimelerin koordinatları da birbirine yakın olur. Listenin uzunluğuna modelin gizli boyutu denir; ayrıntısı [Gizli boyut](./hidden-dimensions) konusunda.

**Katman ve parametre.** Bir sinir ağı, sayıları alıp onları başka sayılara dönüştüren ardışık adımlardan oluşur. Her adıma katman denir. Katmanlar bu dönüşümü, eğitim sırasında ayarlanan çok sayıda sayı yardımıyla yapar. Bu ayarlanabilir sayılara parametre ya da ağırlık denir. "175 milyar parametreli model" demek, eğitimin 175 milyar ayar düğmesini çevirdiği bir model demektir. Ayrıntısı [Model parametreleri](./model-parameters) konusunda.

**Dikkat.** Bir cümlede "o" zamirinin kimi gösterdiğini anlamak için geri dönüp önceki kelimelere bakarsınız. Dikkat (**attention**) mekanizması modele aynı şeyi yaptırır: her token, cümledeki diğer token'lara bakar ve hangisinin kendisi için önemli olduğuna göre bilgi toplar. Bunu bir toplantıda herkesin birbirini dinlemesine, ama bazı konuşmacılara daha çok kulak vermesine benzetebilirsiniz. Dikkatin nasıl hesaplandığı [Dikkat başlıkları](./attention-heads) konusunda anlatılır.

::: tip Akılda tutun
GPT metni token'lara böler, her token'ı bir sayı vektörüne çevirir, bu vektörleri katmanlardan geçirir. Katmanların içinde token'lar dikkat mekanizmasıyla birbirine bakar.
:::

## Ortak kök: Transformer

2017'de Google'daki bir araştırma grubu, "Attention Is All You Need" (Vaswani ve arkadaşları) adlı makalede Transformer adını verdikleri bir mimari yayımladı. Makalenin amacı makine çevirisiydi: İngilizce bir cümleyi Almancaya ya da Fransızcaya çevirmek. Transformer, WMT 2014 İngilizce-Almanca çeviri testinde 28,4 BLEU puanı alarak o güne kadarki en iyi sonuçları geçti. BLEU, makine çevirisini insan çevirisiyle karşılaştıran bir puandır; burada yalnızca "o yılın en iyisi" anlamında önemlidir.

Transformer'ın iki yarısı vardı:

- **Kodlayıcı** (**encoder**): Kaynak cümleyi (örneğin İngilizce) baştan sona okur. Her kelime, cümlenin bütün kelimelerine bakabilir.
- **Kod çözücü** (**decoder**): Hedef cümleyi (örneğin Almanca) kelime kelime yazar. Her adımda yalnızca o ana kadar yazdıklarına ve kodlayıcının çıktısına bakar.

Makaledeki temel modelde iki yarının her birinde 6 katman vardı ve modelin toplam parametre sayısı yaklaşık 65 milyondu. Model, 8 GPU'lu tek bir makinede yaklaşık 12 saatte eğitildi.

Sonraki yıllarda araştırmacılar bu iki yarıyı ayırarak kullanmaya başladı. Böylece üç dal ortaya çıktı:

<LlmTransformerBranchesDiagram />

GPT, sağdaki daldır: Transformer'ın yalnızca kod çözücü yarısını alır. Kodlayıcı olmadığı için, kod çözücünün kodlayıcıya bakan parçası (çapraz dikkat) da atılır. Geriye aynı bloğun üst üste dizildiği sade bir yığın kalır. Diğer iki dal [BERT mimarisi](./bert-architecture) ve [T5 mimarisi](./t5-architecture) konularında, genel karşılaştırma ise [Kodlayıcı-kod çözücü modeller](./encoder-decoder-models) ve [Yalnızca kod çözücü modeller](./decoder-only-models) konularında anlatılır.

::: tip Akılda tutun
GPT, 2017 Transformer'ının kod çözücü yarısıdır. Kodlayıcı ve ona bakan çapraz dikkat atılmış, geriye tek tip blokların yığını kalmıştır.
:::

## GPT'nin tek işi: bir sonraki token

Bir GPT modeli eğitilirken tek bir soruyla karşılaşır: "Buraya kadar okuduğun metne göre, sıradaki token ne?" Model "Ali okula erken" metnini görür ve "gitti" token'ını tahmin etmeye çalışır. Tahmini yanlışsa parametreleri biraz düzeltilir. Bu işlem milyarlarca metin parçası üzerinde tekrarlanır. Bu eğitim hedefinin ayrıntısı [Sonraki token tahmini](./next-token-prediction) konusunda.

Bu hedefin işe yaraması için bir kurala uyulması gerekir: model tahmin yaparken cevaba bakamamalıdır. Eğitim sırasında bütün cümle modelin önünde durur. "Ali" konumundaki token, sağındaki "okula" token'ını görebilseydi, "sıradaki token ne?" sorusunun cevabını kopyalardı ve hiçbir şey öğrenmezdi.

Bu yüzden GPT'nin dikkat katmanlarında bir **nedensel maske** (**causal mask**) bulunur. Maske, her token'ın yalnızca kendisine ve solundaki token'lara bakmasına izin verir. Sağdaki, yani "gelecekteki" token'lar görünmez yapılır. Transformer makalesi bunu, kod çözücüdeki konumların "sonraki konumlara bakmasını engellemek" diye tarif eder.

<LlmAttentionMaskGridsDiagram />

Şekildeki ızgarayı satır satır okuyun. Sağdaki ızgarada "erken" satırı yalnızca "Ali", "okula" ve "erken" sütunlarında doludur: "erken" token'ı "gitti" ve "." token'larını göremez. Soldaki ızgara BERT'e aittir. Orada maske yoktur; her token cümlenin tamamını görür. Bu fark, iki ailenin neden farklı işlerde iyi olduğunu açıklar.

Nedensel maskenin hoş bir yan etkisi vardır. Tek bir cümle, aynı anda birçok eğitim örneği verir. "Ali okula erken gitti ." cümlesi için model aynı anda dört tahmin yapar: "Ali" konumunda "okula"yı, "Ali okula" konumunda "erken"i ve böyle devam eder. Maske sayesinde hiçbir konum kendi cevabını göremez, bu yüzden bütün konumlar aynı geçişte eğitilebilir.

::: tip Akılda tutun
GPT'de her token yalnızca kendisine ve soluna bakar. Bu nedensel maske, modelin cevabı kopyalamadan bir sonraki token'ı tahmin etmeyi öğrenmesini sağlar.
:::

## Bir GPT bloğunun içi

GPT'nin bütün modelleri aynı iskeleti paylaşır. Aşağıdaki şekil bu iskeleti yukarıdan aşağıya gösteriyor:

<LlmGptDecoderStackDiagram />

Şekli adım adım izleyelim:

1. **Girdi metni token'lara bölünür.** "Ali okula erken" metni, sözlükteki token'ların numaralarına çevrilir.
2. **Token ve konum gömmesi.** Her token numarası bir gömme vektörüne çevrilir. Dikkat mekanizması kendi başına sırayı bilmez: "Ali okula gitti" ile "okula Ali gitti" ona aynı kelime torbası gibi görünür. Bu yüzden her konuma da bir vektör eklenir: birinci konumun vektörü, ikinci konumun vektörü ve böyle devam eder. GPT-1, GPT-2 ve GPT-3 bu konum vektörlerini eğitim sırasında öğrenir.
3. **N blok.** Vektörler aynı yapıdaki N bloktan sırayla geçer. Her blokta iki alt katman vardır:
   - **Maskeli öz-dikkat** (**masked self-attention**): Her token, solundaki token'lara bakar ve onlardan bilgi toplar. "Öz" dikkat denmesinin nedeni, token'ların aynı dizinin diğer token'larına bakmasıdır.
   - **İleri beslemeli ağ** (**feed-forward network**): Her token'ın vektörü, diğer token'lardan bağımsız olarak, iki katmanlı küçük bir ağdan geçer. Dikkat "bilgi topla" adımıysa, bu adım "topladığını işle" adımıdır.
   - Her alt katmanın etrafında bir **artık bağlantı** (**residual connection**) ve bir **katman normalleştirme** (**layer normalization**) adımı vardır. Artık bağlantı, alt katmanın girdisini çıktısına ekler; böylece bilgi, yüzlerce katmandan geçerken kaybolmaz. Normalleştirme, sayıların aşırı büyüyüp küçülmesini önler.
4. **Çıktı katmanı ve softmax.** Son bloğun çıktısı, sözlükteki her token için bir puana çevrilir. Bu puanlara logit denir. Softmax adı verilen işlem, puanları toplamı 1 olan olasılıklara dönüştürür. Ayrıntıları [Logit değerleri](./logits) ve [Softmax olasılıkları](./softmax) konularında.
5. **Sonraki token.** Olasılıklardan bir token seçilir. Seçimin nasıl yapıldığı [Örnekleme](./sampling) konusunun işidir.

Şekildeki kesikli ok, GPT'nin metni nasıl uzattığını gösterir. Seçilen token metnin sonuna eklenir, uzayan metin yeniden modele verilir ve bir sonraki token seçilir. Bu döngü, model bir bitiş token'ı üretene ya da bir sınıra ulaşana kadar sürer. Eğitilmiş bir modeli bu şekilde çalıştırmaya çıkarım (**inference**) denir. Bu sözcük, [Mantıksal akıl yürütme](../03-fundamentals/logical-reasoning) konusundaki mantıksal çıkarımla aynı şey değildir; burada yalnızca "modeli kullanmak" anlamına gelir. Döngünün ayrıntısı [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda.

::: tip Akılda tutun
Bir GPT modeli üç parçadan oluşur: girişte gömme, ortada N tane aynı blok (maskeli öz-dikkat ve ileri beslemeli ağ), çıkışta sözlük üzerinde olasılık. GPT-1'den GPT-3'e değişen şey, esas olarak N ve vektörlerin uzunluğudur.
:::

## GPT-1 (2018): önce oku, sonra işe uyarla

OpenAI, Haziran 2018'de "Improving Language Understanding by Generative Pre-Training" (Radford ve arkadaşları) adlı çalışmayı yayımladı. Bugün GPT-1 diye anılan model şu boyutlardaydı:

| Özellik | GPT-1 |
| --- | --- |
| Katman (blok) sayısı | 12 |
| Gizli boyut | 768 |
| Dikkat başlığı | 12 |
| Bağlam uzunluğu | 512 token |
| Parametre | yaklaşık 117 milyon |
| Eğitim verisi | 7.000'den fazla yayımlanmamış kitap (BooksCorpus) |

Bağlam uzunluğu, modelin bir seferde görebildiği en fazla token sayısıdır. 512 token, kabaca bir sayfalık düz metin eder. Konunun ayrıntısı [Bağlam uzunluğu](./context-length) konusunda.

GPT-1'in asıl katkısı boyutu değil, kullandığı iki aşamalı tariftir:

1. **Üretken ön eğitim** (**generative pre-training**): Model, etiketsiz kitap metni üzerinde yalnızca bir sonraki token'ı tahmin etmeyi öğrenir. Kimsenin metni işaretlemesi gerekmez; cevap, metnin kendisindeki bir sonraki kelimedir. Makaleye göre kitapların seçilme nedeni, uzun ve kesintisiz metin parçaları içermeleriydi: model böylece birbirinden uzak cümleler arasındaki bağlantıları da öğrenebiliyordu.
2. **Denetimli ince ayar** (**supervised fine-tuning**): Ön eğitilmiş model, her görev için o göreve ait etiketli örneklerle kısa bir süre daha eğitilir. Örneğin iki cümlenin birbiriyle çelişip çelişmediğini söyleyen bir görev için, binlerce etiketli cümle çiftiyle.

Bu tarifle GPT-1, test edilen birçok anlama görevinde o günün en iyi sonuçlarını geçti. Fikir şuydu: bir model önce çok miktarda düz metin okuyup dilin genel yapısını öğrenirse, sonra her göreve az veriyle uyarlanabilir. Bugün bu fikre [Önceden eğitilmiş modeller](./pretrained-models) ve [Ön eğitim](./pretraining) konularında yeniden döneceğiz.

::: tip Akılda tutun
GPT-1'in bıraktığı miras tariftir: önce büyük miktarda etiketsiz metinle bir sonraki token'ı tahmin et, sonra her göreve az sayıda etiketli örnekle ince ayar yap.
:::

## GPT-2 (2019): büyüt ve örnek verme

OpenAI, 14 Şubat 2019'da GPT-2'yi duyurdu. Duyuruya göre GPT-2, GPT'nin "doğrudan büyütülmüş" haliydi: 10 kattan fazla parametre ve 10 kattan fazla veri. Model hala yalnızca tek bir şey öğreniyordu: bir metindeki bütün önceki kelimelere bakarak sıradaki kelimeyi tahmin etmek.

| Özellik | GPT-1 | GPT-2 (en büyük sürüm) |
| --- | --- | --- |
| Katman sayısı | 12 | 48 |
| Gizli boyut | 768 | 1.600 |
| Bağlam uzunluğu | 512 token | 1.024 token |
| Sözlük boyutu | 40.478 | 50.257 |
| Parametre | yaklaşık 117 milyon | yaklaşık 1,5 milyar |
| Eğitim verisi | 7.000'den fazla kitap | yaklaşık 40 GB web metni (WebText) |

WebText, yaklaşık 8 milyon web sayfasından oluşan bir veri kümesiydi. OpenAI sayfaları seçmek için basit bir kalite süzgeci kullandı: Reddit'te en az 3 "karma" (beğeni puanı) almış gönderilerin bağlantı verdiği sayfalar. Makale bunu, başka kullanıcıların bağlantıyı ilginç, öğretici ya da en azından eğlenceli bulduğunun kaba bir göstergesi olarak tarif eder. GPT-2 makalesi dört boy eğitti; en küçüğü 117 milyon parametreyle GPT-1'e denkti, en büyüğü 1,5 milyar parametreliydi.

GPT-2'nin getirdiği yeni fikir, ince ayar yapmadan görev çözmekti. Yeterince büyük ve çeşitli metinle eğitilmiş bir model, görevi bir metin devamı olarak gördüğünde çözmeye başlıyordu. Örneğin bir haberin sonuna "TL;DR:" (İngilizcede "çok uzun, okumadım" anlamında, özetin başına konan kısaltma) yazıldığında, model bir özet üretmeye çalışıyordu. Bu özetler henüz iyi değildi: makaledeki ölçümlere göre haberden rastgele üç cümle seçmekten ancak biraz daha iyiydiler. Ama modele özetlemeyi hiç kimse öğretmemişti; önemli olan bu davranışın kendiliğinden ortaya çıkmasıydı. Hiçbir özet örneği gösterilmeden bir görevi denemeye [Örneksiz öğrenme](./zero-shot-learning) denir.

Mimaride büyük bir değişiklik yoktu. Makaleye göre normalleştirme adımları her alt katmanın girdisine taşındı ve son bloğun ardına bir normalleştirme daha eklendi; sözlük 50.257 token'a, bağlam 512'den 1.024 token'a çıkarıldı. GPT-3 makalesi bu normalleştirme düzenini "ön normalleştirme" (**pre-normalization**) diye anar. Bu tür düzenlemeler, çok derin modellerin eğitimini kararlı tutmak için yapılır; konu [Eğitim kararlılığı](./training-stability) sayfasında anlatılır.

::: danger Kötüye kullanım endişesi ve aşamalı yayın
OpenAI, GPT-2'nin en büyük sürümünü ilk duyuruda yayımlamadı. Gerekçe, modelin ikna edici sahte haber ve spam üretmek için kötüye kullanılabileceği endişesiydi. Önce küçük sürümler açıldı, en büyük 1,5 milyar parametreli sürüm Kasım 2019'da yayımlandı. Bu karar, bir dil modelinin ağırlıklarını herkese açmanın faydası ile riskinin nasıl tartılacağı konusundaki tartışmanın ilk örneklerinden biri oldu. Açık ve kapalı ağırlıklı modeller arasındaki farklar [Açık ağırlıklı modeller](./open-weight-models) ve [Kapalı ağırlıklı modeller](./closed-weight-models) konularında anlatılır.
:::

::: tip Akılda tutun
GPT-2 mimariyi neredeyse hiç değiştirmedi; modeli ve veriyi büyüttü. Ortaya çıkan sonuç, ince ayar yapılmadan da bazı görevlerin çözülebildiğiydi.
:::

## GPT-3 (2020): 175 milyar parametre ve az örnekle öğrenme

Mayıs 2020'de yayımlanan "Language Models are Few-Shot Learners" (Brown ve arkadaşları) makalesi GPT-3'ü tanıttı. Makale tek bir model değil, aynı tasarımla kurulmuş sekiz model eğitti. En küçüğü 125 milyon, en büyüğü 175 milyar parametreliydi. "GPT-3" adı genellikle bu en büyük modeli anlatır.

| Model | Parametre | Katman | Gizli boyut | Dikkat başlığı |
| --- | --- | --- | --- | --- |
| GPT-3 Small | 125 milyon | 12 | 768 | 12 |
| GPT-3 Medium | 350 milyon | 24 | 1.024 | 16 |
| GPT-3 XL | 1,3 milyar | 24 | 2.048 | 24 |
| GPT-3 6.7B | 6,7 milyar | 32 | 4.096 | 32 |
| GPT-3 13B | 13 milyar | 40 | 5.140 | 40 |
| GPT-3 175B | 175 milyar | 96 | 12.288 | 96 |

Tablo, makaledeki sekiz modelden altısını gösteriyor. Model adlarındaki "B" İngilizce "billion" yani milyar demektir: "6.7B", 6,7 milyar parametre anlamına gelir. Makaleye göre bütün modellerin bağlam uzunluğu 2.048 token'dı. Bu, kabaca dört sayfalık metindir.

Bütün modeller toplam 300 milyar token ile eğitildi. Eğitim karışımının %60'ı süzülmüş Common Crawl (internetin geniş bir taraması), %22'si WebText2, %16'sı iki kitap derlemi, %3'ü Wikipedia idi. Kaynakların bu karışımdaki ağırlıkları boyutlarıyla orantılı değildi: daha kaliteli görülen kaynaklar eğitim sırasında daha sık örneklendi. Eğitim verisinin nasıl seçildiği [Eğitim derlemi](./training-corpus) konusunda anlatılır.

Mimari açısından makale açıktır: GPT-3, GPT-2 ile "aynı model ve mimariyi" kullanır. Tek fark, katmanlarda iki tür dikkatin dönüşümlü kullanılmasıdır. Bazı katmanlar normal (yoğun) dikkat kullanır; bazıları ise **yerel bantlı seyrek dikkat** (**locally banded sparse attention**) kullanır. Seyrek dikkatte bir token, solundaki bütün token'lara değil, yalnızca yakınındaki bir banda bakar. Bu, uzun metinlerde hesap yükünü azaltır.

<LlmGptGenerationsDiagram />

GPT-3'ün getirdiği fikir, makalenin başlığındadır: **az örnekle öğrenme** (**few-shot learning**). Modele bir görevi anlatan birkaç örnek, prompt'un içinde gösterilir; ardından yeni bir soru sorulur. Prompt, modele verdiğiniz girdi metnidir; Türkçede istem (**prompt**) de denir. Model parametreleri hiç değişmeden, örneklerdeki kalıbı yakalayıp devam ettirir:

```text
İngilizce: cheese → Türkçe: peynir
İngilizce: bread → Türkçe: ekmek
İngilizce: water → Türkçe:
```

Model bu metnin devamı olarak "su" yazmaya çalışır. GPT-3 makalesi, bu yöntemle birçok görevde ince ayar yapılmış eski modellere yaklaşıldığını gösterdi. Bu yeteneğin genel adı [Bağlam içi öğrenme](./in-context-learning)'dir; çeşitleri [Az örnekle öğrenme](./few-shot-learning) ve [Tek örnekle öğrenme](./one-shot-learning) konularında anlatılır.

OpenAI, GPT-3'ü ağırlıklarını yayımlamak yerine Haziran 2020'de bir API üzerinden kullanıma açtı. API (uygulama programlama arayüzü), bir programın başka bir sunucudaki hizmeti çağırmasını sağlayan kapıdır. Bu, GPT ailesinde kapalı ağırlıklı dönemin başlangıcıydı.

::: tip Akılda tutun
GPT-3, GPT-2'nin mimarisini korudu, boyutu yüz kattan fazla büyüttü. Yeni olan, modelin prompt içindeki birkaç örnekten görevi kavrayabilmesiydi.
:::

## Parametre sayısını kendiniz hesaplayın

"175 milyar" sayısı nereden geliyor? Bir GPT modelinin parametre sayısını, dört sayıyı bilerek kabaca hesaplayabilirsiniz: katman sayısı, gizli boyut (d), sözlük boyutu ve bağlam uzunluğu.

Hesabın mantığı şöyle:

- Her blokta dikkat katmanının dört ağırlık tablosu vardır. Her biri d × d boyutundadır, yani bir blokta 4·d² parametre eder. Bu tablolar, ilerideki bir bölümde anlatılacak olan sorgu, anahtar, değer ve çıktı dönüşümleridir.
- İleri beslemeli ağ, vektörü önce 4 kat genişletir (d'den 4·d'ye), sonra geri daraltır. Bu, iki tane d × 4·d tablo, yani 8·d² parametre eder.
- Toplam: blok başına yaklaşık 12·d² parametre.
- Bunlara token gömme tablosu (sözlük × d) ve konum gömme tablosu (bağlam × d) eklenir.

Aşağıdaki kod bu hesabı üç GPT modeli için yapıyor. Normalleştirme katmanlarındaki küçük terimler ve sapma (**bias**) adı verilen ek sayılar hesaba katılmadı; bunlar toplamın binde birinden azdır. GPT-3 için sözlük boyutu GPT-2 ile aynı alındı, çünkü makale GPT-2'nin token'laştırma yöntemini koruduğunu söyler.

```python
def parametre_say(katman, gizli, sozluk, baglam):
    blok_basina = 12 * gizli * gizli      # dikkat 4·d² + ileri beslemeli ağ 8·d²
    bloklar = katman * blok_basina        # N blok üst üste
    token_gomme = sozluk * gizli          # sözlükteki her token için bir vektör
    konum_gomme = baglam * gizli          # bağlamdaki her konum için bir vektör
    return bloklar + token_gomme + konum_gomme

def turkce(sayi):
    return f"{sayi:,}".replace(",", ".")

modeller = {                              # (katman, gizli boyut, sözlük, bağlam)
    "GPT-1": (12, 768, 40478, 512),
    "GPT-2 (en büyük)": (48, 1600, 50257, 1024),
    "GPT-3 175B": (96, 12288, 50257, 2048),
}

for ad, (katman, gizli, sozluk, baglam) in modeller.items():
    toplam = parametre_say(katman, gizli, sozluk, baglam)
    milyar = f"{toplam / 1e9:.2f}".replace(".", ",")
    print(f"{ad:<17} {turkce(toplam):>15}  ≈ {milyar} milyar")
```

```text
GPT-1                 116.414.976  ≈ 0,12 milyar
GPT-2 (en büyük)    1.556.609.600  ≈ 1,56 milyar
GPT-3 175B        174.588.899.328  ≈ 174,59 milyar
```

`turkce` fonksiyonu yalnızca sayıyı okunaklı yazmak içindir: Python binlik ayırıcı olarak virgül kullanır, biz noktaya çeviriyoruz. Sonuçlar, yayımlanan sayılara çok yakın: GPT-1 için yaklaşık 117 milyon, GPT-2 için 1,5 milyar, GPT-3 için 175 milyar. Bu, yalnızca dört sayının bir modelin boyutunu neredeyse tamamen belirlediğini gösterir.

Hesaptan bir ders daha çıkar. Parametrelerin nerede durduğuna bakalım:

```python
katman, gizli, sozluk, baglam = 96, 12288, 50257, 2048
bloklar = katman * 12 * gizli * gizli
gommeler = sozluk * gizli + baglam * gizli
print(f"bloklar : {bloklar / 1e9:.2f} milyar")
print(f"gömmeler: {gommeler / 1e9:.2f} milyar")
print(f"blokların payı: %{100 * bloklar / (bloklar + gommeler):.1f}")
```

```text
bloklar : 173.95 milyar
gömmeler: 0.64 milyar
blokların payı: %99.6
```

GPT-3'te parametrelerin %99,6'sı bloklardadır. Gizli boyut karesiyle büyüdüğü için, d'yi iki katına çıkarmak her bloğun parametre sayısını dört katına çıkarır. Küçük modellerde ise durum farklıdır: GPT-1'de gömme tabloları toplamın dörtte birinden fazlasını tutar. Bu yüzden sözlük boyutu küçük modellerde daha önemli bir tasarım kararıdır; ayrıntısı [Sözlük boyutu](./vocabulary-size) konusunda.

::: warning Bu hesap yalnızca klasik GPT tasarımı için geçerlidir
12·d² formülü, ileri beslemeli ağın 4 kat genişlediği ve her dikkat başlığının kendi anahtar ve değer tablosuna sahip olduğu klasik tasarımı varsayar. Llama gibi daha yeni modeller farklı bir ileri beslemeli ağ yapısı ve paylaşılan anahtar/değer başlıkları kullanır; uzman karışımı (**MoE**) modellerde ise parametrelerin yalnızca bir kısmı her token için çalışır. Bu modellerin parametre sayısını aynı formülle hesaplamaya çalışmayın. Farklar [LLaMA mimarisi](./llama-architecture) ve [Uzman karışımı](./mixture-of-experts) konularında anlatılır.
:::

::: tip Akılda tutun
Klasik bir GPT modelinde parametre sayısı yaklaşık katman × 12 × d²'dir. Büyük modellerde parametrelerin neredeyse tamamı bloklarda durur.
:::

## GPT-3'ten sonra: ne biliniyor, ne bilinmiyor?

GPT-3'e kadar OpenAI her modelin boyutunu ve mimarisini makalelerinde açıkça yazdı. Sonrasında bu değişti. Bu bölümde yalnızca OpenAI'ın kendisinin yayımladığı bilgileri aktarıyoruz ve açıklanmayan kısımları açıkça belirtiyoruz.

**InstructGPT (Mart 2022).** OpenAI, GPT-3'ü insan talimatlarına uymaya alıştıran bir yöntem yayımladı. Önce etiketçilerin yazdığı örnek cevaplarla denetimli ince ayar yapıldı. Sonra etiketçilerin model cevaplarını sıralamasından elde edilen verilerle, insan geri bildiriminden pekiştirmeli öğrenme (**RLHF**) uygulandı. Makaleye göre insanlar, 1,3 milyar parametreli InstructGPT'nin cevaplarını 175 milyar parametreli GPT-3'ünkülere tercih etti. Mimari değişmemişti; değişen, eğitimin son aşamalarıydı. Bu aşamalar [Talimat ayarı](./instruction-tuning) ve [Denetimli ince ayar](./supervised-fine-tuning) konularında, RLHF ise ilerideki bir bölümde anlatılır.

**ChatGPT (30 Kasım 2022).** OpenAI'ın duyurusuna göre ChatGPT, 2022 başında eğitimi biten GPT-3.5 serisinden bir modelin ince ayarlanmış haliydi ve InstructGPT'ye benzer bir RLHF süreciyle eğitildi. GPT-3.5 modellerinin boyutu ve mimari ayrıntıları yayımlanmadı.

**GPT-4 (Mart 2023).** GPT-4 teknik raporu, modeli yalnızca şöyle tarif eder: bir belgedeki sonraki token'ı tahmin etmek üzere ön eğitilmiş, "Transformer tarzı" bir model. Rapor, rekabet ortamı ve güvenlik gerekçesiyle mimari (model boyutu dahil), donanım, eğitim hesabı, veri kümesinin kuruluşu ve eğitim yöntemi hakkında başka ayrıntı vermediğini açıkça söyler.

**GPT-5 (Ağustos 2025).** OpenAI'ın duyurusu GPT-5'i tek bir model olarak değil, bir sistem olarak tarif eder: çoğu soruyu cevaplayan hızlı bir model, zor sorular için daha uzun düşünen bir akıl yürütme modeli ve aralarında seçim yapan bir yönlendirici. Duyuruda parametre sayısı ya da mimari ayrıntı yoktur. Akıl yürüten modeller [Akıl yürüten modeller](./reasoning-models) konusunda anlatılır.

**gpt-oss (Ağustos 2025).** OpenAI, GPT-2'den beri ilk kez ağırlıklarını yayımladığı iki dil modelini Apache 2.0 lisansıyla açtı. Bu modellerin mimarisi açıklandı:

| Özellik | gpt-oss-120b | gpt-oss-20b |
| --- | --- | --- |
| Toplam parametre | 117 milyar | 21 milyar |
| Token başına çalışan parametre | 5,1 milyar | 3,6 milyar |
| Katman sayısı | 36 | 24 |
| Uzman sayısı (token başına çalışan) | 128 (4) | 32 (4) |
| Bağlam uzunluğu | 128 bin token | 128 bin token |

Bu modeller hala yalnızca kod çözücüden oluşan GPT çizgisindedir, ama iki önemli farkla. Birincisi, ileri beslemeli ağ tek bir ağ değil, birçok "uzman" ağdan oluşur ve her token için yalnızca dördü çalışır; bu tasarım [Uzman karışımı](./mixture-of-experts) konusunda anlatılır. İkincisi, konum bilgisi öğrenilen konum vektörleriyle değil, RoPE adı verilen dönen konum kodlamasıyla verilir. OpenAI'a göre dikkat katmanları, GPT-3'teki gibi yoğun ve yerel bantlı seyrek dikkati dönüşümlü kullanır.

**Kasım 2026 itibarıyla.** OpenAI'ın API belgelerinde en yeni modeller GPT-6 ailesindendir (örneğin GPT-6.2). Belgeler bu modellerin bağlam penceresini yaklaşık 1,05 milyon token olarak verir, ama parametre ya da katman sayısı vermez.

| Model | Yıl | Mimari ayrıntıları yayımlandı mı? |
| --- | --- | --- |
| GPT-1, GPT-2, GPT-3 | 2018–2020 | Evet: katman, gizli boyut, bağlam, parametre, veri |
| InstructGPT | 2022 | Eğitim yöntemi evet; GPT-3 tabanlı |
| GPT-3.5, ChatGPT | 2022 | Hayır |
| GPT-4 | 2023 | Hayır: rapor ayrıntı vermediğini açıkça söyler |
| GPT-5, GPT-6 ailesi | 2025–2026 | Hayır: yalnızca sistem düzeyi tarif ve bağlam penceresi |
| gpt-oss-120b, gpt-oss-20b | 2025 | Evet: açık ağırlıklı, mimari açıklandı |

::: warning Söylentileri bilgi gibi aktarmayın
İnternette GPT-4 ve sonraki modellerin parametre sayısı, uzman sayısı ya da eğitim verisi hakkında çok sayıda tahmin dolaşır. OpenAI bunların hiçbirini doğrulamadı. Bir sunumda ya da yazıda "GPT-4 şu kadar parametrelidir" demek, kaynağı belirsiz bir söylentiyi bilgi gibi sunmak olur. Kapalı modeller için yazabileceğiniz en doğru cümle şudur: "Üretici bu bilgiyi açıklamadı." Kapalı modellerin mimarisi hakkında bilinenler [Claude ve Gemini mimarisi](./closed-model-architectures) konusunda da tartışılır.
:::

::: tip Akılda tutun
GPT-1, GPT-2 ve GPT-3'ün mimarisi makalelerinde yazılıdır. GPT-4 ve sonrasında OpenAI yalnızca açık ağırlıklı gpt-oss modellerinin mimarisini yayımladı; diğerleri için parametre sayısı bilinmez.
:::

## "GPT" bir mimari mi, bir ürün mü?

"GPT" sözcüğü bugün iki anlamda kullanılır ve bu karışıklığa yol açar:

- **Mimari anlamında:** Transformer'ın kod çözücü yarısından oluşan, nedensel maskeyle bir sonraki token'ı tahmin eden model. Bu anlamda Llama, Mistral, Qwen ve Gemma da "GPT tarzı" modellerdir. Bu genel tasarım [Yalnızca kod çözücü modeller](./decoder-only-models) konusunda anlatılır.
- **Ürün anlamında:** OpenAI'ın model ve hizmetlerinin adı: GPT-4, GPT-5, ChatGPT. Bu ürünlerin içinde ne olduğunu, açıklananlar dışında bilmiyoruz.

İki anlamı ayırmak önemlidir. "Llama bir GPT modelidir" cümlesi mimari anlamda doğrudur, ama Llama'nın OpenAI ile bir ilgisi yoktur. Llama'nın GPT'den farklı yaptığı şeyler (konum kodlaması, normalleştirme türü, ileri beslemeli ağ yapısı) [LLaMA mimarisi](./llama-architecture) konusunda anlatılır.

## Sık yapılan hatalar

::: warning "GPT" ile "ChatGPT"yi aynı şey sanmak
ChatGPT bir üründür: bir sohbet arayüzü ve onun arkasında, talimat ayarı ve RLHF ile eğitilmiş bir model. GPT ise bir mimari ailesinin adıdır. Ham bir GPT modeli, yani yalnızca ön eğitimden geçmiş bir model, sorulara cevap vermez; metni devam ettirir. "Türkiye'nin başkenti neresi?" yazarsanız, ham model başka sorular sıralayarak devam edebilir. Ham modeller ile sohbet modelleri arasındaki fark [Taban modeller](./base-models) ve [Sohbet modelleri](./chat-models) konularında anlatılır.
:::

::: warning GPT'nin metni iki yönlü okuduğunu sanmak
GPT, prompt'un tamamını bir kerede alır, ama her token yalnızca solundakileri görür. Prompt'un ilk kelimesi, son kelimeden haberdar değildir. Cevabı yazan son konumlar ise önceki her şeyi görür. Bu yüzden uzun bir belgeyle çalışırken, soruyu belgeden sonra, prompt'un sonuna yakın yazmayı deneyin; bu konu [Yalnızca kod çözücü modeller](./decoder-only-models) konusunda yeniden ele alınır.
:::

::: warning Bağlam uzunluğunu "hafıza" sanmak
GPT-3'ün 2.048 token'lık bağlamı, modelin bir seferde görebildiği metnin sınırıdır. Model bir sohbeti "hatırlamaz"; sohbet uygulaması önceki mesajları her seferinde yeniden prompt'a ekler. Bağlam dolduğunda en eski mesajlar dışarıda kalır ve model onları artık göremez.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Üretken önceden eğitilmiş Transformer | Generative Pre-trained Transformer (GPT) | Transformer'ın kod çözücü yarısından oluşan, sonraki token'ı tahmin eden model ailesi. |
| Kodlayıcı | encoder | Girdinin tamamını okuyup her token için bir vektör üreten yarı. |
| Kod çözücü | decoder | Çıktıyı token token yazan, geleceği göremeyen yarı. |
| Nedensel maske | causal mask | Her token'ın yalnızca kendisine ve soluna bakmasına izin veren dikkat maskesi. |
| Maskeli öz-dikkat | masked self-attention | Nedensel maske uygulanmış, dizinin kendi token'ları arasındaki dikkat. |
| İleri beslemeli ağ | feed-forward network | Her token'ın vektörünü ayrı ayrı işleyen iki katmanlı ağ. |
| Artık bağlantı | residual connection | Bir alt katmanın girdisini çıktısına ekleyen yol. |
| Katman normalleştirme | layer normalization | Vektördeki sayıları belirli bir ölçeğe getiren adım. |
| Ön normalleştirme | pre-normalization | Normalleştirmenin alt katmanın başında yapılması. |
| Üretken ön eğitim | generative pre-training | Etiketsiz metinde sonraki token'ı tahmin ederek yapılan ilk eğitim. |
| Seyrek dikkat | sparse attention | Token'ın yalnızca seçilmiş bir bölgeye baktığı dikkat türü. |
| Çıkarım | inference | Eğitilmiş modeli çalıştırıp çıktı almak. |
| Az örnekle öğrenme | few-shot learning | Prompt içinde birkaç örnek göstererek görev yaptırmak. |

## Özet

::: tip Özet
- GPT, 2017 Transformer'ının yalnızca kod çözücü yarısını kullanır. Kodlayıcı ve çapraz dikkat yoktur.
- Tek eğitim hedefi bir sonraki token'ı tahmin etmektir. Nedensel maske, her token'ın yalnızca kendisini ve solunu görmesini sağlar.
- Her blokta maskeli öz-dikkat ve ileri beslemeli ağ vardır; model, aynı bloğun N kez tekrarıdır.
- GPT-1 (2018): 12 katman, yaklaşık 117 milyon parametre; ön eğitim + ince ayar tarifini getirdi.
- GPT-2 (2019): 48 katman, 1,5 milyar parametre, 40 GB web metni; ince ayarsız görev çözmeyi gösterdi ve aşamalı yayınlandı.
- GPT-3 (2020): 96 katman, 175 milyar parametre, 2.048 token bağlam, 300 milyar token eğitim; az örnekle öğrenmeyi gösterdi.
- Klasik GPT'de parametre sayısı yaklaşık katman × 12 × d²'dir.
- GPT-4 ve sonraki kapalı modellerin boyutu ve mimarisi açıklanmadı. Açık ağırlıklı gpt-oss modelleri (2025) ise uzman karışımlı, yalnızca kod çözücü modellerdir.
:::

## Kaynaklar

- [Radford vd., Improving Language Understanding by Generative Pre-Training (GPT-1, 2018)](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf)
- [Radford vd., Language Models are Unsupervised Multitask Learners (GPT-2, 2019)](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)
- [OpenAI: Better language models and their implications (GPT-2 duyurusu, 2019)](https://openai.com/index/better-language-models/)
- [Brown vd., Language Models are Few-Shot Learners (GPT-3, arXiv:2005.14165)](https://arxiv.org/abs/2005.14165)
- [OpenAI, GPT-4 Technical Report (arXiv:2303.08774)](https://arxiv.org/abs/2303.08774)
- [OpenAI: Introducing gpt-oss (2025)](https://openai.com/index/introducing-gpt-oss/)
- [OpenAI API belgeleri: Models](https://developers.openai.com/api/docs/models)
