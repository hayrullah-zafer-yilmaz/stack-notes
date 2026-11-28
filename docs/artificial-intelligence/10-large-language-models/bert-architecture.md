---
title: BERT mimarisi (BERT Architecture)
description: BERT'in Transformer ailesindeki yeri, çift yönlü dikkat ve neden gerektiği, maskeli dil modeli ve 80/10/10 kuralı, sonraki cümle tahmini, [CLS] ve [SEP] token'ları, BERT-Base ve BERT-Large boyutları, ince ayarla sınıflandırma, gömme vektörü ve arama kullanımları, BERT'in neden metin üretemediği ve sık yapılan hatalar.
---

# BERT mimarisi (BERT Architecture)

BERT, Google'daki araştırmacıların Ekim 2018'de yayımladığı bir dil modelidir. Adı "Bidirectional Encoder Representations from Transformers" sözlerinden gelir: Transformer'dan alınmış, çift yönlü kodlayıcı temsilleri. GPT metni soldan sağa okuyup devam ettirmeyi öğrenirken, BERT metnin tamamına aynı anda bakıp onu anlamayı öğrenir. Bu sayfada BERT'in nasıl kurulduğunu, nasıl eğitildiğini ve bugün hala nerelerde kullanıldığını göreceksiniz.

::: info Bu konuda
- BERT'in Transformer ailesindeki yeri: yalnızca kodlayıcı
- Çift yönlü okuma neden gerekir, bedeli nedir?
- Maskeli dil modeli ve 80/10/10 kuralı, Python ile küçük bir benzetim
- Sonraki cümle tahmini ve sonradan neden bırakıldığı
- `[CLS]` ve `[SEP]` token'ları, bölüm ve konum gömmeleri
- BERT-Base ve BERT-Large: boyutlar ve eğitim verisi
- İnce ayarla sınıflandırma, gömme vektörleri ve arama
- BERT neden sohbet edemez, ardılları ve sık yapılan hatalar
:::

## Ortak kök ve BERT'in yeri

2017'de yayımlanan Transformer mimarisinin iki yarısı vardı. **Kodlayıcı** (**encoder**) girdiyi baştan sona okuyup her token için bir vektör üretiyordu. **Kod çözücü** (**decoder**) ise çıktıyı token token yazıyordu. Bir token, modelin metni böldüğü parçadır (Türkçede "belirteç" de denir); bazen bir kelime, bazen bir kelimenin parçasıdır. Ayrıntısı [Tokenizasyon hattı](./tokenization-pipeline) konusunda.

Sonraki modeller bu iki yarıdan birini ya da ikisini birden kullandı:

<LlmTransformerBranchesDiagram />

BERT soldaki daldır: Transformer'ın yalnızca kodlayıcı yarısını alır. Kod çözücü olmadığı için BERT bir metni "yazmaz". Bir metin alır ve metindeki her token için, o token'ın cümle içindeki anlamını taşıyan bir sayı listesi üretir. Bu sayı listesine gömme vektörü (**embedding**) denir. Gömme vektörünü bir kelimenin anlam haritasındaki koordinatları gibi düşünebilirsiniz; ayrıntısı ilerideki bir bölümde gelecek.

BERT'in önemli bir farkı, ürettiği vektörlerin **bağlama duyarlı** (**contextual**) olmasıdır. "Yüz" kelimesi "yüz kişi geldi" cümlesinde bir sayıdır, "yüzünü yıkadı" cümlesinde bir organdır, "denizde yüzdü" cümlesinde bir eylemin köküdür. Eski yöntemler her kelimeye tek bir vektör veriyordu. BERT ise aynı kelimeye, içinde geçtiği cümleye göre farklı vektörler verir.

::: tip Akılda tutun
BERT, Transformer'ın yalnızca kodlayıcı yarısıdır. Metin üretmez; metindeki her token için, cümlenin bağlamına göre değişen bir gömme vektörü üretir.
:::

## Neden çift yönlü?

Şu iki cümleye bakın:

- "Bankaya oturup denizi seyrettik."
- "Bankaya gidip para yatırdık."

İki cümlede de ilk kelime aynıdır: "Bankaya". Hangi bankanın kastedildiğini (bir oturma bankı mı, bir para kurumu mu) anlamak için kelimenin **sağına** bakmanız gerekir. Solunda hiçbir şey yoktur.

GPT gibi soldan sağa okuyan bir model, "Bankaya" token'ını işlerken sağdaki kelimeleri göremez. Bu, metin yazarken bir zorunluluktur: henüz yazılmamış kelimeye bakılamaz. Ama bir metni **anlamak** istiyorsanız, örneğin bir cümlenin olumlu mu olumsuz mu olduğuna karar vermek istiyorsanız, metnin tamamı zaten elinizdedir. O halde her kelimenin iki yönüne birden bakmamak için bir neden yoktur.

BERT tam olarak bunu yapar. Modelin içindeki dikkat (**attention**) mekanizması, her token'ın diğer token'lara bakıp onlardan bilgi toplamasını sağlar. Bunu bir toplantıda herkesin herkesi dinleyebilmesine benzetebilirsiniz. GPT'de bu dinleme tek yönlüdür; BERT'te iki yönlüdür:

<LlmAttentionMaskGridsDiagram />

Izgaraların her satırı bir token'ın "kime bakabildiğini" gösterir. Soldaki ızgarada (BERT) bütün kareler doludur: "Ali" token'ı bile cümlenin sonundaki "gitti" ve "." token'larına bakabilir. Sağdaki ızgarada (GPT) köşegenin üstü boştur. Bu boş kısma, geleceği gizlediği için **nedensel maske** (**causal mask**) denir.

BERT makalesi bu farkı açıkça vurgular: GPT'nin dikkati yalnızca sola bakar, BERT'inki her iki yöne. Makale, BERT'in küçük sürümünün bilerek GPT ile aynı boyutta seçildiğini, böylece farkın boyuttan değil bu tasarımdan geldiğinin gösterilebildiğini söyler.

::: tip Akılda tutun
Metni yazarken yalnızca sola bakılabilir; metni anlamak için iki yöne birden bakmak daha iyidir. BERT'in her token'ı cümlenin tamamını görür.
:::

## Çift yönlü olmanın bedeli

Çift yönlü dikkat güzel bir fikir, ama eğitimde bir soruna yol açar. GPT'nin eğitim hedefi basittir: "buraya kadar okuduğuna göre sıradaki token ne?" Bu hedef ancak model sağ tarafı göremediği için işe yarar. Sağ tarafı görebilen bir model, "sıradaki token" sorusunun cevabına doğrudan bakar ve hiçbir şey öğrenmeden soruyu "çözer". Bu bir sınavda cevap anahtarını sorunun hemen yanına koymak gibidir.

Bu yüzden BERT, sonraki token tahmini ile eğitilemez. Yeni bir eğitim hedefine ihtiyaç vardır. BERT'in cevabı iki görevdi: maskeli dil modeli ve sonraki cümle tahmini.

## Maskeli dil modeli

**Maskeli dil modeli** (**masked language model**, kısaca **MLM**) fikri, okulda gördüğünüz boşluk doldurma alıştırmasıdır. Cümleden bazı kelimeler silinir ve modelden silinen kelimeyi tahmin etmesi istenir:

```text
Girdi : kedi sabah bahçede [MASK] içti
Hedef : [MASK] yerinde "süt" olmalı
```

Model `[MASK]` konumunu doldururken iki yöne birden bakabilir: solda "bahçede", sağda "içti" vardır. Cevap girdide yoktur, çünkü silinmiştir. Böylece çift yönlü dikkat ile hile yapma sorunu ortadan kalkar.

BERT makalesindeki kurallar şöyledir:

1. Her cümledeki token'ların **%15'i** rastgele seçilir. Model yalnızca bu konumlarda tahmin yapar.
2. Seçilen token'ların **%80'i** `[MASK]` token'ı ile değiştirilir.
3. **%10'u** sözlükten rastgele seçilen başka bir token ile değiştirilir.
4. **%10'u** olduğu gibi bırakılır.

Neden hepsi `[MASK]` ile değiştirilmiyor? Çünkü `[MASK]` token'ı yalnızca ön eğitimde vardır. Model daha sonra gerçek bir göreve uyarlandığında, karşısına hiç `[MASK]` gelmeyecektir. Model "yalnızca `[MASK]` gördüğüm yerde dikkatli olmalıyım" diye öğrenirse, gerçek metinlerde işe yaramaz. Bazı token'ları değiştirmeden ya da yanlış bir token ile bırakmak, modeli **her** konumun vektörünü dikkatle hesaplamaya zorlar. Makaledeki örnek İngilizcedir: "my dog is hairy" cümlesinde "hairy" seçildiyse, girdi %80 olasılıkla "my dog is [MASK]", %10 olasılıkla "my dog is apple", %10 olasılıkla "my dog is hairy" olur.

### Python ile maskeleme

Aşağıdaki kod, bu kuralları küçük bir Türkçe cümleye uygular. Sözlük sekiz kelimeden oluşan, uydurma bir listedir. Gerçek BERT'in sözlüğü 30.000 token'lıktır. `rng = random.Random(7)` satırı, rastgele sayı üretecini sabit bir başlangıç değeriyle (tohumla) kurar; böylece kodu her çalıştırdığınızda aynı sonucu alırsınız.

```python
import random
from collections import Counter

rng = random.Random(7)
sozluk = ["kedi", "köpek", "süt", "su", "içti", "uyudu", "bahçede", "sabah"]

def maskele(tokenlar, oran=0.15):
    girdi = list(tokenlar)
    hedefler = {}                          # konum → asıl token
    for i, token in enumerate(tokenlar):
        if token in ("[CLS]", "[SEP]"):    # özel token'lar seçilmez
            continue
        if rng.random() >= oran:           # her token %15 olasılıkla seçilir
            continue
        hedefler[i] = token
        zar = rng.random()
        if zar < 0.8:                      # seçilenlerin %80'i: [MASK]
            girdi[i] = "[MASK]"
        elif zar < 0.9:                    # %10'u: sözlükten rastgele bir token
            girdi[i] = rng.choice(sozluk)
        # kalan %10: token olduğu gibi bırakılır
    return girdi, hedefler

cumle = ["[CLS]", "kedi", "sabah", "bahçede", "süt", "içti", "ve", "uyudu", "[SEP]"]
for tur in range(4):
    girdi, hedefler = maskele(cumle)
    print(" ".join(girdi), "| hedefler:", hedefler)
```

```text
[CLS] kedi sabah bahçede [MASK] içti [MASK] [MASK] [SEP] | hedefler: {4: 'süt', 6: 've', 7: 'uyudu'}
[CLS] [MASK] sabah bahçede [MASK] içti ve uyudu [SEP] | hedefler: {1: 'kedi', 4: 'süt'}
[CLS] kedi sabah içti süt içti ve uyudu [SEP] | hedefler: {3: 'bahçede'}
[CLS] kedi [MASK] bahçede [MASK] içti ve uyudu [SEP] | hedefler: {2: 'sabah', 4: 'süt'}
```

Her turda aynı cümleden farklı bir alıştırma çıkar. Üçüncü satıra dikkat edin: "bahçede" seçilmiş, ama `[MASK]` yerine rastgele bir kelimeyle, "içti" ile değiştirilmiştir. Model bu konumda "içti" görse de doğru cevabın "bahçede" olduğunu tahmin etmek zorundadır. `hedefler` sözlüğü, modelin hangi konumlarda tahmin yapacağını ve doğru cevabı tutar. Model yalnızca bu konumlardaki hatalarından ders çıkarır.

Bu kısa cümlede bazı turlarda üç token, bazılarında bir token seçildi. %15 bir ortalamadır. Bunu görmek için aynı programın sonuna şu satırları ekleyip 10.000 tur çalıştıralım:

```python
sayac = Counter()
toplam_token = 0
for _ in range(10_000):
    girdi, hedefler = maskele(cumle)
    toplam_token += 7                      # [CLS] ve [SEP] dışındaki 7 token
    for i, asil in hedefler.items():
        if girdi[i] == "[MASK]":
            sayac["[MASK]"] += 1
        elif girdi[i] == asil:
            sayac["aynen"] += 1
        else:
            sayac["rastgele"] += 1

secilen = sum(sayac.values())
print(f"seçilen token oranı: %{100 * secilen / toplam_token:.1f}")
for tur, adet in sayac.most_common():
    print(f"  {tur:<9} %{100 * adet / secilen:.1f}")
```

```text
seçilen token oranı: %15.0
  [MASK]    %79.6
  aynen     %11.1
  rastgele  %9.4
```

Uzun vadede oranlar kurala oturur: token'ların %15'i seçilir, seçilenlerin yaklaşık %80'i maskelenir. "aynen" oranının %10'dan biraz fazla çıkmasının nedeni basittir: rastgele değiştirme adımı sekiz kelimelik sözlükten seçim yaptığı için, bazen asıl kelimenin kendisini seçer. Bu durumlar "aynen" sayılır.

::: warning MLM, modelin her token'dan ders çıkarmasını engeller
GPT'de bir cümledeki her konum bir tahmin yapar ve her tahmin eğitime katkı verir. BERT'te yalnızca seçilen %15'lik kısım tahmin yapar. Aynı miktarda metinden, BERT tarzı eğitim daha az "ders" çıkarır. Bu fark, büyük ölçekli üretken modellerin neden sonraki token tahminini seçtiğini anlatan [Yalnızca kod çözücü modeller](./decoder-only-models) konusunda yeniden karşınıza çıkacak.
:::

::: tip Akılda tutun
BERT, cümledeki token'ların %15'ini seçip gizler ve onları iki yönlü bağlamdan tahmin etmeyi öğrenir. Seçilenlerin %80'i `[MASK]`, %10'u rastgele bir token, %10'u değişmeden kalır.
:::

## Sonraki cümle tahmini

BERT'in ikinci eğitim görevi **sonraki cümle tahmini** (**next sentence prediction**, kısaca **NSP**) idi. Modele iki cümle verilir ve "B cümlesi, A cümlesinin gerçekten devamı mı?" diye sorulur:

- Örneklerin %50'sinde B gerçekten A'nın ardından gelen cümledir. Etiket: `IsNext` (devamı).
- %50'sinde B, derlemden rastgele seçilmiş bir cümledir. Etiket: `NotNext` (devamı değil).

Amaç, modele cümleler arası ilişkiyi öğretmekti. Soru cevaplama ya da iki cümlenin birbiriyle çelişip çelişmediğine karar verme gibi görevler bu ilişkiye dayanır.

Ancak 2019'da yayımlanan RoBERTa çalışması, BERT'in eğitimini yeniden inceledi. Vardıkları sonuçlardan biri, NSP görevini tamamen kaldırmanın sonuçları kötüleştirmediği, hatta biraz iyileştirdiğiydi. RoBERTa ayrıca BERT'in "ciddi ölçüde az eğitildiğini" gösterdi: aynı mimari, daha uzun süre, daha büyük batch'lerle ve 160 GB'ı aşan metinle eğitildiğinde belirgin şekilde daha iyi sonuç veriyordu. Bu yüzden sonraki BERT tarzı modellerin çoğu yalnızca MLM ile eğitilir.

::: tip Akılda tutun
NSP, BERT'in iki cümle arasındaki ilişkiyi öğrenmesi için eklenmişti; sonraki çalışmalar onun gereksiz olduğunu gösterdi. BERT tarzı modellerin asıl eğitim görevi MLM'dir.
:::

## Girdi: `[CLS]`, `[SEP]`, bölüm ve konum

BERT'in girdisi, iki cümleyi birlikte taşıyabilecek şekilde düzenlenir:

- Dizinin en başına `[CLS]` adlı özel bir token konur. Adı İngilizce "classification" (sınıflandırma) sözcüğünden gelir.
- Her cümlenin sonuna `[SEP]` (İngilizce "separator", ayırıcı) token'ı konur.
- Her token, A cümlesine mi B cümlesine mi ait olduğunu söyleyen bir **bölüm gömmesi** (**segment embedding**) alır.
- Her token ayrıca, dizideki yerini bildiren bir **konum gömmesi** (**position embedding**) alır. Dikkat mekanizması kendi başına sırayı bilmediği için bu gereklidir.

Bir token'ın modele giren vektörü, bu üç vektörün toplamıdır: token gömmesi, bölüm gömmesi ve konum gömmesi.

```python
def bert_girdisi(cumle_a, cumle_b):
    tokenlar = ["[CLS]"] + cumle_a + ["[SEP]"] + cumle_b + ["[SEP]"]
    bolum = [0] * (len(cumle_a) + 2) + [1] * (len(cumle_b) + 1)   # A: 0, B: 1
    konum = list(range(len(tokenlar)))
    return tokenlar, bolum, konum

tokenlar, bolum, konum = bert_girdisi(["kedi", "süt", "içti"], ["sonra", "uyudu"])
print(tokenlar)  # → ['[CLS]', 'kedi', 'süt', 'içti', '[SEP]', 'sonra', 'uyudu', '[SEP]']
print(bolum)     # → [0, 0, 0, 0, 0, 1, 1, 1]
print(konum)     # → [0, 1, 2, 3, 4, 5, 6, 7]
```

`[CLS]` ve ilk `[SEP]` A bölümüne (0), ikinci cümle ve son `[SEP]` B bölümüne (1) sayılır. Gerçek BERT'te bu sayılar birer tablodan vektöre çevrilir ve toplanır.

`[CLS]` token'ının özel bir rolü vardır. Kendisi hiçbir kelimeyi temsil etmez, ama çift yönlü dikkat sayesinde cümledeki bütün token'lara bakar. Makaleye göre bu token'ın son katmandaki vektörü, bütün dizinin özeti olarak sınıflandırma görevlerinde kullanılır. Aşağıdaki şekil iki kullanımı bir arada gösteriyor:

<LlmBertMaskedInputDiagram />

::: tip Akılda tutun
BERT girdisi `[CLS]` ile başlar, cümleler `[SEP]` ile ayrılır. Her token'ın vektörü token, bölüm ve konum gömmelerinin toplamıdır. `[CLS]` çıktısı bütün dizinin özeti gibi kullanılır.
:::

## Boyutlar ve eğitim verisi

BERT makalesi iki boy tanımladı:

| Özellik | BERT-Base | BERT-Large |
| --- | --- | --- |
| Katman (blok) sayısı | 12 | 24 |
| Gizli boyut | 768 | 1.024 |
| Dikkat başlığı | 12 | 16 |
| Toplam parametre | 110 milyon | 340 milyon |

Katman sayısı, aynı yapıdaki blokların kaç kez üst üste konduğunu söyler ([Model katmanları](./model-layers)). Gizli boyut, her token'ı temsil eden vektörün uzunluğudur ([Gizli boyut](./hidden-dimensions)). Dikkat başlıkları, dikkat hesabının paralel yürüyen kopyalarıdır ([Dikkat başlıkları](./attention-heads)). Parametre, eğitim sırasında ayarlanan sayıların toplamıdır ([Model parametreleri](./model-parameters)). BERT-Base'in 12 katman ve 768 gizli boyutu, GPT-1 ile aynıdır; makale bunu karşılaştırma yapabilmek için bilerek seçtiğini söyler.

Diğer ayrıntılar:

- **Eğitim verisi:** BooksCorpus (yaklaşık 800 milyon kelime) ve İngilizce Wikipedia (yaklaşık 2,5 milyar kelime). Wikipedia'dan yalnızca düz metin alındı; listeler, tablolar ve başlıklar çıkarıldı.
- **Sözlük:** WordPiece adlı yöntemle oluşturulmuş 30.000 token.
- **En uzun girdi:** 512 token. Bu, kabaca bir sayfalık metindir.
- **Eğitim süresi:** Her adımda 256 dizi × 512 token (yaklaşık 128.000 token) işlenerek 1 milyon adım. Makaleye göre bu, 3,3 milyar kelimelik derlemin üzerinden yaklaşık 40 kez geçmek demektir.

Bugünkü LLM'lerle karşılaştırınca BERT küçüktür: BERT-Large'ın 340 milyon parametresi, GPT-3'ün 175 milyar parametresinin yaklaşık 500'de biridir. Ama BERT'in işi metin üretmek değil anlamak olduğu için, bu boyut pek çok görev için yeterlidir ve çalıştırması ucuzdur.

## İnce ayar: BERT nasıl kullanılır?

BERT'in kullanım tarifi GPT-1'inkine benzer: önce büyük miktarda etiketsiz metinle **ön eğitim**, sonra her görev için az sayıda etiketli örnekle **ince ayar** (**fine-tuning**). Ön eğitim pahalıdır ve bir kez yapılır. İnce ayar ucuzdur; makaleye göre tek bir çıktı katmanı eklemek çoğu görev için yeterlidir. Bu iki aşamalı kullanımın genel adı [Önceden eğitilmiş modeller](./pretrained-models) konusunda anlatılır.

Görev türüne göre BERT'in farklı çıktıları kullanılır:

| Görev | Örnek | Hangi çıktı kullanılır? |
| --- | --- | --- |
| Cümle sınıflandırma | Bir ürün yorumu olumlu mu, olumsuz mu? | `[CLS]` vektörü + küçük bir sınıflandırıcı |
| Cümle çifti sınıflandırma | İki cümle birbiriyle çelişiyor mu? | İki cümle `[SEP]` ile birleştirilir, `[CLS]` vektörü kullanılır |
| Token etiketleme | Metindeki kişi, yer ve kurum adlarını bul | Her token'ın vektörü ayrı ayrı sınıflandırılır |
| Cevap bulma | Bir paragrafta sorunun cevabı hangi kelimeler arasında? | Her token için "cevap burada başlıyor / bitiyor" puanı |

Son satırdaki görev dikkat çekicidir. BERT bir soruya kendi cümlesiyle cevap yazmaz. Verilen paragrafta cevabın başladığı ve bittiği token'ları işaretler. Bu, BERT'in "anlayan ama yazmayan" doğasının tipik bir örneğidir.

BERT yayımlandığında, test edildiği on bir görevde en iyi sonuçları elde etti. Birçok anlama görevini bir araya toplayan GLUE adlı kıyaslama testinde (**benchmark**) 80,5 puan alarak önceki en iyi sonucu 7,7 puan geçti.

Google, Ekim 2019'da BERT'i arama motorunda kullanmaya başladığını duyurdu. Duyuruya göre BERT, ABD'deki İngilizce aramaların yaklaşık onda birini daha iyi anlamaya yardım ediyordu. Verilen örnek, küçük kelimelerin önemini gösteriyordu: "2019 brazil traveler to usa need a visa" aramasında "to" kelimesi, yolculuğun Brezilya'dan ABD'ye olduğunu söyler. Önceki sistem bu kelimeyi önemsemiyor ve ABD'den Brezilya'ya gidenler için sonuçlar gösteriyordu.

::: tip Akılda tutun
BERT ön eğitimden sonra her göreve küçük bir ek katmanla uyarlanır. Sınıflandırma için `[CLS]` vektörü, token düzeyindeki işler için her token'ın kendi vektörü kullanılır.
:::

## Gömme vektörü olarak BERT: benzerlik ve arama

BERT tarzı modellerin bugün en yaygın kullanımlarından biri, metinleri gömme vektörlerine çevirmektir. İki metnin vektörleri birbirine yakınsa, metinler de anlamca yakındır. Bir belge arama sistemi, kullanıcının sorusunu bir vektöre çevirir ve vektörü en yakın olan belgeleri getirir. Bu yöntemin LLM'lerle birlikte kullanımı ilerideki bir bölümde anlatılacak.

Ham BERT bu iş için doğrudan uygun değildir. 2019'da yayımlanan Sentence-BERT çalışması iki sorunu gösterdi:

- **Hız.** İki cümlenin ne kadar benzediğini ölçmek için ikisini birlikte BERT'e vermek gerekiyordu. 10.000 cümle arasında en benzer çifti bulmak, makaleye göre yaklaşık 50 milyon BERT çalıştırması, yani yaklaşık 65 saat sürüyordu.
- **Kalite.** Tek bir cümlenin `[CLS]` vektörünü ya da token vektörlerinin ortalamasını "cümle vektörü" olarak kullanmak kötü sonuç veriyordu; makaleye göre çoğu zaman çok daha eski ve basit yöntemlerden bile kötü.

Sentence-BERT, BERT'i cümle çiftleri üzerinde özel bir şekilde ince ayarladı. Ortaya çıkan model her cümleyi bir kez vektöre çeviriyor, benzerlik ise vektörler arasında hızlı bir hesapla bulunuyordu. Aynı 10.000 cümlelik arama yaklaşık 5 saniyeye indi. Bugünkü metin gömme modellerinin çoğu bu fikrin devamıdır.

::: warning Ham BERT vektörlerini benzerlik ölçmek için kullanmak
Hazır bir BERT modelinin `[CLS]` çıktısını alıp iki cümle arasındaki benzerliği ölçmeye çalışmak cazip görünür. Sentence-BERT makalesi bunun çoğu zaman kötü sonuç verdiğini gösterdi. Benzerlik ve arama için, bu iş için özel olarak eğitilmiş bir gömme modeli kullanın.
:::

## BERT neden sohbet edemez?

BERT'e "Türkiye'nin başkenti neresidir?" diye sorarsanız bir cevap yazmaz. Bunun nedeni mimarisindedir:

- BERT'in eğitim hedefi, bir cümlenin içindeki boşlukları doldurmaktır. "Cümlenin sonuna ne gelir?" sorusunu hiç çalışmamıştır.
- Her token iki yöne baktığı için, BERT'i soldan sağa, kelime kelime metin üretmek için kullanmanın doğal bir yolu yoktur. Uzun bir metni boşluk doldurarak yazmaya çalışmak hem yavaş hem tutarsızdır.

Metin üretmek için ya kod çözücüsü olan bir model (T5, BART gibi) ya da yalnızca kod çözücüden oluşan bir model (GPT, Llama gibi) gerekir. Bugünkü sohbet LLM'lerinin neredeyse hepsi ikinci türdendir. Bu tercihin nedenleri [Yalnızca kod çözücü modeller](./decoder-only-models), iki parçalı modeller ise [Kodlayıcı-kod çözücü modeller](./encoder-decoder-models) konusunda anlatılır.

::: warning BERT'i küçük bir ChatGPT sanmak
BERT ve ChatGPT'nin arkasındaki modeller aynı Transformer kökünden gelir, ama farklı işler için kurulmuştur. BERT bir sınıflandırıcı ve vektör üreticisidir; ChatGPT'nin modeli bir metin üreticisidir. Bir projede "BERT ile sohbet botu" kurmaya çalışmak yerine, görev metin üretmekse bir üretken model, görev sınıflandırma ya da aramaysa BERT tarzı bir model seçin.
:::

## BERT'in ardılları

BERT'ten sonra aynı yalnızca kodlayıcı tasarımı geliştiren birçok model çıktı. İki tanesi özellikle önemlidir:

- **RoBERTa (2019).** Mimariyi değiştirmeden, eğitim tarifini iyileştirdi: NSP'yi kaldırdı, daha uzun süre ve daha büyük batch'lerle eğitti, 160 GB'ı aşan metin kullandı, maskeleri her geçişte yeniden seçti. Sonuç, aynı boyutta belirgin şekilde daha iyi bir modeldi.
- **ModernBERT (Aralık 2024).** BERT'i, son yıllarda geliştirilen model iyileştirmeleriyle yeniden kurdu. 2 trilyon token ile eğitildi ve 8.192 token'lık girdi uzunluğunu doğrudan destekler; bu, BERT'in 512 token'lık sınırının 16 katıdır. Makaleye göre amaç, sınıflandırma ve arama işlerinde hızlı ve bellek dostu bir kodlayıcı sunmaktı.

BERT'in birden çok dili kapsayan sürümleri de vardır; çok dilli modeller [Çok dilli modeller](./multilingual-models) konusunda anlatılır.

::: warning 512 token sınırını unutmak
Klasik BERT modelleri en fazla 512 token okuyabilir. Daha uzun bir belgeyi verdiğinizde, kullandığınız kütüphane belgeyi çoğu zaman sessizce keser. Uzun bir sözleşmenin yalnızca ilk sayfasına bakarak "olumlu" ya da "olumsuz" karar veren bir sistem, hatayı fark ettirmeden yanlış çalışır. Uzun belgeleri parçalara bölün ya da daha uzun girdiyi destekleyen bir model seçin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çift yönlü kodlayıcı | bidirectional encoder | Her token'ın soldaki ve sağdaki bütün token'lara baktığı kodlayıcı. |
| Bağlama duyarlı gömme | contextual embedding | Aynı kelimeye, içinde geçtiği cümleye göre farklı vektör veren gömme. |
| Maskeli dil modeli | masked language model (MLM) | Gizlenen token'ları iki yönlü bağlamdan tahmin etme görevi. |
| Sonraki cümle tahmini | next sentence prediction (NSP) | İkinci cümlenin birincinin devamı olup olmadığını tahmin etme görevi. |
| Sınıflandırma token'ı | `[CLS]` | Dizinin başına konan, çıktısı dizinin özeti olarak kullanılan özel token. |
| Ayırıcı token | `[SEP]` | Cümleleri birbirinden ayıran özel token. |
| Maske token'ı | `[MASK]` | Ön eğitimde gizlenen token'ın yerine konan özel token. |
| Bölüm gömmesi | segment embedding | Token'ın A ya da B cümlesine ait olduğunu bildiren vektör. |
| Konum gömmesi | position embedding | Token'ın dizideki yerini bildiren vektör. |
| İnce ayar | fine-tuning | Ön eğitilmiş modeli bir göreve az sayıda etiketli örnekle uyarlamak. |
| Kıyaslama testi | benchmark | Modelleri aynı görevlerde karşılaştırmak için kullanılan test kümesi. |

## Özet

::: tip Özet
- BERT (Ekim 2018), Transformer'ın yalnızca kodlayıcı yarısını kullanır. Her token cümlenin tamamına bakar.
- Çift yönlü dikkat, sonraki token tahminini imkansız kılar; bu yüzden BERT maskeli dil modeli ile eğitilir.
- MLM'de token'ların %15'i seçilir; bunların %80'i `[MASK]`, %10'u rastgele token, %10'u değişmeden kalır.
- NSP görevi, iki cümlenin ardışık olup olmadığını sorar; RoBERTa (2019) onun gereksiz olduğunu gösterdi.
- Girdi `[CLS]` ile başlar, cümleler `[SEP]` ile ayrılır; `[CLS]` çıktısı sınıflandırmada kullanılır.
- BERT-Base 12 katman ve 110 milyon, BERT-Large 24 katman ve 340 milyon parametrelidir; en uzun girdi 512 token'dır.
- BERT metin üretmez; sınıflandırma, token etiketleme, cevap bulma ve (özel eğitimle) gömme vektörü üretme işlerinde kullanılır.
:::

## Kaynaklar

- [Devlin vd., BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding (arXiv:1810.04805)](https://arxiv.org/abs/1810.04805)
- [Liu vd., RoBERTa: A Robustly Optimized BERT Pretraining Approach (arXiv:1907.11692)](https://arxiv.org/abs/1907.11692)
- [Reimers ve Gurevych, Sentence-BERT (arXiv:1908.10084)](https://arxiv.org/abs/1908.10084)
- [ModernBERT: Smarter, Better, Faster, Longer (arXiv:2412.13663)](https://arxiv.org/abs/2412.13663)
- [Google: Understanding searches better than ever before (2019)](https://blog.google/products/search/search-language-understanding-bert/)
