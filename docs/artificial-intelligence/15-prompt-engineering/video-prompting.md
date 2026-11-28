---
title: "Video prompt'u (Video Prompting)"
description: Video anlamak ve video üretmek için prompt yazmak; videonun kare ve sese bölünmesi, Gemini'de kare hızı, kırpma ve MM:SS zaman damgaları, token maliyeti, Python'da kare örnekleme planı, yalnızca görüntü alan modellere kareleri etiketleyerek göndermek, metinden video üretiminde sahne, kamera, aksiyon ve diyalog, parametreler ve kısa klipler, tuzaklar ve güvenlik.
---

# Video prompt'u (Video Prompting)

Bir video, art arda gelen görüntüler ve bir ses kaydıdır. Bir modelden bir videoyu anlamasını istediğinizde model aslında bu karelerin bir kısmına bakar ve sesi dinler; aradaki her şeyi kaçırır. Bir modelden video üretmesini istediğinizde ise bir görüntü tarifinin üstüne zamanı da eklersiniz: kamera nasıl hareket edecek, kişi ne zaman ne yapacak. Bu sayfada her iki iş için prompt'un nasıl yazıldığını göreceksiniz.

::: info Bu konuda
- Bir model videoyu nasıl "izler"? Kareler ve ses
- Kare hızı, kırpma ve token maliyeti
- Python'da kare örnekleme planı
- Zaman damgalarıyla soru sormak ve cevap istemek
- Yalnızca görüntü alan modellere video göstermek
- Metinden video üretmek: sahne, kamera, aksiyon, diyalog
- Parametreler ve kısa klipler
- Tuzaklar ve güvenlik
:::

## Bir model videoyu nasıl "izler"?

Video anlayan bir model, videoyu baştan sona sizin gibi izlemez. Videodan belli aralıklarla kareler alınır ve her kare bir görüntü gibi token'lara çevrilir; ses de ayrıca token'lara çevrilir. Bu yapının teorisi [Çok modlu LLM'ler](../10-large-language-models/multimodal-llms) konusunda anlatıldı. Prompt yazan kişi için önemli olan sonucu şudur: **model yalnızca örneklenen karelerde olanı görür.**

Google'ın Gemini belgelerine göre (2026) model videoyu varsayılan olarak saniyede bir kare (**frames per second**, **fps**) hızında örnekler. Bu değer değiştirilebilir: `fps` 0'dan büyük ve en fazla 24 olabilir. Belge ayrıca, videonun yalnızca bir bölümünü işlemek için başlangıç ve bitiş zamanı (`start_offset`, `end_offset`) vermeyi sağlar. Bu ayarlar, video parçasının `processing` nesnesinde verilir. Kısaltılmış bir örnek:

```json
{
  "model": "MODEL_ADI",
  "input": [
    {
      "type": "video",
      "uri": "DOSYA_URI",
      "mime_type": "video/mp4",
      "processing": { "type": "static", "fps": 0.5, "start_offset": "1200s", "end_offset": "1500s" }
    },
    { "type": "text", "text": "Bu bölümde konuşmacının gösterdiği üç grafiği sırayla, zamanlarıyla birlikte listele." }
  ]
}
```

`fps: 0.5` iki saniyede bir kare demektir. `start_offset` ve `end_offset` değerleri saniye cinsinden ve sonunda `s` ile yazılır: burada videonun 20. ile 25. dakikası arası işleniyor. Metin parçası videodan sonra geliyor; Gemini'nin 2026 video belgesi tek bir video ve metin olduğunda metnin videodan sonra konmasını önerir. (Aynı yılın görüntü belgesinin, tek görüntüde metni önce önerdiğini [Çok modlu prompt](./multimodal-prompting) konusunda gördünüz; sıra önerileri kipten kipe değişir.)

### Token maliyeti

Aynı belge şu değerleri verir (2026): varsayılan (düşük) medya çözünürlüğünde bir kare 66 token, diğer ayarlarda 258 token tutar; ses saniyede 32 token tutar. Bu, varsayılan ayarlarla videonun saniyesi başına yaklaşık 100 token, yüksek çözünürlükte yaklaşık 300 token demektir. 1 milyon token'lık bağlam penceresine sahip modellerde düşük çözünürlükle 3 saate, yüksek çözünürlükle 1 saate kadar video işlenebilir.

Kare hızını düşürmek token'ı azaltır, ama bir bedeli vardır:

<PeVideoFrameSamplingDiagram />

Kareler arasında kalan bir olay, model için hiç olmamış gibidir. Bir futbol maçındaki bir pas, bir montaj videosundaki tek bir vida, bir güvenlik kaydında bir saniyelik bir hareket, düşük kare hızında kaybolabilir. Gemini belgesi de varsayılan saniyede bir kare hızının, hızlı hareketin ya da hızlı sahne geçişlerinin olduğu videolarda ayrıntıları kaçırabileceğini not eder. Pratikte hızlı hareketli bölümler için kare hızını artırmak, uzun ve az değişen videolarda (örneğin bir ders kaydı) azaltmak mantıklıdır; ama her iki seçimi kendi videolarınızla ölçün.

## Python ile kare örnekleme planı

Aşağıdaki program, bir videonun belirli bir bölümü için hangi anlardan kare alınacağını ve kabaca kaç token harcanacağını hesaplıyor. Token tahmini, yukarıdaki Gemini değerlerini (kare başına 66 token, saniyede 32 ses token'ı) kullanıyor; başka bir model için bu sayıları değiştirmeniz gerekir.

```python
def dk_sn(saniye):
    saniye = int(round(saniye))
    return f"{saniye // 60:02d}:{saniye % 60:02d}"


def kare_zamanlari(baslangic_sn, bitis_sn, fps):
    kare_sayisi = int((bitis_sn - baslangic_sn) * fps)
    return [baslangic_sn + i / fps for i in range(kare_sayisi)]


def tahmini_token(sure_sn, fps, kare_token=66, ses_token_sn=32):
    return int(sure_sn * fps * kare_token + sure_sn * ses_token_sn)


for fps in (1, 0.2):
    zamanlar = kare_zamanlari(120, 180, fps)
    print(f"fps={fps}: {len(zamanlar)} kare, ilk üçü {[dk_sn(t) for t in zamanlar[:3]]}")
    print(f"  60 sn için tahmini token: {tahmini_token(60, fps)}")

print("1 saatlik video, fps=1:", tahmini_token(3600, 1), "token")
```

```text
fps=1: 60 kare, ilk üçü ['02:00', '02:01', '02:02']
  60 sn için tahmini token: 5880
fps=0.2: 12 kare, ilk üçü ['02:00', '02:05', '02:10']
  60 sn için tahmini token: 2712
1 saatlik video, fps=1: 352800 token
```

`dk_sn`, saniyeyi `MM:SS` biçimine çevirir. `//` tam bölmedir (dakika), `%` kalandır (saniye); `:02d` sayıyı en az iki basamakla, gerekirse başına sıfır koyarak yazar.

`kare_zamanlari`, başlangıçtan itibaren her `1 / fps` saniyede bir zaman üretir. Zamanları art arda toplamak yerine `baslangic_sn + i / fps` ile tek tek hesaplıyoruz: ondalıklı sayıları tekrar tekrar toplamak küçük yuvarlama hatalarını biriktirir.

Çıktıda, 02:00 ile 03:00 arasındaki bir dakikalık bölüm için saniyede bir karede 60 kare, beş saniyede bir karede 12 kare alındığını görüyorsunuz. Token tahmini 5.880'den 2.712'ye iniyor. Ses token'ları kare hızından bağımsız olduğu için tahmin beşte birine değil, yarıdan biraz azına iniyor. Son satır, bir saatlik bir videonun saniyede bir kareyle yaklaşık 353 bin token tutacağını gösteriyor: bu, birçok modelin bağlam penceresinin tamamından fazladır.

::: tip Akılda tutun
Model yalnızca örneklenen karelerde olanı görür. Kare hızını videodaki hareketin hızına göre seçin, gereksiz bölümleri kırpın ve token'ı önceden hesaplayın.
:::

## Zaman damgalarıyla soru sormak

Gemini belgesi (2026) videodaki belirli anlara `MM:SS` biçimindeki zaman damgalarıyla seslenmeyi önerir, örneğin `01:15`. Bu kural iki yönde de işe yarar:

- **Soruda:** "Videonun sonlarında" yerine "04:30 ile 05:10 arasında" yazın. Model hangi karelere bakacağını bilir.
- **Cevapta:** "Her olayın yanına başladığı zamanı MM:SS olarak yaz" deyin. Böylece cevabı videoyu açıp o ana giderek doğrulayabilirsiniz.

İyi bir video anlama prompt'u ayrıca neyin görüntüden, neyin sesten geldiğini ayırır ve görülemeyen şeyler için bir kaçış bırakır:

```text
Video bir yemek tarifi kaydıdır.

1. Kullanılan malzemeleri, ilk göründükleri zamanla (MM:SS) birlikte listele.
2. Her malzeme için miktarı yalnızca konuşmacı söylüyorsa ya da ekranda yazıyorsa yaz;
   miktarı tahmin etme. Kaynağını belirt: "ses" ya da "ekran".
3. Görüntüde net seçilemeyen bir malzeme varsa adının yanına (emin değilim) yaz.
```

"Kaynağını belirt" kuralı önemlidir: model, gördüğünü ve duyduğunu birleştirerek bir şeyi "biliyormuş gibi" yazabilir. Kaynağı ayrı yazdırmak, hangi bilginin gerçekten videoda geçtiğini sorgulamanızı kolaylaştırır.

## Yalnızca görüntü alan modellere video göstermek

Her model video kabul etmez; birçoğu yalnızca görüntü alır. Bu durumda kareleri kendiniz seçip ayrı görüntüler olarak gönderebilirsiniz. Anthropic'in 2026 prompt rehberi de Claude modelleriyle videoları karelere bölerek analiz etmenin mümkün olduğunu yazar.

Kareleri gönderirken iki şeyi prompt'a eklemeniz gerekir: her karenin **hangi ana ait olduğu** ve karelerin **arasında ne olduğunun görülemediği**. Aşağıdaki program, 4 dakikalık bir videodan eşit aralıklarla 6 kare seçiyor ve her kareyi zamanını taşıyan bir etiketle bir parça listesine ekliyor. Kareleri videodan çıkarmak bir video kütüphanesi gerektirir; bu örnekte görüntü yerine yer tutucu bir metin kullanılıyor.

```python
def dk_sn(saniye):
    saniye = int(round(saniye))
    return f"{saniye // 60:02d}:{saniye % 60:02d}"


def esit_aralikli(sure_sn, kare_sayisi):
    dilim = sure_sn / kare_sayisi
    return [dilim * i + dilim / 2 for i in range(kare_sayisi)]


def kare_parcalari(sure_sn, kare_sayisi, soru):
    parcalar = []
    for i, t in enumerate(esit_aralikli(sure_sn, kare_sayisi), 1):
        parcalar.append(("metin", f"Kare {i} ({dk_sn(t)}):"))
        parcalar.append(("gorsel", f"<{dk_sn(t)} anındaki kare>"))
    parcalar.append(("metin", soru))
    return parcalar


soru = (
    "Bu kareler 4 dakikalık bir montaj videosundan eşit aralıklarla alındı. "
    "Vidaların hangi karede sıkıldığını kare numarası ve zamanıyla yaz. "
    "Karelerin arasında ne olduğunu göremezsin; görmediğin adımı tahmin etme."
)
for parca in kare_parcalari(240, 6, soru):
    print(parca)
```

```text
('metin', 'Kare 1 (00:20):')
('gorsel', '<00:20 anındaki kare>')
('metin', 'Kare 2 (01:00):')
('gorsel', '<01:00 anındaki kare>')
('metin', 'Kare 3 (01:40):')
('gorsel', '<01:40 anındaki kare>')
('metin', 'Kare 4 (02:20):')
('gorsel', '<02:20 anındaki kare>')
('metin', 'Kare 5 (03:00):')
('gorsel', '<03:00 anındaki kare>')
('metin', 'Kare 6 (03:40):')
('gorsel', '<03:40 anındaki kare>')
('metin', 'Bu kareler 4 dakikalık bir montaj videosundan eşit aralıklarla alındı. Vidaların hangi karede sıkıldığını kare numarası ve zamanıyla yaz. Karelerin arasında ne olduğunu göremezsin; görmediğin adımı tahmin etme.')
```

`esit_aralikli`, videoyu `kare_sayisi` kadar eşit dilime böler ve her dilimin **ortasındaki** anı seçer. 240 saniye 6 dilime bölününce her dilim 40 saniyedir; ilk karenin zamanı 20. saniye, sonrakiler 40'ar saniye arayla gelir. Dilimin ortasını seçmek, videonun ilk ve son karelerinin (çoğu zaman siyah bir ekran ya da bir logo) seçilmesini önler.

`kare_parcalari`, her karenin önüne "Kare 3 (01:40):" gibi bir etiket koyar. Bu, [Çok modlu prompt](./multimodal-prompting) konusunda gördüğünüz "Görüntü 1:" etiketinin video halidir: model cevabında kareye numarasıyla ve zamanıyla seslenebilir. Bu parça listesi, oradaki dönüştürücülerle herhangi bir API'nin biçimine çevrilebilir.

Son metin parçası iki şey söylüyor: karelerin nasıl seçildiği ve aralarının görülemediği. Bu cümle olmadan model, iki kare arasında "vidaların sıkıldığını" varsayıp bir zaman uydurabilir.

::: warning Kareler arası bir tahmin, görülmüş bir olay değildir
Kare 3'te vidalar gevşek, Kare 4'te sıkıysa, model "vidalar 02:00 civarında sıkıldı" diyebilir. Bu bir çıkarımdır; video 01:40 ile 02:20 arasında herhangi bir anda olmuş olabilir. Kesin bir zaman gerekiyorsa o aralıktan daha sık kare alıp yeniden sorun. Prompt'ta modelden gördüğü ile çıkardığını ayrı yazmasını isteyin.
:::

## Metinden video üretmek

Metinden video üreten modeller (**text-to-video**), bir görüntü üretim prompt'unun bütün parçalarını kullanır ve bunlara zamanı ekler. Görüntü üretimindeki konu, ortam, stil ve ışık parçaları [Görüntü prompt'u](./image-prompting) konusunda anlatıldı. Video için iki büyük sağlayıcının rehberlerine bakalım.

**Google Veo (Vertex AI prompt rehberi).** Rehber, bir video prompt'unun parçalarını şöyle sayar: **konu** (videodaki "kim" ya da "ne"), **aksiyon** (ne oluyor), **sahne ya da bağlam** (nerede ve ne zaman), **kamera açısı** (çekimin bakış noktası), **kamera hareketi**, **objektif ve optik etkiler**, **görsel stil** (ışık, ton ya da ruh hali, sanatsal stil ve atmosfer), **zamansal öğeler**, **ses** ve **sinema terimleri**. Ses için, ses istendiğini açıkça belirtmeyi ve sesi ayrı cümlelerle tarif etmeyi önerir. Negatif prompt için de görüntü rehberindeki kuralı tekrarlar: "no" ya da "don't" gibi talimat sözcükleri kullanmayın, istemediğiniz şeyi tarif edin.

**OpenAI Sora 2 prompt rehberi (Mart 2026'da güncellenmiş, arşivlenmiş).** Rehber, prompt yazmayı "storyboard'unuzu hiç görmemiş bir görüntü yönetmenine brifing vermek" gibi düşünmeyi önerir ve şu kuralları verir:

- Her çekimde **tek bir net kamera hareketi** ve **tek bir net konu aksiyonu** olsun.
- Aksiyonları **vuruşlar** (**beats**) halinde anlatın: küçük adımlar, jestler ve duraklamalar, böylece aksiyon zamana oturur.
- Işığın hem niteliğini hem de onu destekleyen **renk çapalarını** tarif edin.
- Diyalog doğrudan prompt'ta, sahne tarifinin altında ayrı bir blokta ve kısa satırlarla yazılır.
- Model, boyut (`size`) ve süre (`seconds`) gibi ayarlar düz yazıyla istenemez; API çağrısında açıkça verilmelidir.
- Model, kısa kliplerde talimatları genellikle daha güvenilir izler. Rehber, iki adet 4 saniyelik klibi kurguda birleştirmenin tek bir 8 saniyelik klipten daha iyi sonuç verebileceğini yazar.

Rehberin şablonu dört bölümden oluşur: sahnenin düz yazıyla tarifi, sinematografi (kamera çekimi ve ruh hali), ayrı vuruşlardan oluşan bir aksiyon listesi ve isteğe bağlı bir diyalog bölümü.

<PeVideoShotTemplateDiagram />

Aşağıdaki program bu şablonla bir çekim prompt'u kuruyor ve iki kuralı denetliyor: kamera satırında birden fazla hareket olmaması ve sürenin prompt metninde değil, parametrelerde verilmesi. Kamera hareketlerini tanımak için küçük bir sözcük listesi kullanıyor.

```python
import re

KAMERA_HAREKETLERI = ["dolly", "pan", "tilt", "zoom", "kaydırma", "takip", "yaklaşma", "dönme"]


def cekim_prompt_u(sahne, kamera, ruh_hali, vuruslar, diyalog=None):
    satirlar = [sahne, "", "Sinematografi:", f"Kamera: {kamera}", f"Ruh hali: {ruh_hali}", "", "Aksiyonlar:"]
    satirlar += [f"- {v}" for v in vuruslar]
    if diyalog:
        satirlar += ["", "Diyalog:"] + [f"- {d}" for d in diyalog]
    return "\n".join(satirlar)


def cekimi_denetle(prompt, parametreler):
    sorunlar = []
    kamera_satiri = next(s for s in prompt.splitlines() if s.startswith("Kamera:"))
    hareketler = [h for h in KAMERA_HAREKETLERI if h in kamera_satiri.lower()]
    if len(hareketler) > 1:
        sorunlar.append(f"bir çekimde birden çok kamera hareketi: {hareketler}")
    if re.search(r"\b\d+\s*(saniye|sn)\b", prompt):
        sorunlar.append("süre metinde yazılmış; süreyi API parametresiyle verin")
    if parametreler.get("seconds", 0) > 8:
        sorunlar.append("uzun klip; iki kısa klibi birleştirmeyi düşünün")
    return sorunlar


prompt = cekim_prompt_u(
    sahne="Sabah erken saatte boş bir fırın. Tezgahta un serpilmiş bir hamur duruyor.",
    kamera="orta plan, göz hizası, hamura doğru yavaş dolly",
    ruh_hali="sakin, sıcak, pencereden gelen altın sarısı ışık",
    vuruslar=["Fırıncı hamuru iki eliyle bastırır.", "Durur ve pencereye bakar.", "Hafifçe gülümser."],
    diyalog=["Fırıncı (alçak sesle): Bugün de erkenciyiz."],
)
print(prompt)
print()
print(cekimi_denetle(prompt, {"seconds": 4}))

kotu = prompt.replace("yavaş dolly", "yavaş dolly, sonra hızlı pan ve zoom") + "\nVideo 12 saniye sürsün."
print(cekimi_denetle(kotu, {"seconds": 12}))
```

```text
Sabah erken saatte boş bir fırın. Tezgahta un serpilmiş bir hamur duruyor.

Sinematografi:
Kamera: orta plan, göz hizası, hamura doğru yavaş dolly
Ruh hali: sakin, sıcak, pencereden gelen altın sarısı ışık

Aksiyonlar:
- Fırıncı hamuru iki eliyle bastırır.
- Durur ve pencereye bakar.
- Hafifçe gülümser.

Diyalog:
- Fırıncı (alçak sesle): Bugün de erkenciyiz.

[]
["bir çekimde birden çok kamera hareketi: ['dolly', 'pan', 'zoom']", 'süre metinde yazılmış; süreyi API parametresiyle verin', 'uzun klip; iki kısa klibi birleştirmeyi düşünün']
```

`cekim_prompt_u`, rehberdeki dört bölümü sırayla yazar: sahne tarifi, sinematografi, aksiyonlar ve diyalog. Kamera satırı çekimin ölçeğini (orta plan), açısını (göz hizası) ve tek hareketini (yavaş dolly, yani kameranın konuya doğru ilerlemesi) içeriyor. Aksiyonlar üç küçük vuruşa bölünmüş; her biri tek bir fiil taşıyor.

`cekimi_denetle` üç şeye bakıyor. Kamera satırında listedeki hareketlerden kaçının geçtiğini sayıyor; birden fazlaysa uyarıyor. Prompt metninde "12 saniye" gibi bir süre yazılmışsa uyarıyor, çünkü süre metinle istenemez. Son olarak `seconds` parametresi 8'den büyükse uzun klip uyarısı veriyor; 8 sınırı bizim seçtiğimiz bir eşik, rehberin verdiği bir sayı değil.

İlk prompt hiçbir sorun üretmiyor. İkinci prompt'ta kamera satırına "sonra hızlı pan ve zoom" eklendi ve metnin sonuna "Video 12 saniye sürsün." yazıldı; üç kural birden çiğnendi. Bu denetimler basit sözcük aramalarıdır ve her durumu yakalamaz, ama ekibinizdeki herkesin aynı kurallarla prompt yazmasını kolaylaştırır.

::: tip Akılda tutun
Video üretim prompt'unu bir çekim planı gibi yazın: sahne, tek bir kamera hareketi, vuruşlara bölünmüş aksiyonlar ve ayrı bir diyalog bloğu. Süre, boyut ve model gibi ayarları metne değil, API parametrelerine yazın; kısa klipler daha güvenilirdir.
:::

## Tuzaklar ve güvenlik

::: warning Uzun video, uzun bağlam demektir
Bir saatlik bir video, saniyede bir kareyle yüz binlerce token tutar. Bağlam uzadıkça model ayrıntıları kaçırabilir ve maliyet artar. Önce videonun hangi bölümüyle ilgilendiğinizi belirleyin, yalnızca o bölümü kırpıp gönderin. Uzun videoları bölümlere ayırıp her bölümü ayrı sormak bir [Prompt zincirleme](./prompt-chaining) örneğidir.
:::

::: warning Ses ve görüntü çelişebilir
Videodaki konuşmacı "üç yumurta" der ama ekranda iki yumurta görünürse, model ikisinden birini seçer ve çoğu zaman hangisini seçtiğini söylemez. Prompt'ta kaynağı ("ses" ya da "ekran") ayrı yazdırın; çelişki varsa her ikisini de yazmasını isteyin.
:::

::: danger Gerçek kişilerin sahte videoları
Metinden video üreten modeller, gerçek bir kişinin hiç yapmadığı bir şeyi yaparken göründüğü, son derece inandırıcı videolar (**deepfake**) üretebilir. Bu tür videolar dolandırıcılık, karalama ve seçim manipülasyonu için kullanılabilir. Gerçek kişileri onların izni olmadan canlandırmayın, ürettiğiniz videoların yapay zeka ile üretildiğini açıkça belirtin ve kullanıcıların prompt yazdığı uygulamalarda bu tür istekleri denetleyin.
:::

::: danger Videodaki yazı ve konuşma da talimat olabilir
Anlamak için gönderdiğiniz bir video, ekranda yazan ya da söylenen talimatlar içerebilir. Model bunları kullanıcının isteği sanabilir. Dışarıdan gelen videolardaki içeriği veri olarak ele alın ve modelin bu tür girdilere dayanarak yapabileceği eylemleri sınırlayın. Ayrıntılar [İstem enjeksiyonu](./prompt-injection) konusunda.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Video anlama | Video understanding | Video hakkında soru cevaplama. |
| Kare hızı | Frames per second (fps) | Videodan saniyede kaç kare alındığı. |
| Kare örnekleme | Frame sampling | Videodan belirli anlardaki kareleri seçme. |
| Zaman damgası | Timestamp | Videodaki bir anın `MM:SS` biçimindeki yeri. |
| Metinden video | Text-to-video | Metin tarifinden video üretme. |
| Çekim | Shot | Kameranın kesintisiz kaydettiği tek bir parça. |
| Vuruş | Beat | Bir çekimdeki küçük, zamana yerleşen aksiyon adımı. |
| Dolly, pan, tilt | Dolly, pan, tilt | Kameranın ileri-geri kayması, yatay dönmesi ve dikey dönmesi. |
| Sahte video | Deepfake | Gerçek bir kişiyi yapmadığı bir şeyi yaparken gösteren üretilmiş video. |

## Özet

::: tip Özet
- Model bir videoyu, örneklenen kareler ve ses olarak görür; kareler arasındaki olaylar kaybolur.
- Gemini'de (2026) varsayılan örnekleme saniyede bir karedir; `fps`, `start_offset` ve `end_offset` ayarlarıyla değiştirilir. Varsayılan çözünürlükte video saniyede yaklaşık 100 token tutar.
- Videonun bölümlerine `MM:SS` zaman damgalarıyla seslenin, cevapta da zaman damgası ve bilginin kaynağını (ses ya da ekran) isteyin.
- Video almayan modellere kareleri zamanlarıyla etiketleyerek gönderin ve aralarının görülemediğini prompt'ta söyleyin.
- Metinden video prompt'u bir çekim planıdır: sahne, kamera, vuruşlara bölünmüş aksiyon ve ayrı bir diyalog bloğu. Her çekimde tek kamera hareketi ve tek ana aksiyon tutun.
- Süre, boyut ve model API parametreleriyle verilir; kısa klipler talimatı daha güvenilir izler.
- Sahte videolar ve videolara gizlenmiş talimatlar ayrı birer güvenlik riskidir.
:::

## Kaynaklar

- [Google AI belgeleri: Video understanding](https://aistudio.google.com/docs/video-understanding)
- [Google Cloud belgeleri: Veo video generation prompt guide](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide)
- [OpenAI Cookbook: Sora 2 Prompting Guide](https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide)
- [Anthropic belgeleri: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
