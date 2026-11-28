---
title: Ön eğitim (Pretraining)
description: Ön eğitimin amacı ve yeri, etiketin metnin kendisinden geldiği öz denetimli öğrenme, kayıp ve gradyan adımının gündelik bir benzetmeyle anlatımı, Python ile tek bir eğitim adımı, eğitim verisinin karışımı ve ölçeği (GPT-3 ve Llama 3 örnekleri), ön eğitimin sonunda elde edilen taban model ve sık yapılan hatalar.
---

# Ön eğitim (Pretraining)

Bir LLM'in bildiği neredeyse her şey tek bir aşamada öğrenilir: ön eğitim. Bu aşamada model, trilyonlarca kelimelik metni baştan sona okur ve her noktada "Sıradaki parça ne olabilir?" sorusuna cevap vermeye çalışır. Bu sayfada bu basit oyunun nasıl bir eğitime dönüştüğünü, "kayıp" ve "gradyan" sözcüklerinin ne anlama geldiğini ve ön eğitimin sonunda elinize ne geçtiğini göreceksiniz.

::: info Bu konuda
- Bir LLM'in eğitim hattı ve ön eğitimin bu hattaki yeri
- Öz denetimli öğrenme: etiketin metnin kendisinden çıkması
- Kayıp ve gradyan adımı: bir benzetme ve Python ile tek bir eğitim adımı
- Eğitim verisinin karışımı ve ölçeği: GPT-3 ve Llama 3 örnekleri
- Ön eğitimin aşamaları: ana eğitim, uzun bağlam ve tavlama
- Ön eğitimin sonunda elde edilen taban model ve onun sınırları
- Sık yapılan hatalar, veri sızıntısı ve telif riski
:::

## Eğitim hattında ön eğitimin yeri

Sohbet ettiğiniz bir asistan model, tek bir eğitimin değil, art arda gelen birkaç aşamanın ürünüdür. Bu bölümün 10.67 ile 10.72 arasındaki konuları bu hattı aşama aşama anlatır. Hattın tamamı şöyle:

<LlmPretrainToSftPipelineDiagram />

1. **Ön eğitim** (**pretraining**): Model, çok büyük ve genel bir metin derleminden dili ve dünya hakkındaki kalıpları öğrenir. Bu sayfanın konusu budur.
2. **Uyarlama** (isteğe bağlı): Hazır modelin ön eğitimine yeni metinle devam edilir. Buna [sürdürülen ön eğitim](./continued-pretraining) denir. Metin belirli bir alandan geliyorsa [alana uyarlanmış ön eğitim](./domain-adaptive-pretraining), hedef görevin kendi metninden geliyorsa [göreve uyarlanmış ön eğitim](./task-adaptive-pretraining) adını alır.
3. **Talimat ayarı ve denetimli ince ayar**: Model, "talimat ve örnek cevap" çiftleriyle eğitilir ve istenen işi yapmayı öğrenir. Ayrıntılar [Talimat ayarı](./instruction-tuning) ve [Denetimli ince ayar](./supervised-fine-tuning) konularında.
4. **Tercih hizalaması**: Model, insanların hangi cevabı daha çok beğendiği bilgisiyle bir kez daha ayarlanır. İnsan geri bildirimiyle pekiştirmeli öğrenme (**RLHF**) bu aşamanın en bilinen yöntemidir ve ileriki bir bölümde anlatılacak.

Bu aşamalar arasında büyük bir ölçek farkı vardır. Ön eğitim, toplam hesaplamanın açık ara en büyük kısmını harcar. Sonraki aşamalar çok daha küçük veriyle, çok daha kısa sürer. Bu yüzden ön eğitime "modelin temeli", sonrakilere "modelin terbiyesi" diyebilirsiniz.

::: tip Akılda tutun
Ön eğitim, bir LLM'in eğitim hattındaki ilk ve en pahalı aşamadır. Modelin bilgisi büyük ölçüde burada oluşur. Sonraki aşamalar bu bilgiyi nasıl kullanacağını öğretir.
:::

## Ön eğitimin oyunu: sıradaki parçayı tahmin etmek

Ön eğitimi anlamak için önce modelin metni nasıl gördüğünü bilmek gerekir. LLM'ler metni harf harf ya da kelime kelime değil, **token** adı verilen parçalar halinde işler. Türkçede "belirteç" sözcüğü de kullanılır. Bir token bazen bütün bir kelime ("ev"), bazen bir kelimenin parçası ("başkent" + "idir"), bazen de bir noktalama işaretidir. Token'lara bölme işi [Tokenizasyon hattı](./tokenization-pipeline) konusunda ayrıntılı anlatılır. Bu sayfa için token'ı "kelimeye benzeyen küçük metin parçası" olarak düşünmeniz yeterli.

Ön eğitimin görevi tek cümleyle şudur: **metindeki her konumda bir sonraki token'ı tahmin et.** Bu göreve [sonraki token tahmini](./next-token-prediction) denir.

Bir çocuk kitabını okurken parmağınızla sonraki kelimeyi kapattığınızı düşünün. "Kedi süt..." diye okudunuz; kapalı kelime büyük ihtimalle "içti"dir. Siz tahmin edersiniz, sonra parmağınızı kaldırıp doğru cevaba bakarsınız. Ön eğitim, bu oyunun trilyonlarca kez oynanmasıdır. Model her seferinde tahmin eder, doğru cevaba bakar ve tahmin yöntemini biraz düzeltir.

### Etiket metnin kendisinden gelir

Bu oyunun büyük bir avantajı vardır: doğru cevabı birinin yazması gerekmez. Bir spam filtresi eğitmek isteseydiniz, binlerce e-postayı birinin tek tek "spam" ya da "spam değil" diye işaretlemesi gerekirdi. Bu işaretlere **etiket** (**label**) denir ve etiket toplamak pahalıdır. Sonraki token tahmininde ise etiket zaten metnin içindedir: her konumun doğru cevabı, metindeki bir sonraki token'dır.

Etiketin verinin kendisinden üretildiği bu eğitim biçimine **öz denetimli öğrenme** (**self-supervised learning**) denir. İnternetteki her metin, hiçbir insan emeği gerekmeden bir eğitim verisine dönüşebilir. LLM'lerin bu kadar büyük veriyle eğitilebilmesinin sebebi budur.

Aşağıdaki kısa Python kodu, tek bir cümleden kaç eğitim örneği çıktığını gösterir. Burada token'lar için basitçe boşluklara göre bölüyoruz; gerçek modeller daha akıllı bir bölme kullanır.

```python
metin = "kedi süt içti . köpek su içti . kedi uyudu ."
tokenlar = metin.split()

ornekler = []
for i in range(1, len(tokenlar)):
    girdi = " ".join(tokenlar[:i])     # i. konuma kadar olan metin
    hedef = tokenlar[i]                # doğru cevap: hemen sonraki token
    ornekler.append((girdi, hedef))

print(len(tokenlar), "token →", len(ornekler), "örnek")
for girdi, hedef in ornekler[:4]:
    print(f"{girdi!r:28} → {hedef!r}")
```

```text
11 token → 10 örnek
'kedi'                       → 'süt'
'kedi süt'                   → 'içti'
'kedi süt içti'              → '.'
'kedi süt içti .'            → 'köpek'
```

`split()` metni boşluklardan bölerek 11 token'lık bir liste verir. Döngü her konum için bir (girdi, hedef) çifti üretir: girdi o konuma kadar olan metin, hedef ise hemen sonraki token'dır. 11 token'lık bir metinden 10 örnek çıktı. Bunların hiçbirini bir insan etiketlemedi. Dördüncü örnek ilginçtir: "kedi süt içti ." metninden sonra "köpek" gelmesini tahmin etmek neredeyse imkansızdır. Model bu tür yerlerde ancak "Yeni bir cümle başlıyor, büyük ihtimalle bir hayvan adı gelir" gibi genel bir kalıp öğrenebilir.

::: tip Akılda tutun
Ön eğitimde etiketi kimse yazmaz. Her konumun doğru cevabı metindeki bir sonraki token'dır. Bu yüzden herhangi bir metin, insan emeği olmadan eğitim verisine dönüşür.
:::

## Kayıp ve gradyan: model nasıl düzeltilir?

Model tahmin yapıyor, doğru cevaba bakıyor ve "kendini düzeltiyor". Bu düzeltmenin nasıl yapıldığını anlamak için üç kavram gerekiyor: parametre, kayıp ve gradyan. Bunlar makine öğrenmesinin temel kavramlarıdır ve ilerideki bir bölümde ayrıntılı anlatılacak. Burada yalnızca ön eğitimi anlamaya yetecek kadarını göreceğiz.

### Parametreler: modelin ayar düğmeleri

Bir LLM, içinde milyarlarca sayı barındıran büyük bir hesap makinesi gibidir. Bu sayılara **parametre** ya da **ağırlık** denir. Girdi metni bu sayılarla çarpılıp toplanarak bir sonuca, yani olası her sonraki token için bir olasılığa dönüşür. "7B model" dendiğinde kastedilen, modelin yaklaşık 7 milyar (İngilizce **billion**) parametresi olmasıdır. Ayrıntılar [Model parametreleri](./model-parameters) konusunda.

Parametreleri eski bir radyonun çok sayıda ayar düğmesi gibi düşünebilirsiniz. Eğitimin başında düğmeler rastgele konumdadır ve radyodan yalnızca cızırtı gelir. Eğitim, bu düğmeleri net bir ses gelene kadar azar azar çevirmektir. Bir LLM'de bu düğmelerden milyarlarca vardır ve hepsi aynı anda çevrilir.

### Kayıp: tahmin ne kadar kötüydü?

Model bir sonraki token için olasılıklar verir. Örneğin "Ankara Türkiye'nin" metninden sonra "başkentidir" için 0.30, "denizidir" için 0.49, "dağıdır" için 0.22 diyebilir. Doğru cevap "başkentidir" ise model doğru cevaba yalnızca 0.30 olasılık vermiştir. Bu kötü bir tahmindir.

Tahminin ne kadar kötü olduğunu tek bir sayıyla ölçen değere **kayıp** (**loss**) denir. LLM'lerde kullanılan kayıp çok basittir: doğru token'a verilen olasılığın negatif logaritması, yani `-log(p)`. Bu ölçüye **çapraz entropi** (**cross-entropy**) kaybı denir. Logaritmayı bilmiyorsanız sorun değil; aşağıdaki tablo ne yaptığını gösteriyor:

```python
import math

for p in [0.9, 0.5, 0.1, 0.01]:
    print(f"P(doğru) = {p:<5} → kayıp = {-math.log(p):.2f}")
```

```text
P(doğru) = 0.9   → kayıp = 0.11
P(doğru) = 0.5   → kayıp = 0.69
P(doğru) = 0.1   → kayıp = 2.30
P(doğru) = 0.01  → kayıp = 4.61
```

Model doğru cevaba yüksek olasılık verirse kayıp sıfıra yaklaşır. Düşük olasılık verirse kayıp hızla büyür. Doğru cevaba 0.01 vermek, 0.1 vermekten iki kat daha fazla cezalandırılır. Kayıp, bir sınavdaki "yanlış puanı" gibidir: ne kadar düşükse o kadar iyi. Eğitimin bütün amacı, milyarlarca örnek üzerinden ortalama kaybı olabildiğince küçültmektir.

### Gradyan: düğmeleri hangi yöne çevirmeli?

Kaybın büyük olduğunu bilmek yetmez. Hangi düğmeyi hangi yöne çevirirseniz kaybın azalacağını da bilmeniz gerekir. Bu bilgiyi veren matematiksel araca **gradyan** (**gradient**) denir. Gradyan, her parametre için "Bu sayıyı biraz artırırsan kayıp artar mı, azalır mı ve ne kadar?" sorusunun cevabıdır.

Sisli bir dağda, aşağıdaki köye inmeye çalıştığınızı düşünün. Köyü göremiyorsunuz, yalnızca ayağınızın altındaki eğimi hissediyorsunuz. En mantıklı yol, her adımda eğimin en dik aşağı indiği yöne küçük bir adım atmaktır. Gradyan bu eğimdir. Kayıp dağın yüksekliği, köy ise kaybın en düşük olduğu yerdir. Bu yönteme **gradyan inişi** (**gradient descent**) denir.

Adımın büyüklüğünü **öğrenme oranı** (**learning rate**) belirler. Çok büyük adımlar atarsanız vadinin karşı yamacına sıçrar, hiç inemezsiniz. Çok küçük adımlar atarsanız köye varmanız yıllar sürer. Gradyanı hesaplayıp parametreleri güncelleme işini yapan algoritmaya **optimize edici** (**optimizer**) denir; LLM'lerde gradyan inişinin AdamW gibi gelişmiş biçimleri kullanılır.

<LlmPretrainingStepDiagram />

Bir **eğitim adımı** (**training step**) bu dört işin bir kez yapılmasıdır: model bir metin parçası için tahmin yapar, kayıp hesaplanır, gradyan bulunur ve bütün parametreler gradyanın tersi yönünde biraz kaydırılır. Gerçek eğitimde tek bir metin değil, aynı anda binlerce metin parçası birlikte işlenir. Birlikte işlenen bu gruba **toplu iş** (**batch**) denir.

### Python ile tek bir eğitim adımı

Gerçek bir LLM'i burada eğitemeyiz, ama aynı mekanizmayı oyuncak bir örnekte görebiliriz. Aşağıdaki kodda model yalnızca üç aday token için birer "ham puan" tutuyor. Bu ham puanlara **logit** denir ve softmax adı verilen bir formülle olasılıklara çevrilir. Ayrıntılar [Logit değerleri](./logits) ve [Softmax olasılıkları](./softmax) konularında. Bu oyuncak örnekte parametreler doğrudan bu üç logit'tir. Gerçek bir modelde logit'ler milyarlarca parametreden hesaplanır.

```python
import math

adaylar = ["başkentidir", "denizidir", "dağıdır"]
logitler = [0.5, 1.0, 0.2]        # başlangıçtaki ham puanlar (uydurma)
dogru = 0                         # doğru cevap: "başkentidir"
ogrenme_orani = 1.0

def softmax(degerler):
    usler = [math.exp(d) for d in degerler]
    toplam = sum(usler)
    return [u / toplam for u in usler]

for adim in range(1, 5):
    olasiliklar = softmax(logitler)                  # 1-2. tahmin
    kayip = -math.log(olasiliklar[dogru])            # 3. kayıp
    print(adim, [round(p, 2) for p in olasiliklar], "kayıp:", round(kayip, 3))
    gradyan = [p - (1 if i == dogru else 0) for i, p in enumerate(olasiliklar)]
    logitler = [l - ogrenme_orani * g for l, g in zip(logitler, gradyan)]   # 4. adım
```

```text
1 [0.3, 0.49, 0.22] kayıp: 1.221
2 [0.56, 0.28, 0.16] kayıp: 0.585
3 [0.71, 0.17, 0.11] kayıp: 0.339
4 [0.79, 0.12, 0.09] kayıp: 0.232
```

İlk adımda model en yüksek olasılığı yanlış cevaba, "denizidir"e veriyor ve kayıp 1.221. Gradyan satırı, softmax ile çapraz entropi kaybı birlikte kullanıldığında çıkan bilinen bir sonuçtur: her aday için "verilen olasılık eksi doğru olasılık". Doğru aday için bu değer negatiftir (0.30 − 1), yanlış adaylar için pozitiftir. Logit'lerden gradyanı çıkardığımızda doğru adayın puanı artar, yanlışlarınki azalır. Dört adımda doğru cevabın olasılığı 0.30'dan 0.79'a, kayıp 1.221'den 0.232'ye iniyor. Olasılıklar iki basamağa yuvarlandığı için toplamları bazen 1.01 görünür.

Gerçek ön eğitim de tam olarak bunu yapar, yalnızca ölçek farklıdır. Burada 3 sayı ve 4 adım var. Llama 3'ün en büyük modelinde 405 milyar parametre var ve eğitim 15.6 trilyon token boyunca sürer. Her adımda çok sayıda metin parçası birlikte işlenir.

::: warning Model tek bir cümleyi ezberlemeye çalışmaz
Oyuncak örnekte model tek bir cümlenin cevabını öğrendi. Gerçek eğitimde aynı parametreler milyarlarca farklı metin için aynı anda iyi tahmin yapmak zorundadır. "Ankara Türkiye'nin..." cümlesini ezberlemek için parametreleri çok fazla oynatmak, başka binlerce cümlenin tahminini bozar. Bu baskı modeli tek tek cümleleri değil, genel kalıpları öğrenmeye zorlar: dilbilgisi, kelimeler arası ilişkiler, sık geçen bilgiler. Yine de çok kez tekrar eden metinler ezberlenebilir; aşağıdaki güvenlik notuna bakın.
:::

::: tip Akılda tutun
Kayıp, tahminin ne kadar kötü olduğunu ölçer. Gradyan, kaybı azaltmak için her parametrenin hangi yöne itilmesi gerektiğini söyler. Ön eğitim, "tahmin et, kaybı ölç, parametreleri biraz düzelt" döngüsünün milyonlarca kez tekrarlanmasıdır.
:::

### Kayıp eğrisi

Eğitim boyunca kayıp düzenli olarak kaydedilir ve bir grafiğe dökülür. Bu grafiğe **kayıp eğrisi** (**loss curve**) denir. Ön eğitimdeki tipik kayıp eğrisi şöyle görünür:

<LlmPretrainingLossCurveDiagram />

Başta parametreler rastgele olduğu için model her token'a aşağı yukarı eşit olasılık verir ve kayıp yüksektir. İlk aşamada en sık kalıplar hızla öğrenilir: hangi harflerin yan yana geldiği, sık kelimeler, basit dilbilgisi. Sonra düşüş yavaşlar. Eğrinin sonundaki küçük iyileşmeler için bile çok sayıda yeni token gerekir. Bu eğrinin model büyüklüğü ve veri miktarıyla nasıl değiştiği [Ölçekleme yasaları](./scaling-laws) konusunun asıl sorusudur. Eğitim sırasında eğrinin nasıl izlendiği ise [Kayıp izleme](./loss-monitoring) konusunda anlatılır.

## Ön eğitimin ölçeği: ne kadar veri, ne kadar hesap?

LLM'lerin ön eğitim verileri, sayıları sezgiyle kavranamayacak kadar büyüktür. İki yayımlanmış örneğe bakalım.

### GPT-3 (2020): 300 milyar token

OpenAI'ın 2020'de yayımladığı GPT-3 makalesine göre 175 milyar parametreli GPT-3, toplam 300 milyar token ile eğitildi. Veri, kaynakların karışımıydı ve her kaynak büyüklüğüyle orantılı değil, kalitesine göre ağırlıklandırıldı:

| Kaynak | Token sayısı | Eğitimdeki payı | Kaç kez görüldü |
| --- | --- | --- | --- |
| Common Crawl (filtrelenmiş web) | 410 milyar | %60 | 0.44 |
| WebText2 | 19 milyar | %22 | 2.9 |
| Books1 | 12 milyar | %8 | 1.9 |
| Books2 | 55 milyar | %8 | 0.43 |
| Wikipedia | 3 milyar | %3 | 3.4 |

Son sütun önemlidir. Web verisinin yarısından azı görüldü, Wikipedia ise 3.4 kez okundu. Makale bunu, daha kaliteli veri karşılığında küçük bir aşırı öğrenme riskini kabul etmek diye açıklar. Ön eğitimde "ne kadar veri" sorusu kadar "hangi veriden ne oranda" sorusu da önemlidir. Bu karışımın nasıl hazırlandığı [Veri küratörlüğü](./data-curation) ve [Eğitim derlemi](./training-corpus) konularında anlatılır.

### Llama 3 (2024): 15.6 trilyon token

Meta'nın Temmuz 2024'te yayımladığı Llama 3 teknik raporuna göre en büyük model 405 milyar parametrelidir ve 15.6 trilyon token ile ön eğitimden geçmiştir. Raporun verdiği yaklaşık veri karışımı şudur: %50 genel bilgi, %25 matematik ve akıl yürütme, %17 kod, %8 çok dilli metin. Eğitim en fazla 16 bin H100 GPU üzerinde yapıldı.

15.6 trilyon token ne kadar metindir? OpenAI'ın kaba kuralına göre İngilizcede bir token yaklaşık dörtte üç kelimedir. Bir kitap sayfasına 500 kelime, okuma hızına dakikada 250 kelime diyelim:

```python
token_sayisi = 15.6e12      # 15.6 trilyon token
parametre_sayisi = 405e9    # 405 milyar parametre

kelime = token_sayisi * 0.75
sayfa = kelime / 500
yil = kelime / 250 / 60 / 8 / 365            # günde 8 saat okuma
islem = 6 * parametre_sayisi * token_sayisi  # kaba hesap kuralı

print(f"kelime : {kelime:.2e}")
print(f"sayfa  : {sayfa:.2e}")
print(f"okuma  : {yil:,.0f} yıl".replace(",", "."))
print(f"işlem  : {islem:.2e} FLOP")
```

```text
kelime : 1.17e+13
sayfa  : 2.34e+10
okuma  : 267.123 yıl
işlem  : 3.79e+25 FLOP
```

`1.17e+13`, 1.17 × 10¹³ yani yaklaşık 11.7 trilyon kelime demektir. Bu, yaklaşık 23 milyar sayfa eder. Her gün 8 saat okuyan biri bu metni yaklaşık 267 bin yılda bitirebilirdi. Hesap kabadır: Türkçe gibi eklemeli dillerde bir kelime genellikle daha fazla token'a bölünür, yani aynı token sayısı daha az Türkçe kelimeye karşılık gelir.

Son satır başka bir şey hesaplıyor. **FLOP**, bir kayan noktalı sayı işlemidir (bir toplama ya da bir çarpma). Ön eğitimin toplam hesap maliyeti için yaygın bir kaba kural, "6 × parametre sayısı × token sayısı" çarpımıdır. Bu kuralın nereden geldiği [Model ölçeği](./model-scale) konusunda anlatılır. Kural 3.79 × 10²⁵ veriyor; Llama 3 raporunun bildirdiği değer 3.8 × 10²⁵ FLOP'tur. Kaba kural burada gerçeğe çok yakın çıkıyor.

::: tip Akılda tutun
Ön eğitimin maliyeti parametre sayısıyla token sayısının çarpımıyla büyür. Bu yüzden ön eğitimi sıfırdan yapmak yalnızca büyük kurumların karşılayabileceği bir iştir. Geri kalan herkes hazır bir modelden başlar.
:::

### Bu kadar hesap neden tek bir bilgisayara sığmaz?

405 milyar parametreyi tek bir GPU'nun belleğine sığdırmak bile mümkün değildir, eğitmek ise hiç değildir. Bu yüzden ön eğitim binlerce GPU'ya bölünür. Verinin, modelin katmanlarının ve hesaplamaların GPU'lar arasında nasıl paylaştırıldığı [Dağıtık eğitim](./distributed-training) konusunda başlar. Bellek tasarrufu sağlayan [karma hassasiyetli eğitim](./mixed-precision-training) ve uzun eğitimlerin çökmeye karşı nasıl korunduğu ([Eğitim kontrol noktaları](./training-checkpoints)) da bu işin parçalarıdır.

## Ön eğitimin aşamaları

"Ön eğitim" tek parça bir süreç gibi anlatılsa da büyük modellerde genellikle birkaç alt aşamaya ayrılır. Llama 3 raporu üç alt aşama tarif eder:

| Alt aşama | Ne yapılır? | Llama 3 405B'de |
| --- | --- | --- |
| Ana ön eğitim | Verinin büyük kısmı kısa bağlamla işlenir. | 8K token'lık bağlamla 15.6 trilyon token |
| Uzun bağlam ön eğitimi | Model daha uzun metinlere alıştırılır. | Bağlam altı adımda 128K token'a çıkarılır, yaklaşık 800 milyar token |
| Tavlama (**annealing**) | Öğrenme oranı en sonda yavaşça sıfıra indirilir. | Son 40 milyon token |

**Bağlam penceresi**, modelin bir seferde görebildiği en uzun metindir ve token cinsinden ölçülür. 8K yaklaşık 8 bin, 128K yaklaşık 128 bin token demektir. İngilizcede 128 bin token kabaca 96 bin kelimeye, yani 190 civarında kitap sayfasına karşılık gelir. Ayrıntılar [Bağlam uzunluğu](./context-length) konusunda.

Uzun bağlam aşaması, aslında hazır modelin eğitimine farklı bir veriyle devam etmektir. Bu fikir [Sürdürülen ön eğitim](./continued-pretraining) konusunda genelleştirilir.

## Ön eğitimin sonunda ne elde edilir?

Ön eğitim bittiğinde elinizde bir **taban model** (**base model**) vardır. Taban model, metni çok iyi sürdürür ama size yardım etmeye çalışmaz. Ona yalnızca "Bu metnin devamı büyük ihtimalle ne olurdu?" diye sorabilirsiniz.

Bir taban modele şu metni verdiğinizi düşünün:

```text
Türkiye'nin başkenti neresidir?
```

Bir asistan model "Türkiye'nin başkenti Ankara'dır." der. Bir taban model ise bu satırı bir sınav kağıdının ya da bir soru listesinin başı sanıp şöyle devam edebilir:

```text
Türkiye'nin başkenti neresidir?
Türkiye'nin en kalabalık şehri hangisidir?
Türkiye'nin en uzun nehri hangisidir?
```

Bu bir hata değildir; model tam olarak eğitildiği işi yapıyor. İnternette bir soruyu çoğu zaman başka sorular izler. Taban modellerin davranışı [Taban modeller](./base-models) konusunda, bu modellerin talimat izleyen asistanlara nasıl dönüştüğü [Talimat ayarı](./instruction-tuning) konusunda anlatılır.

Taban model, yetenekleri açısından yine de çok değerlidir. Prompt'u iyi kurarsanız birçok işi yapabilir: [bağlam içi öğrenme](./in-context-learning) ile birkaç örnekten yeni bir görevi kavrayabilir. Ayrıca bütün sonraki aşamaların başlangıç noktasıdır. Bu yüzden hazır taban modellere [önceden eğitilmiş modeller](./pretrained-models) ya da [temel modeller](./foundation-models) de denir.

::: warning Model bilgiyi kaydetmez, kalıpları öğrenir
Ön eğitim bir veritabanı doldurmaz. Model "Ankara Türkiye'nin başkentidir" cümlesini bir tabloya yazmaz; bu bilgiyi parametrelerine dağılmış bir kalıp olarak öğrenir. Sık geçen bilgiler sağlam öğrenilir. Nadir geçen bilgiler (küçük bir kasabanın nüfusu, az bilinen birinin doğum yılı) bulanık kalır. Model bu bulanık kalıplardan akıcı ama yanlış bir cevap üretebilir. Buna **halüsinasyon** (**hallucination**) denir ve kökü ön eğitimin bu doğasındadır.
:::

::: warning Bilgi kesim tarihi
Ön eğitim verisi belirli bir tarihte toplanmıştır. Model o tarihten sonra olanları bilemez. Bu tarihe **bilgi kesim tarihi** (**knowledge cutoff**) denir. Bir modelin "en son" sürümleri, seçim sonuçlarını ya da fiyatları bildiğini varsaymayın. Güncel bilgi gerekiyorsa onu prompt'a eklemeniz ya da modele bir arama aracı vermeniz gerekir.
:::

::: danger Model eğitim verisini ezberleyip sızdırabilir
Carlini ve arkadaşlarının 2020'de yayımladığı çalışma, GPT-2'den yüzlerce eğitim metnini kelimesi kelimesine çıkarmayı başardı. Çıkarılan metinler arasında gerçek kişilerin adları, telefon numaraları ve e-posta adresleri vardı. Bazı metinler eğitim verisindeki tek bir belgede geçiyordu. Daha büyük modellerin bu saldırıya daha açık olduğu görüldü. Ön eğitim verisine giren kişisel ya da gizli bilgi, modelin çıktılarına geri dönebilir. Kendi verinizle eğitim yapıyorsanız kişisel verileri eğitimden önce temizleyin. Bu konu [Veri kümesi filtreleme](./dataset-filtering) ve [Sorumlu yapay zeka](../03-fundamentals/responsible-ai) konularıyla bağlantılıdır.
:::

::: danger Eğitim verisinin hakları belirsiz olabilir
Web'den toplanan metinlerin önemli bir kısmı telif hakkıyla korunur ya da kullanım koşullarına bağlıdır. Ön eğitim verisinin hangi koşullarla kullanılabileceği, birçok ülkede hala mahkemelerde ve düzenleyici kurumlarda tartışılan bir konudur. Kendi modelinizi eğitecekseniz veri kaynaklarınızın lisansını kaydedin ve hukuki görüş alın. Bu tartışmanın genel çerçevesi [Yapay zeka yönetişimi](../03-fundamentals/governance) konusundadır.
:::

## Ön eğitim ile sonraki aşamaların farkı

Ön eğitimi sonraki aşamalardan ayıran özellikleri bir tabloda toplayalım:

| | Ön eğitim | Sonraki aşamalar (talimat ayarı, SFT, tercih hizalaması) |
| --- | --- | --- |
| Veri | Trilyonlarca token, etiketsiz ham metin | Binlerden milyonlara örnek, özenle hazırlanmış |
| Etiket | Metnin kendisi (sonraki token) | İnsanların ya da modellerin yazdığı örnek cevaplar, tercihler |
| Amaç | Dili ve dünyayı modellemek | İstenen davranışı öğretmek |
| Maliyet | Binlerce GPU, haftalar ya da aylar | Çok daha az |
| Sonuç | Taban model | Talimat ya da sohbet modeli |

Llama 3 raporu bu ayrımı açıkça yapar. Rapora göre ön eğitim, sonraki kelime tahmini gibi basit bir görevle büyük ölçekte yapılan eğitimdir. **Sonraki eğitim** (**post-training**) ise modeli talimatları izleyecek, insan tercihlerine uyacak ve kodlama, akıl yürütme gibi becerilerde gelişecek şekilde ayarlamaktır. Raporda bu sonraki eğitim, her turu bir denetimli ince ayar ve bir tercih optimizasyonu adımı içeren altı turda yapılmıştır.

Ayar düğmesi benzetmesine dönersek: ön eğitim radyoyu net bir yayına getirir. Sonraki aşamalar ise hangi kanalda, hangi ses düzeyinde ve hangi üslupla konuşacağını ayarlar.

::: tip Akılda tutun
Ön eğitim modelin ne bildiğini, sonraki aşamalar bu bilgiyi nasıl sunduğunu belirler. Taban model akıllı ama yönsüzdür; ona yön veren, ön eğitimden sonraki küçük ama özenli eğitimlerdir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ön eğitim | Pretraining | Modelin büyük, genel bir metin derleminden sonraki token'ı tahmin ederek öğrendiği ilk aşama. |
| Token (belirteç) | Token | Modelin metni işlediği küçük parça: kelime, kelime parçası ya da noktalama. |
| Sonraki token tahmini | Next token prediction | Ön eğitimin görevi: her konumda bir sonraki token'ı tahmin etmek. |
| Öz denetimli öğrenme | Self-supervised learning | Etiketin verinin kendisinden üretildiği öğrenme biçimi. |
| Etiket | Label | Bir eğitim örneğinin doğru cevabı. |
| Parametre / ağırlık | Parameter / weight | Modelin eğitimle ayarlanan sayıları. |
| Kayıp | Loss | Tahminin ne kadar kötü olduğunu ölçen sayı; düşük olması iyidir. |
| Çapraz entropi | Cross-entropy | Doğru token'a verilen olasılığın negatif logaritması olarak hesaplanan kayıp. |
| Gradyan | Gradient | Her parametrenin kaybı nasıl etkilediğini gösteren eğim bilgisi. |
| Gradyan inişi | Gradient descent | Parametreleri gradyanın tersi yönünde küçük adımlarla güncelleme yöntemi. |
| Öğrenme oranı | Learning rate | Her güncellemede atılan adımın büyüklüğü. |
| Optimize edici | Optimizer | Gradyanı kullanarak parametreleri güncelleyen algoritma (ör. AdamW). |
| Eğitim adımı | Training step | Tahmin, kayıp, gradyan ve güncellemeden oluşan tek döngü. |
| Toplu iş | Batch | Bir eğitim adımında birlikte işlenen örnekler. |
| Kayıp eğrisi | Loss curve | Eğitim boyunca kaybın nasıl değiştiğini gösteren grafik. |
| Tavlama | Annealing | Ön eğitimin sonunda öğrenme oranını yavaşça sıfıra indirme. |
| Taban model | Base model | Ön eğitimden çıkan, metni sürdüren ama talimat izlemeyen model. |
| Sonraki eğitim | Post-training | Ön eğitimden sonra yapılan talimat ayarı, SFT ve tercih hizalaması gibi aşamalar. |
| Halüsinasyon | Hallucination | Modelin akıcı ama gerçeğe uymayan bir cevap üretmesi. |
| Bilgi kesim tarihi | Knowledge cutoff | Eğitim verisinin toplandığı son tarih. |

## Özet

::: tip Özet
- Bir LLM'in eğitim hattı ön eğitim, isteğe bağlı uyarlama, talimat ayarı ve SFT, ardından tercih hizalamasından oluşur. Ön eğitim ilk ve en pahalı aşamadır.
- Ön eğitimin görevi her konumda bir sonraki token'ı tahmin etmektir. Etiket metnin kendisinden geldiği için buna öz denetimli öğrenme denir.
- Kayıp, doğru token'a verilen olasılığın negatif logaritmasıdır. Gradyan, kaybı azaltmak için her parametrenin hangi yöne itileceğini söyler. Bir eğitim adımı tahmin, kayıp, gradyan ve güncellemeden oluşur.
- Ölçek çok büyüktür: GPT-3 300 milyar, Llama 3 405B 15.6 trilyon token ile eğitildi. Hesap maliyeti kabaca 6 × parametre × token ile büyür.
- Veri karışımı ve kalitesi, miktar kadar önemlidir. Büyük modellerde ön eğitim ana eğitim, uzun bağlam ve tavlama gibi alt aşamalara ayrılabilir.
- Ön eğitimin sonunda metni sürdüren ama talimat izlemeyen bir taban model elde edilir. Model kalıpları öğrenir, bilgiyi kaydetmez; bu yüzden halüsinasyon görebilir ve bilgi kesim tarihinden sonrasını bilmez.
- Eğitim verisi ezberlenip sızdırılabilir ve hakları belirsiz olabilir. Kişisel veriyi temizlemek ve veri kaynaklarını kayıt altına almak gerekir.
:::

## Kaynaklar

- [Brown ve ark. (2020): Language Models are Few-Shot Learners (GPT-3)](https://arxiv.org/abs/2005.14165)
- [Llama Team, Meta (2024): The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- [Carlini ve ark. (2020): Extracting Training Data from Large Language Models](https://arxiv.org/abs/2012.07805)
- [Ouyang ve ark. (2022): Training language models to follow instructions with human feedback (InstructGPT)](https://arxiv.org/abs/2203.02155)
- [OpenAI Yardım Merkezi: What are tokens and how to count them?](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)
