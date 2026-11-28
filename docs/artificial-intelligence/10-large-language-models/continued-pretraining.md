---
title: Sürdürülen ön eğitim (Continued Pretraining)
description: Hazır bir modelin ön eğitimine yeni metinle devam etmenin amacı ve kullanım alanları, sıfırdan eğitime göre maliyet farkı, Python ile oyuncak bir bigram modelinde olasılıkların kayması, Code Llama örneği, yıkıcı unutma, tekrar verisi ve öğrenme oranı stratejileriyle unutmanın azaltılması ve sık yapılan hatalar.
---

# Sürdürülen ön eğitim (Continued Pretraining)

Bir taban modeli sıfırdan eğitmek aylar ve milyonlarca dolar tutar. Ama elinizdeki model, ihtiyaç duyduğunuz alanı ya da dili yeterince iyi bilmiyorsa ne yaparsınız? En yaygın cevap, hazır modelin ön eğitimine yeni metinle kaldığı yerden devam etmektir. Bu sayfada bu yöntemin ne zaman işe yaradığını, modelin içinde neyin değiştiğini ve en büyük riskini, yani eskiyi unutmayı göreceksiniz.

::: info Bu konuda
- Sürdürülen ön eğitimin tanımı ve eğitim hattındaki yeri
- Neden sıfırdan eğitmek yerine devam edilir?
- Kullanım alanları: yeni alan, yeni dil, güncel veri, uzun bağlam
- Python ile oyuncak bir modelde olasılıkların kayması
- Gerçek bir örnek: Llama 2'den Code Llama'ya
- Yıkıcı unutma ve Python ile gösterimi
- Unutmayı azaltan yöntemler: tekrar verisi ve öğrenme oranı
- Sık yapılan hatalar, veri ve lisans riskleri
:::

## Tanım ve hattaki yeri

**Sürdürülen ön eğitim** (**continued pretraining**), ön eğitimi bitmiş bir modelin aynı yöntemle, yani [sonraki token tahmini](./next-token-prediction) ile, yeni bir etiketsiz metin üzerinde eğitilmeye devam etmesidir. Literatürde "ikinci aşama ön eğitim" ya da "sürekli ön eğitim" (**continual pretraining**) adları da geçer.

Eğitim hattında ön eğitimle talimat ayarı arasındaki isteğe bağlı ara aşamadır:

<LlmPretrainToSftPipelineDiagram />

Bu sayfa, şekildeki ikinci aşamanın genel halini anlatır. Yeni metin belirli bir alandan (tıp, hukuk, kod) geliyorsa yönteme [alana uyarlanmış ön eğitim](./domain-adaptive-pretraining) (**DAPT**), hedef görevin kendi etiketsiz metninden geliyorsa [göreve uyarlanmış ön eğitim](./task-adaptive-pretraining) (**TAPT**) denir. Üçü de aynı mekanizmayı kullanır; fark yalnızca hangi metnin seçildiğindedir.

Önemli olan, yöntemin **etiketsiz** metin kullanmasıdır. Kimsenin soru-cevap çifti yazmasına gerek yoktur. Bir hastanenin klinik notları, bir şirketin teknik belgeleri, bir dildeki haber arşivi doğrudan kullanılabilir. Etiketli örneklerle yapılan eğitim ise sonraki aşamadır: [denetimli ince ayar](./supervised-fine-tuning).

::: tip Akılda tutun
Sürdürülen ön eğitim, ön eğitimin aynı oyunla ama yeni metinle devam etmesidir. Görev değişmez, veri değişir.
:::

## Neden sıfırdan değil?

Mekanizma ön eğitimle aynıdır, bu yüzden kısaca hatırlayalım. Model metindeki her konumda sonraki token'ı tahmin eder. Tahminin ne kadar kötü olduğunu ölçen sayıya **kayıp** (**loss**) denir. **Gradyan** (**gradient**) ise modelin milyarlarca **parametresinin** (ayar sayısının) her birini kaybı azaltmak için hangi yöne itmek gerektiğini söyler. Her **eğitim adımında** parametreler bu yönde biraz değiştirilir. Ayrıntılar ve küçük bir Python örneği [Ön eğitim](./pretraining) konusunda.

Sürdürülen ön eğitimde bu adımlar rastgele parametrelerden değil, eğitilmiş bir modelin parametrelerinden başlar. Bunun iki büyük kazancı vardır.

Birincisi **maliyet**tir. Hazır model dilbilgisini, sık kelimeleri, dünya hakkındaki genel bilgileri zaten öğrenmiştir. Yeni eğitim bunları tekrar öğrenmek zorunda değildir. Tıp fakültesini bitirmiş bir doktor, kardiyoloji uzmanlığı için okumayı ve temel biyolojiyi yeniden öğrenmez. Yalnızca uzmanlık bilgisini ekler.

İkincisi **veri miktarı**dır. Bir alanın metni genellikle sıfırdan bir LLM eğitmeye yetmez. Örneğin Türkçe hukuk metinlerinin toplamı, Llama 3'ün ön eğitiminde kullanılan 15.6 trilyon token'ın yanında çok küçük kalır. Bu kadar az veriyle sıfırdan eğitilen bir model dili bile doğru dürüst öğrenemez. Hazır modelden başlarsanız, dilin genel kalıpları büyük veriden, alanın özel kalıpları küçük veriden gelir.

Bu kazanç ölçülmüştür. Meta'nın 2023'te yayımladığı Code Llama makalesinde, Llama 2'den başlatılan model ile aynı mimaride ama yalnızca kodla sıfırdan eğitilen model karşılaştırıldı. Makaleye göre Llama 2'den başlamak, aynı hesap bütçesinde sıfırdan eğitimden daha iyi sonuç verdi. 7 milyar parametreli modellerde, Llama 2'den başlayan model sıfırdan eğitilenin en sonda ulaştığı kayba eğitimin yaklaşık yarısında ulaştı.

::: tip Akılda tutun
Hazır bir modelden başlamak, modelin zaten bildiklerini bedavaya almaktır. Yeni veri yalnızca eksik kalanı tamamlamak için harcanır.
:::

## Ne zaman kullanılır?

Sürdürülen ön eğitimin dört yaygın kullanımı vardır:

| Amaç | Yeni metin | Örnek |
| --- | --- | --- |
| Yeni bir alan | Alanın etiketsiz metinleri | Kod, tıp makaleleri, hukuk metinleri |
| Yeni bir dil | O dildeki metinler | İngilizce ağırlıklı bir modeli Türkçeye alıştırmak |
| Güncel bilgi | Bilgi kesim tarihinden sonraki metinler | Haber ve belgelerin yeni sürümleri |
| Daha uzun bağlam | Uzun belgeler | Llama 3'te bağlamın 8K'dan 128K token'a çıkarılması |

Son satır, büyük modellerin kendi ön eğitimlerinin içinde de bu yöntemi kullandığını gösterir. Meta'nın Llama 3 raporuna göre 405 milyar parametreli model önce 8 bin token'lık **bağlam penceresiyle** (modelin bir seferde görebildiği metin uzunluğuyla) eğitildi. Sonra bağlam altı adımda 128 bin token'a çıkarıldı ve bu aşamada yaklaşık 800 milyar token kullanıldı. 128 bin token, İngilizcede kabaca 190 kitap sayfası kadar metindir. Ayrıntılar [Bağlam uzunluğu](./context-length) konusunda.

Yeni dil senaryosu için bir ek not gerekir. Model metni **token** adı verilen parçalara bölerek okur ve bu parçaların listesi, yani **sözlük** (**vocabulary**), ön eğitimden önce belirlenmiştir. Sözlük İngilizce için tasarlandıysa Türkçe kelimeler çok sayıda küçük parçaya bölünür. Sürdürülen ön eğitim bu bölünmeyi değiştirmez. Bu yüzden yeni dile uyarlamada bazen sözlük de genişletilir. Bu konu [Sözlük boyutu](./vocabulary-size) ve [Tokenizasyon hattı](./tokenization-pipeline) konularında açılır.

## Python ile görelim: olasılıklar nasıl kayar?

Gerçek bir LLM'i burada eğitemeyiz, ama olan biteni çok küçük bir modelde görebiliriz. Kullanacağımız model bir **bigram modeli**: bir sonraki kelimeyi yalnızca bir önceki kelimeye bakarak tahmin eder. "Eğitim", metinde hangi kelimenin hangisinden sonra kaç kez geldiğini saymaktır. Olasılık da bu sayımın oranıdır. LLM'ler çok daha uzun bir geçmişe bakar ve sayım yerine gradyanla öğrenir, ama "veri değişince olasılıklar kayar" fikri aynıdır.

Önce modeli genel bir metinle "ön eğitimden" geçiriyoruz, sonra aynı modelle sağlık alanından bir metin üzerinde devam ediyoruz:

```python
from collections import Counter, defaultdict

genel_metin = """
yüksek bina şehri kapladı . yüksek dağ karla örtüldü .
yüksek bina yıkıldı . yüksek ses komşuyu uyandırdı .
yüksek dağ zor tırmanılır . yüksek bina pahalıdır .
"""

alan_metni = """
yüksek tansiyon kalbi yorar . yüksek ateş çocukta tehlikelidir .
yüksek tansiyon tuzla artar . yüksek tansiyon ilaçla düşer .
yüksek ateş ilaçla düşer . yüksek şeker damarı bozar .
"""

def say(metin, sayaclar):
    kelimeler = metin.split()
    for onceki, sonraki in zip(kelimeler, kelimeler[1:]):
        sayaclar[onceki][sonraki] += 1          # "onceki"den sonra "sonraki" geldi

def olasiliklar(sayaclar, kelime):
    toplam = sum(sayaclar[kelime].values())
    return {k: round(s / toplam, 2) for k, s in sayaclar[kelime].most_common()}

model = defaultdict(Counter)
say(genel_metin, model)                          # ön eğitim
print("ön eğitimden sonra :", olasiliklar(model, "yüksek"))

say(alan_metni, model)                           # sürdürülen ön eğitim
print("sürdürülen eğitimden sonra:", olasiliklar(model, "yüksek"))
print("ilaçla →", olasiliklar(model, "ilaçla"))
```

```text
ön eğitimden sonra : {'bina': 0.5, 'dağ': 0.33, 'ses': 0.17}
sürdürülen eğitimden sonra: {'bina': 0.25, 'tansiyon': 0.25, 'dağ': 0.17, 'ateş': 0.17, 'ses': 0.08, 'şeker': 0.08}
ilaçla → {'düşer': 1.0}
```

`say` fonksiyonu metni kelimelere böler ve yan yana gelen her kelime çiftini sayar. `zip(kelimeler, kelimeler[1:])` listeyi bir kaydırılmış kopyasıyla eşleyerek ("yüksek", "bina"), ("bina", "şehri") gibi çiftler üretir. `defaultdict(Counter)` her kelime için ayrı bir sayaç tutar. `olasiliklar` bir kelimeden sonra gelenlerin sayılarını toplama bölerek olasılığa çevirir.

Ön eğitimden sonra model "yüksek" kelimesinden sonra yalnızca üç kelime tanıyor: bina, dağ, ses. Sağlık metniyle devam edince üç yeni kelime ekleniyor ve "tansiyon" bir anda "bina" ile eşit olasılığa çıkıyor. Model, "ilaçla" kelimesinden sonra "düşer" geleceğini de öğrendi; bu kalıp genel metinde hiç yoktu.

<LlmContinuedPretrainingShiftDiagram />

Bu küçük örnekte iki şey dikkat çekiyor. Birincisi, model yeni kalıpları öğrenirken dili sıfırdan öğrenmedi; "yüksek" kelimesinin bir sıfat olduğu ve arkasından bir isim geldiği bilgisi zaten vardı. İkincisi, eski kalıpların payı küçüldü: "bina"nın olasılığı 0.50'den 0.25'e indi. Sayıma dayalı bu modelde eski bilgi hiçbir zaman tamamen kaybolmaz, çünkü eski sayımlar kalır. Gradyanla eğitilen bir modelde ise durum farklıdır. Bunu aşağıda göreceğiz.

::: tip Akılda tutun
Sürdürülen ön eğitim, modelin "sıradaki token" olasılıklarını yeni metnin istatistiklerine doğru kaydırır. Yeni kalıplar olasılık kazanırken eski kalıplar olasılık kaybeder.
:::

## Gerçek bir örnek: Llama 2'den Code Llama'ya

Meta'nın Ağustos 2023'te yayımladığı Code Llama, sürdürülen ön eğitimin iyi belgelenmiş bir örneğidir. Makaleye göre:

- Model, ayrı bir eğitimle değil, Llama 2'nin ağırlıklarından başlatıldı.
- 7, 13 ve 34 milyar parametreli modeller 500 milyar token ile, 70 milyar parametreli model 1 trilyon token ile eğitime devam etti.
- Verinin %85'i koddu. %8'i kodla ilgili doğal dil metniydi (örneğin kod hakkında tartışmalar), %7'si ise genel doğal dildi.
- Python'a özel sürüm (Code Llama - Python), bunun üzerine 100 milyar token daha, çoğunlukla Python koduyla eğitildi.

İkinci adım dikkat çekicidir: sürdürülen ön eğitim art arda uygulanabilir. Llama 2 genel bir modeldir. Code Llama onun koda uyarlanmış halidir. Code Llama - Python ise kod modelinin Python'a daha da daraltılmış halidir. Her adımda alan biraz daha daralır.

Üçüncü maddedeki %7 de rastgele bir sayı değildir. Makale, genel doğal dil verisini modelin doğal dili anlama becerisini korumak için eklediklerini söyler. Bu, sayfanın en önemli konusuna götürür: unutma.

## Yıkıcı unutma

Bir modeli yeni veriyle eğittiğinizde, eski verideki başarısı düşebilir. Bu düşüş bazen küçük, bazen çarpıcı derecede büyüktür. Büyük ve ani olanına **yıkıcı unutma** (**catastrophic forgetting**) denir; İngilizcede **catastrophic interference** adı da kullanılır. Olgu ilk kez 1989'da McCloskey ve Cohen tarafından tarif edildi: sinir ağlarını önce bir görevle, sonra başka bir görevle sırayla eğittiklerinde, ikinci eğitimin birincinin öğrenilenlerini büyük ölçüde sildiğini gördüler.

Neden olur? Modelde bilgi ayrı çekmecelerde değil, aynı parametrelere dağılmış halde durur. Yeni veri için parametreleri değiştirdiğinizde, aynı parametreleri kullanan eski bilgi de değişir. İnsan beyni bu konuda çok daha dayanıklıdır; yeni bir dil öğrenince anadilinizi unutmazsınız.

### Python ile unutmayı görelim

Sayıma dayalı bigram modeli unutmuyordu, çünkü eski sayımlar hiç silinmiyordu. Gradyanla öğrenen bir modele benzetmek için güncelleme kuralını değiştirelim: model her örnekte olasılıklarını doğru cevaba doğru küçük bir oranda kaydırsın. Bu oran, gradyan inişindeki **öğrenme oranının** (**learning rate**) karşılığıdır. Her kayma, eski cevapların payını biraz azaltır.

Kod, modeli önce genel metinle 30 tur eğitiyor, sonra alan metniyle 30 tur daha. Bunu iki kez yapıyoruz: bir kez yalnızca alan verisiyle, bir kez de her tura genel verinin yarısını karıştırarak.

```python
import math
import random

genel_metin = """
yüksek bina şehri kapladı . yüksek dağ karla örtüldü .
yüksek bina yıkıldı . yüksek ses komşuyu uyandırdı .
yüksek dağ zor tırmanılır . yüksek bina pahalıdır .
"""

alan_metni = """
yüksek tansiyon kalbi yorar . yüksek ateş çocukta tehlikelidir .
yüksek tansiyon tuzla artar . yüksek tansiyon ilaçla düşer .
yüksek ateş ilaçla düşer . yüksek şeker damarı bozar .
"""

def ciftler(metin):
    kelimeler = metin.split()
    return list(zip(kelimeler, kelimeler[1:]))

def egit(model, cift_listesi, ogrenme_orani):
    for onceki, sonraki in cift_listesi:
        dagilim = model.setdefault(onceki, {})
        for k in dagilim:
            dagilim[k] *= 1 - ogrenme_orani             # eski cevapların payı küçülür
        dagilim[sonraki] = dagilim.get(sonraki, 0) + ogrenme_orani

def ortalama_kayip(model, cift_listesi):
    toplam = 0
    for onceki, sonraki in cift_listesi:
        p = model.get(onceki, {}).get(sonraki, 0)
        toplam += -math.log(max(p, 1e-6))               # p = 0 ise log tanımsız olur
    return toplam / len(cift_listesi)

def yuksek_sonrasi(model):
    dagilim = model["yüksek"]
    en_iyi = sorted(dagilim.items(), key=lambda x: -x[1])[:4]
    return {k: round(v, 2) for k, v in en_iyi}

genel = ciftler(genel_metin)
alan = ciftler(alan_metni)

def calistir(tekrar_orani):
    rng = random.Random(7)
    model = {}
    for _ in range(30):                                 # ön eğitim
        karisik = genel[:]
        rng.shuffle(karisik)
        egit(model, karisik, 0.05)
    print("  ön eğitim sonu  :", yuksek_sonrasi(model),
          "genel kayıp", round(ortalama_kayip(model, genel), 2))
    for _ in range(30):                                 # sürdürülen ön eğitim
        tekrar = rng.sample(genel, int(len(genel) * tekrar_orani))
        karisik = alan + tekrar
        rng.shuffle(karisik)
        egit(model, karisik, 0.05)
    print("  alan eğitimi sonu:", yuksek_sonrasi(model),
          "genel kayıp", round(ortalama_kayip(model, genel), 2),
          "alan kaybı", round(ortalama_kayip(model, alan), 2))

print("tekrar verisi yok:")
calistir(0.0)
print("genel verinin yarısı tekrar ediliyor:")
calistir(0.5)
```

```text
tekrar verisi yok:
  ön eğitim sonu  : {'bina': 0.49, 'dağ': 0.34, 'ses': 0.17} genel kayıp 0.5
  alan eğitimi sonu: {'tansiyon': 0.48, 'ateş': 0.34, 'şeker': 0.17, 'bina': 0.0} genel kayıp 2.55 alan kaybı 0.46
genel verinin yarısı tekrar ediliyor:
  ön eğitim sonu  : {'bina': 0.49, 'dağ': 0.34, 'ses': 0.17} genel kayıp 0.5
  alan eğitimi sonu: {'tansiyon': 0.35, 'ateş': 0.27, 'bina': 0.17, 'şeker': 0.11} genel kayıp 0.79 alan kaybı 0.52
```

`egit` fonksiyonu her (önceki, sonraki) çiftinde iki şey yapar: o kelimeden sonra gelen bütün eski cevapların olasılığını %5 küçültür, doğru cevabın olasılığına 0.05 ekler. Toplam olasılık her zaman 1'de kalır. `ortalama_kayip`, ön eğitim sayfasındaki kaybın aynısıdır: doğru kelimeye verilen olasılığın negatif logaritmasının ortalaması. Model bir kelimeye hiç olasılık vermiyorsa logaritma tanımsız olacağı için çok küçük bir sayı (`1e-6`) kullanılır. `random.Random(7)` her çalıştırmada aynı karıştırmayı üretir, böylece sonuçlar tekrarlanabilir.

Sonuçları okuyalım:

- **İki deneyde de ön eğitim aynı**: "yüksek"ten sonra bina 0.49, dağ 0.34, ses 0.17. Genel metindeki kayıp 0.5.
- **Tekrar verisi yokken**, alan eğitimi bitince "bina"nın olasılığı 0.0'a düşüyor. Model "yüksek bina" kalıbını tamamen unuttu. Genel metindeki kayıp 0.5'ten 2.55'e, yani beş katına çıkıyor. Alan metnini ise iyi öğrendi: alan kaybı 0.46.
- **Genel verinin yarısı tekrar edildiğinde**, "bina" 0.17 ile hala listede. Genel kayıp yalnızca 0.79'a çıkıyor. Bunun bedeli küçük: alan kaybı 0.46 yerine 0.52.

<LlmContinuedPretrainingReplayDiagram />

Bu oyuncak sonuç, gerçek modellerde görülen tabloyla aynı yöndedir: yeni veriyle eğitim eskiyi aşındırır, eski veriden bir miktar karıştırmak aşınmayı büyük ölçüde engeller ve karşılığında yeni alanda biraz daha yavaş ilerlersiniz.

::: warning Yalnızca yeni alanı ölçmek yanıltır
Sürdürülen ön eğitimden sonra yalnızca hedef alandaki başarıya bakarsanız, model her zaman daha iyi görünür. Oysa modelin genel yetenekleri, örneğin talimat anlama, matematik ya da başka dillerdeki başarısı, sessizce düşmüş olabilir. Eğitimden önce ve sonra hem alan testlerini hem de genel [kıyaslama testlerini](./model-evaluation) çalıştırın. İki tarafı birlikte izlemeden "model iyileşti" demeyin.
:::

::: tip Akılda tutun
Bir modeli yeni veriyle eğitmek, aynı parametrelerde duran eski bilgiyi aşındırır. Bu aşınmaya yıkıcı unutma denir ve sürdürülen ön eğitimin en büyük riskidir.
:::

## Unutmayı azaltmanın yolları

### Tekrar verisi

Yukarıdaki örnekte gördüğünüz yöntemin adı **tekrar** (**replay**) ya da **prova** (**rehearsal**) yöntemidir. Yeni verinin içine eski veriden bir miktar karıştırılır. Model eski kalıpları ara ara yeniden gördüğü için onları korumak zorunda kalır. Code Llama'daki %7'lik genel doğal dil payı tam olarak budur. Aynı makale, talimat izleyen Code Llama - Instruct sürümünün eğitimine de kod ve doğal dil tekrar verisi eklendiğini söyler.

Bu yöntemin işe yaramasının sebebi basittir: model hangi veriyi görürse onda iyi olmaya çalışır. Eski veri karışımdan tamamen çıkarsa, onda iyi olmak için hiçbir baskı kalmaz. Eski verinin tamamına erişiminiz yoksa (çoğu açık ağırlıklı modelin ön eğitim verisi yayımlanmaz) benzer nitelikte genel bir derlem kullanabilirsiniz.

### Öğrenme oranını yeniden ısıtmak ve soğutmak

Ön eğitimde öğrenme oranı sabit değildir. Genellikle başta küçükten başlayıp yükselir. Bu kısma **ısınma** (**warmup**) denir. Sonra eğitimin sonuna doğru yavaşça azalır. Bu kısma **azalma** (**decay**) denir. Eğitim bittiğinde öğrenme oranı çok küçüktür.

Sürdürülen ön eğitimde öğrenme oranını o çok küçük değerde bırakırsanız model yeni veriyi çok yavaş öğrenir. Hemen büyük bir değere çıkarırsanız parametreleri sert biçimde sarsar ve unutmayı hızlandırırsınız. Ibrahim ve arkadaşlarının 2024'te yayımladığı çalışma bu dengeyi inceledi. Önerdikleri basit tarif üç parçadan oluşur: öğrenme oranını yeniden ısıtmak (**re-warming**), sonra yeniden azaltmak (**re-decaying**) ve eski veriden bir kısmını tekrar etmek. Çalışmaya göre bu üçlü, 405 milyon ve 10 milyar parametreli modellerde, bütün veriyle sıfırdan yeniden eğitimin sonuçlarına hesaplamanın yalnızca bir kısmıyla ulaştı. Denedikleri dağılım değişimlerinden biri, İngilizce bir modeli Almancaya uyarlamaktı.

### Diğer yöntemler

Unutmaya karşı önerilmiş başka yöntemler de vardır. Bunlardan bilineni Kirkpatrick ve arkadaşlarının 2017'de önerdiği **elastik ağırlık sağlamlaştırma** (**elastic weight consolidation**, **EWC**) yöntemidir; eski görev için önemli olan parametrelerin değişmesini zorlaştırır. Bir başka seçenek, modelin parametrelerinin çoğunu dondurup yalnızca küçük ek parçalar eğiten LoRA gibi **parametre verimli ince ayar** (**PEFT**) yöntemleridir; bunlar ileriki bir bölümde ayrıntılı anlatılacak.

::: tip Akılda tutun
Unutmaya karşı en basit ve en etkili ilaç, eski veriden bir miktarını yeni verinin içine karıştırmaktır. Öğrenme oranını dikkatle yeniden ısıtıp soğutmak da gerekir.
:::

## Sık yapılan hatalar

::: warning Çok az veriyle çok uzun eğitim
Sürdürülen ön eğitim yine de bir ön eğitimdir ve çok sayıda token ister. Birkaç megabaytlık şirket belgesiyle bir modeli defalarca eğitirseniz model bu belgeleri ezberler, genellemez. Az veriniz varsa önce [göreve uyarlanmış ön eğitim](./task-adaptive-pretraining) gibi hafif yöntemlere ya da doğrudan [denetimli ince ayara](./supervised-fine-tuning) bakın. Modelin yalnızca belgelerinizdeki bilgiye erişmesi gerekiyorsa, eğitim yerine belgeleri prompt'a eklemek çoğu zaman daha ucuz ve daha güvenlidir.
:::

::: warning Talimat modeline ön eğitim yapmak
Sürdürülen ön eğitimi bir sohbet modeline uygularsanız, model ham metin üzerinde eğitildiği için talimat izleme ve sohbet becerilerini kısmen kaybedebilir. Bu da bir unutma türüdür. Bu yüzden yaygın sıra, taban modelle başlamak, sürdürülen ön eğitimi yapmak ve talimat ayarını en sona bırakmaktır. Code Llama'da da talimat izleyen sürüm, kod üzerine sürdürülen ön eğitimden sonra ayrıca eğitildi.
:::

::: danger Alan verisindeki kişisel bilgiler
Sürdürülen ön eğitim için en değerli veriler çoğu zaman en hassas verilerdir: hasta kayıtları, müşteri yazışmaları, iç yazışmalar. Model bu metinleri ezberleyip daha sonra bir çıktıda tekrar edebilir. Eğitimden önce kişisel bilgileri ayıklayın ya da anonimleştirin, ve verinin bu amaçla kullanılmasına yasal izniniz olduğundan emin olun.
:::

::: danger Taban modelin lisansı türev modeli de bağlar
Açık ağırlıklı bir modelin üzerine eğitim yaptığınızda ortaya çıkan model, çoğu zaman özgün modelin lisansına tabidir. Bazı lisanslar ticari kullanım, kullanıcı sayısı ya da model adı için koşullar koyar. Eğitime başlamadan önce taban modelin lisans metnini okuyun. Açık ve kapalı ağırlıklı modellerin farkı [Açık ağırlıklı modeller](./open-weight-models) konusunda anlatılır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sürdürülen ön eğitim | Continued pretraining | Ön eğitimi bitmiş bir modelin yeni etiketsiz metinle aynı yöntemle eğitilmeye devam etmesi. |
| Sürekli ön eğitim | Continual pretraining | Modelin zaman içinde gelen yeni verilerle tekrar tekrar ön eğitimden geçirilmesi. |
| Alana uyarlanmış ön eğitim | Domain-adaptive pretraining (DAPT) | Belirli bir alanın metinleriyle sürdürülen ön eğitim. |
| Göreve uyarlanmış ön eğitim | Task-adaptive pretraining (TAPT) | Hedef görevin etiketsiz metniyle sürdürülen ön eğitim. |
| Bigram modeli | Bigram model | Sonraki kelimeyi yalnızca bir önceki kelimeye bakarak tahmin eden model. |
| Yıkıcı unutma | Catastrophic forgetting | Yeni veriyle eğitimin eski bilgiyi büyük ölçüde silmesi. |
| Tekrar / prova | Replay / rehearsal | Yeni verinin içine eski veriden bir miktar karıştırma. |
| Öğrenme oranı | Learning rate | Her eğitim adımında parametrelerin ne kadar değiştirileceği. |
| Isınma | Warmup | Öğrenme oranını eğitimin başında küçükten yükseltme. |
| Azalma | Decay | Öğrenme oranını eğitimin sonuna doğru düşürme. |
| Elastik ağırlık sağlamlaştırma | Elastic weight consolidation (EWC) | Eski görev için önemli parametrelerin değişmesini zorlaştıran yöntem. |
| Parametre verimli ince ayar | Parameter-efficient fine-tuning (PEFT) | Parametrelerin çoğunu dondurup küçük ek parçalar eğiten yöntemler (ör. LoRA). |

## Özet

::: tip Özet
- Sürdürülen ön eğitim, hazır bir modelin ön eğitimine yeni etiketsiz metinle aynı yöntemle devam etmektir. Eğitim hattında ön eğitimle talimat ayarı arasında durur.
- Sıfırdan eğitime göre çok daha ucuzdur ve daha az veri ister, çünkü model dilin genel kalıplarını zaten bilir. Code Llama'da Llama 2'den başlamak, aynı bütçede koddan sıfırdan eğitimi geçti.
- Yaygın kullanımlar yeni bir alan, yeni bir dil, güncel bilgi ve daha uzun bağlamdır. Alan ya da görev metniyle yapılan türlerine DAPT ve TAPT denir.
- Eğitim, modelin olasılıklarını yeni metnin istatistiklerine doğru kaydırır. Yeni kalıplar olasılık kazanırken eskileri kaybeder.
- En büyük risk yıkıcı unutmadır: model eski verideki başarısını kaybeder. Eski veriden bir miktar tekrar etmek ve öğrenme oranını dikkatle yeniden ısıtıp azaltmak bunu büyük ölçüde engeller.
- Başarıyı hem hedef alanda hem genel testlerde ölçün. Hassas alan verisini temizleyin ve taban modelin lisansını kontrol edin.
:::

## Kaynaklar

- [Gururangan ve ark. (2020): Don't Stop Pretraining: Adapt Language Models to Domains and Tasks](https://arxiv.org/abs/2004.10964)
- [Rozière ve ark. (2023): Code Llama: Open Foundation Models for Code](https://arxiv.org/abs/2308.12950)
- [Ibrahim ve ark. (2024): Simple and Scalable Strategies to Continually Pre-train Large Language Models](https://arxiv.org/abs/2403.08763)
- [Llama Team, Meta (2024): The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- [Wikipedia: Catastrophic interference](https://en.wikipedia.org/wiki/Catastrophic_interference)
