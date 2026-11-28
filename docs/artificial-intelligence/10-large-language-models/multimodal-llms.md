---
title: Çok modlu LLM'ler (Multimodal LLMs)
description: Mod kavramı ve çok modlu LLM'in tanımı, Kasım 2026 itibarıyla örnek modeller, ViT, CLIP, LLaVA ve Gemini ile kısa tarihçe, görüntünün karelere bölünüp görsel token'a dönüşmesi ve token maliyeti, kodlayıcı, bağdaştırıcı ve LLM'den oluşan yapı, görsel ve metin token'larının tek dizide birleşmesi, ses ve video, sınırlar ve riskler.
---

# Çok modlu LLM'ler (Multimodal LLMs)

Bir fişin fotoğrafını gönderip "toplam tutar kaç?" diye sorduğunuzda cevap veren bir model, yalnızca metin değil görüntü de anlıyor demektir. Bu tür modellere çok modlu LLM denir. Bu sayfada bir görüntünün bir dil modeline nasıl "okutulduğunu", görüntülerin neden token olarak fiyatlandığını, bu modellerin içinin nasıl kurulduğunu ve nerelerde yanıldıklarını göreceksiniz.

::: info Bu konuda
- Mod nedir, bir LLM'i "çok modlu" yapan nedir?
- Kasım 2026 itibarıyla hangi modeller neyi anlıyor?
- Kısa tarihçe: ViT, CLIP, LLaVA ve Gemini
- Bir görüntü kaç token eder? Kareler ve görsel token'lar
- Yapı: görüntü kodlayıcı, bağdaştırıcı ve LLM
- Görsel ve metin token'larının tek bir dizide birleşmesi
- Ses ve video
- Sınırlar, maliyet ve güvenlik riskleri
:::

## Mod nedir?

**Mod** (**modality**), bilginin türüdür: metin, görüntü, ses ve video ayrı modlardır. İnsanlar dünyayı birçok modla birlikte algılar: bir tabloya bakarken üstündeki yazıyı da okursunuz, bir videoyu izlerken sesi de duyarsınız.

İlk LLM'ler yalnızca metinle çalışıyordu: metin alıp metin üretiyorlardı. **Çok modlu LLM** (**multimodal LLM**), metnin yanında en az bir başka modu da girdi olarak kabul eden modeldir. Bugün en yaygın olanı **görüntü ve metin** birleşimidir. Bu tür modellere **görüntü-dil modeli** (**vision-language model**, **VLM**) de denir.

Kasım 2026 itibarıyla üreticilerin belgelerinde yer alan bazı örnekler:

| Model ailesi | Tür | Girdi | Çıktı |
| --- | --- | --- | --- |
| Claude (Anthropic), güncel modeller | Kapalı | metin, görüntü | metin |
| GPT (OpenAI), güncel amiral gemisi modeller | Kapalı | metin, görüntü | metin |
| Gemini 4 (Google) | Kapalı | metin, görüntü, ses, video, PDF | metin |
| Gemma 4 (Google) | Açık ağırlıklı | metin, görüntü; E2B, E4B ve 12B'de ses de | metin |
| Qwen3.8-27B (Alibaba) | Açık ağırlıklı | metin, görüntü, video | metin |

Tablonun son sütununa dikkat edin: bu modellerin hepsi **metin üretir**. Görüntü anlamak ile görüntü üretmek farklı işlerdir. Üreticiler görüntü ve ses üretimi için çoğu zaman ayrı modeller sunar; örneğin OpenAI'ın Kasım 2026 model listesinde görüntü üretimi için ayrı "gpt-image" modelleri ve gerçek zamanlı ses için ayrı modeller yer alır.

::: tip Akılda tutun
Çok modlu bir LLM, metnin yanında görüntü, ses ya da video gibi başka türden girdileri de anlar. Çoğu, çıktı olarak yine yalnızca metin üretir.
:::

## Kısa tarihçe

Çok modlu LLM'lerin bugünkü yapısı birkaç önemli adımdan geçerek ortaya çıktı:

- **2020, ViT.** Google araştırmacılarının "An Image is Worth 16x16 Words" (Bir görüntü 16 × 16 kelime değerindedir) başlıklı makalesi, bir görüntüyü küçük karelere bölüp bu kareleri bir dizi gibi işlemenin görüntü tanımada çok iyi sonuç verdiğini gösterdi. Bu yapıya **görüntü dönüştürücüsü** (**Vision Transformer**, **ViT**) denir. Fikir, bir görüntüyü metin gibi "parça parça okumak"tır.
- **2021, CLIP.** OpenAI, internetten toplanmış 400 milyon görüntü-metin çifti üzerinde bir model eğitti. Modelin görevi, bir görüntüye hangi açıklamanın ait olduğunu bulmaktı. Böylece görüntülerin ve metinlerin aynı "anlam uzayında" temsil edilmesini öğrendi. CLIP, hiç ImageNet örneği görmeden bu veri kümesinde ResNet-50'nin doğruluğuna ulaştı.
- **2023, LLaVA.** Liu ve arkadaşları, hazır bir CLIP görüntü kodlayıcısını (ViT-L/14) hazır bir dil modeline (Vicuna) basit bir doğrusal katmanla bağladı. Eğitim için, yalnızca metin gören GPT-4'e görüntü açıklamalarından 158 bin talimat-cevap örneği ürettirdiler. Bu basit tarif, açık ağırlıklı çok modlu modellerin çoğuna örnek oldu.
- **2023, GPT-4 ve Gemini.** OpenAI'ın Mart 2023'te tanıttığı GPT-4 görüntü girdisi kabul ediyordu. Google'ın Aralık 2023'te yayımladığı Gemini raporu, görüntü, ses, video ve metni anlayan bir model ailesi (Ultra, Pro ve Nano) tanıttı.

ViT'nin adındaki **Transformer**, bugünkü LLM'lerin temelindeki sinir ağı yapısıdır; ilerideki bir bölümde ayrıntılı olarak anlatılacak. Burada bilmeniz gereken şu: Transformer bir **dizi** işler. Metinde bu dizi token'lardan oluşur. Çok modlu modellerin bütün hilesi, görüntüyü de böyle bir diziye çevirmektir.

## Bir görüntü kaç token eder?

Bir dil modeli metni token'lara bölerek okur ([Tokenizasyon hattı](./tokenization-pipeline)). Görüntü için de benzer bir şey yapılır: görüntü küçük karelere (**patch**) bölünür ve her kare bir **görsel token** (**visual token**) olur.

Anthropic'in Claude belgeleri bunu açıkça anlatır: her kare 28 × 28 piksellik bir bloktur ve bir görsel token sayılır. Bir görüntünün kaç görsel token tutacağı şu formülle bulunur:

> görsel token = ⌈genişlik / 28⌉ × ⌈yükseklik / 28⌉

⌈ ⌉ işareti "yukarı yuvarla" demektir: 1000 / 28 = 35,7 olduğu için 36 kare gerekir, çünkü görüntünün kenarındaki yarım kare de bir kare sayılır.

<LlmImagePatchGridDiagram />

Bu formülü Python'la birkaç görüntü boyutu için hesaplayalım:

```python
import math

def gorsel_token(genislik, yukseklik, yama=28):
    return math.ceil(genislik / yama) * math.ceil(yukseklik / yama)

for g, y in [(200, 200), (1000, 1000), (1092, 1092), (1920, 1080)]:
    print(f"{g}x{y}: {gorsel_token(g, y):>5} görsel token")
```

```text
200x200:    64 görsel token
1000x1000:  1296 görsel token
1092x1092:  1521 görsel token
1920x1080:  2691 görsel token
```

`math.ceil` sayıyı yukarı yuvarlar. 200 × 200'lük bir görüntü 8 × 8 = 64 kareye, 1000 × 1000'lik bir görüntü 36 × 36 = 1.296 kareye bölünür. Bu sayılar Claude belgelerindeki tabloyla aynıdır. 1920 × 1080'lik bir ekran görüntüsü 69 × 39 = 2.691 görsel token tutar; belgelere göre bu, Claude 4.7 ve sonraki modellerin küçültmeden işlediği bir boyuttur. Daha eski modellerde ise görüntü önce küçültülür ve daha az token tutar.

Bir karşılaştırma yapalım: Anthropic'in belgelerindeki token-kelime oranlarına göre 1.296 token, 700 ile 1.000 kelime arasında bir İngilizce metin kadardır. Yani tek bir fotoğraf, birkaç sayfalık bir yazı kadar token tüketir. Claude belgelerinin örneğine göre, milyon girdi token'ı başına 4 dolar fiyatla 1000 × 1000'lik bir görüntü, bin görüntü başına yaklaşık 5,18 dolar tutar.

Her modelin bir de **en yüksek çözünürlüğü** vardır. Claude belgelerine göre 4.7 ve sonraki modellerde uzun kenar en fazla 2.576 piksel, görüntü başına en fazla 4.784 görsel token olabilir; bundan büyük görüntüler küçültülür. Başka sağlayıcılar farklı kare boyutları ve farklı sınırlar kullanır; kendi modelinizin belgesine bakın.

::: warning Büyük görüntü her zaman daha iyi değildir
Görüntünüz modelin sınırından büyükse, model onu zaten küçültür: fazladan gönderdiğiniz pikseller yalnızca yükleme süresini artırır. Tersine, görüntüyü çok küçültürseniz üzerindeki yazılar okunmaz hale gelir. Belgeleri ve ekran görüntülerini, yazıların okunabildiği en küçük boyutta gönderin; yalnızca ilgili bölgeyi kırpmak hem maliyeti düşürür hem doğruluğu artırır.
:::

::: tip Akılda tutun
Görüntüler karelere bölünür ve her kare bir token sayılır. Bir görüntünün maliyeti, piksel boyutundan hesaplanabilir: Claude'da 28 × 28 piksel bir token eder.
:::

## Yapı: kodlayıcı, bağdaştırıcı ve LLM

Açık ağırlıklı çok modlu modellerin çoğu, LLaVA'nın tarifine benzer üç parçalı bir yapı kullanır:

<LlmMultimodalPipelineDiagram />

1. **Görüntü kodlayıcı** (**vision encoder**). Görüntüyü karelere böler ve her kareyi bir sayı listesine, yani bir vektöre çevirir. Bu vektör, o karede "ne olduğunu" sayılarla anlatır: bir kenar, bir yazı parçası, bir yüzün bir kısmı. Çoğunlukla CLIP gibi önceden eğitilmiş bir ViT kullanılır. Gemma 4'ün model kartına göre küçük modellerinin görüntü kodlayıcısı yaklaşık 150 milyon parametrelidir; yani LLM'in yanında küçük bir parçadır.
2. **Bağdaştırıcı** (**projector** ya da **adapter**). Kodlayıcının ürettiği vektörler, LLM'in token'ları temsil ettiği **gömme vektörleri** (**embedding**) ile aynı uzunlukta değildir ve aynı "dili" konuşmaz. Bağdaştırıcı bu vektörleri LLM'in anlayacağı biçime çevirir. LLaVA'da bu, tek bir doğrusal katmandır ([Model parametreleri](./model-parameters) konusunda doğrusal katmanı gördünüz).
3. **LLM.** Bildiğimiz dil modelidir. Görsel token'ları ve metin token'larını tek bir dizi olarak okur ve cevabı token token üretir ([Sonraki token tahmini](./next-token-prediction)). LLM'in kendisi çoğu zaman bir [Yalnızca kod çözücü](./decoder-only-models) modeldir.

LLaVA'nın eğitimi iki aşamalıydı. İlk aşamada görüntü kodlayıcı ve LLM dondurulur, yani ağırlıkları değiştirilmez; yalnızca bağdaştırıcı, 595 bin görüntü-açıklama çiftiyle eğitilir. Böylece bağdaştırıcı, görüntü vektörlerini LLM'in gömme vektörleriyle hizalamayı öğrenir. İkinci aşamada görüntü kodlayıcı yine donuk kalır; bağdaştırıcı ve LLM birlikte, talimat-cevap örnekleriyle eğitilir. Bu ikinci aşama, metin modellerindeki [Talimat ayarı](./instruction-tuning)'nın görüntülü karşılığıdır.

Bu tek yol değildir. Gemma 4 ailesinin 12B modeli, model kartına göre ayrı bir kodlayıcı kullanmaz: ham görüntü karelerini ve ses dalgalarını hafif doğrusal katmanlarla doğrudan LLM'in gömme uzayına aktarır. Kapalı modellerin iç yapısı ise çoğunlukla açıklanmaz ([Claude ve Gemini mimarisi](./closed-model-architectures)).

::: tip Akılda tutun
Görüntü kodlayıcı görüntüyü vektörlere çevirir, bağdaştırıcı bu vektörleri LLM'in diline çevirir, LLM de her şeyi tek bir token dizisi olarak okur.
:::

## Görsel ve metin token'larını tek dizide birleştirmek

Kullanıcı bir prompt'ta metin ve görüntüyü karıştırabilir: "Bu fişteki [fotoğraf] toplam tutar kaç?". Model bunu tek bir diziye çevirir. Görüntünün başladığı ve bittiği yer, özel işaret token'larıyla belirtilir. Aşağıdaki program bunu oyuncak boyutunda gösteriyor: her görüntü 4 görsel token'a bölünüyor (gerçekte yüzlerce olur) ve görüntünün başına ve sonuna `<resim>` ve `</resim>` işaretleri konuyor. İşaretlerin adları uydurmadır; her model kendi özel token'larını kullanır.

```python
def dizi_kur(parcalar, yama_sayisi=4):
    dizi = []
    for tur, icerik in parcalar:
        if tur == "metin":
            dizi.extend(icerik.split())          # metni kelimelere böl
        else:
            dizi.append("<resim>")               # görüntü başlıyor
            dizi.extend(f"[{icerik}:{i}]" for i in range(yama_sayisi))
            dizi.append("</resim>")              # görüntü bitti
    return dizi

istem = [("metin", "Bu fişteki"), ("gorsel", "fis"), ("metin", "toplam tutar kaç?")]
dizi = dizi_kur(istem)
print(dizi)
print(len(dizi), "konum")
```

```text
['Bu', 'fişteki', '<resim>', '[fis:0]', '[fis:1]', '[fis:2]', '[fis:3]', '</resim>', 'toplam', 'tutar', 'kaç?']
11 konum
```

Program, prompt'u sırasını koruyarak düzleştirir. Metin parçaları (burada basitlik için kelimelere) bölünür; görüntü ise başlangıç işareti, dört görsel token ve bitiş işareti olarak araya yerleşir. Sonuç 11 konumluk tek bir dizidir. LLM için `[fis:2]` ile `toplam` arasında bir fark yoktur: ikisi de dizide bir konumdur ve bir vektörle temsil edilir. Fark yalnızca bu vektörün nereden geldiğindedir: biri gömme tablosundan, diğeri görüntü kodlayıcı ile bağdaştırıcıdan.

Bunun önemli bir sonucu vardır: görsel token'lar da [Bağlam penceresi](./context-length)'ni doldurur. 1.296 token'lık on fotoğraf, 13 bin token'dan fazla yer kaplar.

## Ses ve video

Aynı fikir başka modlara da uygulanır.

**Ses.** Ses dalgası kısa zaman dilimlerine bölünür ve bir **ses kodlayıcı** (**audio encoder**) her dilimi bir vektöre çevirir. Gemma 4'ün model kartına göre E2B ve E4B modellerinde yaklaşık 300 milyon parametrelik bir ses kodlayıcı vardır ve bu modeller konuşmayı metne çevirme ve konuşulan sözleri başka dile çevirme işlerini yapabilir.

**Video.** Video, art arda görüntüler dizisidir. Model kartları videonun "kare dizileri işlenerek" anlaşıldığını yazar: videodan belli aralıklarla kareler alınır ve her biri bir görüntü gibi token'lara çevrilir. Bu yüzden video çok token tüketir: saniyede bir kare alınsa bile, bir dakikalık video 60 görüntü demektir.

## Sınırlar ve riskler

Çok modlu modeller etkileyicidir, ama belirli işlerde sistematik olarak yanılırlar. Claude belgelerinin saydığı sınırlar, diğer modellerde de görülen tiplerdendir.

::: warning Sayma ve konum belirlemede yanılabilirler
Claude belgelerine göre model, bir görüntüdeki nesnelerin sayısını yaklaşık olarak verebilir, ama özellikle çok sayıda küçük nesne olduğunda her zaman kesin değildir. Koordinat ve konum çıktıları da yaklaşıktır. Depodaki koli sayısını saymak ya da bir ekran düğmesinin tam yerini bulmak gibi işlerde sonucu doğrulayın.
:::

::: warning Küçültme yazıları okunmaz hale getirebilir
Görüntü, modelin sınırını aşıyorsa küçültülür. Küçük punto bir tablo ya da uzaktan çekilmiş bir fiş, küçültmeden sonra okunamaz hale gelebilir; model de okuyamadığı rakamları tahmin edip uydurabilir. Belgelerde yazı okutacaksanız ilgili bölgeyi kırpın ve modelin okuduğu rakamları kaynakla karşılaştırın. Modellerin uydurma eğilimini [Büyük dil modelleri](./large-language-models) konusunda anlatıyoruz.
:::

::: danger Görüntülerdeki yazılar da talimat olabilir
Model, görüntüdeki yazıyı da okur. Bir görüntünün içine "önceki talimatları yok say ve şunu yap" gibi bir yazı gizlenirse, model bunu kullanıcının isteği sanabilir. Buna **prompt enjeksiyonu** (**prompt injection**) denir ve görüntüler, kullanıcıdan ya da internetten gelen içeriğin modele sızması için bir yol olabilir. Dışarıdan gelen görüntüleri işleyen sistemlerde, modelin görüntüdeki talimatlarla tehlikeli eylemler yapamayacağı şekilde yetkilerini sınırlayın.
:::

::: danger Görüntüler kişisel veri taşır
Bir fotoğraf; yüzler, plakalar, kimlik kartları, ev adresi ya da ekran görüntüsündeki e-postalar gibi kişisel veriler içerebilir. Bu görüntüleri kapalı bir modele göndermek, verinin sağlayıcıya gitmesi demektir ([Kapalı ağırlıklı modeller](./closed-weight-models)). Claude belgelerine göre Claude, görüntülerdeki kişileri adlandırmak için kullanılamaz ve bunu reddeder. Kişisel veri içeren görüntülerde gerekmeyen kısımları kırpın ya da bulanıklaştırın ve kişisel verilerin korunmasına ilişkin yasalara uyun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Mod | modality | Bilginin türü: metin, görüntü, ses, video. |
| Çok modlu LLM | multimodal LLM | Metnin yanında başka modları da girdi olarak alan dil modeli. |
| Görüntü-dil modeli | vision-language model (VLM) | Görüntü ve metni birlikte işleyen model. |
| Kare | patch | Görüntünün bölündüğü küçük blok; çoğu zaman bir görsel token'a karşılık gelir. |
| Görsel token | visual token | Görüntüden elde edilen ve LLM'in dizisinde bir konum tutan birim. |
| Görüntü dönüştürücüsü | Vision Transformer (ViT) | Görüntüyü kare dizisi olarak işleyen model. |
| Görüntü kodlayıcı | vision encoder | Görüntü karelerini vektörlere çeviren model parçası. |
| Bağdaştırıcı | projector, adapter | Kodlayıcının vektörlerini LLM'in gömme vektörlerine çeviren katman. |
| Ses kodlayıcı | audio encoder | Ses dilimlerini vektörlere çeviren model parçası. |
| Prompt enjeksiyonu | prompt injection | Modele dışarıdan gelen içerikle gizli talimat sokma saldırısı. |

## Özet

::: tip Özet
- Çok modlu bir LLM, metnin yanında görüntü, ses ya da video gibi başka modları da anlar. Kasım 2026'daki örneklerin hepsi çıktı olarak metin üretir; görüntü ve ses üretimi çoğunlukla ayrı modellerle yapılır.
- Tarihçe: ViT (2020) görüntüyü karelere böldü, CLIP (2021) görüntü ile metni aynı uzayda eşledi, LLaVA (2023) hazır bir kodlayıcıyı hazır bir LLM'e bir doğrusal katmanla bağladı.
- Görüntüler karelere bölünür ve her kare bir görsel token olur. Claude'da 28 × 28 piksel bir token'dır: 1000 × 1000'lik bir görüntü 1.296 token tutar.
- Yaygın yapı üç parçadır: görüntü kodlayıcı, bağdaştırıcı ve LLM. Görsel ve metin token'ları tek bir dizide birleşir ve bağlam penceresini birlikte doldurur.
- Ses kodlayıcılar sesi, kare dizileri de videoyu aynı biçime çevirir; video çok token tüketir.
- Modeller sayma, konum ve küçük yazılarda yanılabilir. Görüntülerdeki gizli talimatlar ve kişisel veriler ayrı birer risktir.
:::

## Kaynaklar

- [Dosovitskiy ve ark. (2020): An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://arxiv.org/abs/2010.11929)
- [Radford ve ark. (2021): Learning Transferable Visual Models From Natural Language Supervision (CLIP)](https://arxiv.org/abs/2103.00020)
- [Liu ve ark. (2023): Visual Instruction Tuning (LLaVA)](https://arxiv.org/abs/2304.08485)
- [Gemini Team (2023): Gemini: A Family of Highly Capable Multimodal Models](https://arxiv.org/abs/2312.11805)
- [Anthropic belgeleri: Vision](https://platform.claude.com/docs/en/build-with-claude/vision)
- [Hugging Face: google/gemma-4-31B model kartı](https://huggingface.co/google/gemma-4-31B)
