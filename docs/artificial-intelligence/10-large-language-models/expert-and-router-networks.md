---
title: Uzman ve yönlendirici ağlar (Expert and Router Networks)
description: MoE katmanındaki uzman ağların yapısı, yönlendiricinin puanları nasıl hesapladığı, softmax ve top-k seçimi, k değerinin seçimi, gürültülü kapı, Python ile yönlendirici simülasyonu, yük dengeleme kaybı, uzman kapasitesi ve düşen token'lar, yardımcı kayıpsız dengeleme, yönlendirici kararlılığı ve uzmanların gerçekte ne öğrendiği.
---

# Uzman ve yönlendirici ağlar (Expert and Router Networks)

[Uzman karışımı](./mixture-of-experts) konusunda bir MoE katmanının iki parçadan oluştuğunu gördünüz: birçok uzman ve her token için bunlardan birkaçını seçen bir yönlendirici. Bu sayfada iki parçanın içine bakıyoruz. Bir uzmanın içinde ne olduğunu, yönlendiricinin puanları nasıl hesapladığını, uzmanların neden eşit iş alması gerektiğini ve bunun nasıl sağlandığını Python ile bir yönlendirici simülasyonu yazarak göreceksiniz.

::: info Bu konuda
- Bir uzmanın içi: küçük bir ileri beslemeli ağ
- Yönlendiricinin hesabı: puan, softmax, top-k ve yeniden ölçekleme
- k kaç olmalı? Top-1, top-2 ve "256'dan 8"
- Gürültülü top-k kapı
- Python ile yönlendirici simülasyonu: uzman başına token sayıları
- Yük dengeleme kaybı ve uzman kapasitesi
- Yardımcı kayıp kullanmadan dengeleme
- Yönlendiricinin kararlılığı ve uzmanların gerçekte ne öğrendiği
:::

## Bir uzmanın içi

MoE katmanındaki her uzman, aslında sıradan bir ileri beslemeli ağdır (**feed-forward network**, kısaca **FFN**). Yoğun bir modelde her katmanda bir tane FFN bulunur. MoE modelinde ise aynı biçimde ama farklı sayılarla dolu birçok FFN yan yana durur. Shazeer ve arkadaşlarının 2017 makalesi de uzmanları böyle tanımlar: mimarisi aynı, parametreleri ayrı ileri beslemeli ağlar.

Bir FFN, token vektörünü üç adımda işler:

1. **Genişletme.** Vektör, büyük bir sayı tablosuyla (matrisle) çarpılarak daha uzun bir vektöre çevrilir. Matris çarpımı, vektördeki her sayının tablodaki sayılarla çarpılıp toplanmasıdır; ayrıntısı ilerideki bir bölümde anlatılacak.
2. **Doğrusal olmayan dönüşüm.** Uzun vektördeki sayılar bir fonksiyondan geçirilir. Bu adım, ağın basit oranlarla anlatılamayan ilişkileri öğrenmesini sağlar.
3. **Daraltma.** Vektör başka bir matrisle çarpılarak eski uzunluğuna döner.

Mixtral 8x7B'nin ayar dosyasındaki sayılarla somutlaştıralım. Token vektörü 4096 sayıdan oluşur (gizli boyut), FFN'in ara boyutu 14336'dır. Mixtral'ın FFN'i üç matris kullanır: ikisi genişletme, biri daraltma için. Bir uzmanın bir katmandaki parametre sayısı:

> 3 × 4096 × 14336 = 176.160.768, yani yaklaşık 176 milyon

Mixtral'da her katmanda 8 uzman ve 32 katman olduğuna göre, yalnızca uzmanlar 8 × 32 × 176 milyon ≈ 45 milyar parametre tutar. Modelin 46,7 milyarlık toplamının neredeyse tamamı budur. Bu hesap [Seyrek ve yoğun modeller](./sparse-and-dense-models) konusunda Python ile yapılıyor.

DeepSeek-V3 başka bir yol seçer: daha çok ama daha küçük uzman. Her MoE katmanında 256 yönlendirilen uzman vardır ve her birinin ara boyutu yalnızca 2048'dir. Bir uzman 3 × 7168 × 2048 ≈ 44 milyon parametre tutar. DeepSeekMoE makalesi bu yaklaşıma ince taneli uzman bölme (**fine-grained expert segmentation**) der: büyük uzmanları küçük parçalara bölüp her token'a daha çok sayıda küçük uzman vermek, uzmanların daha esnek biçimde bir araya gelmesini sağlar. Ayrıntısı [DeepSeek mimarisi](./deepseek-architecture) konusunda.

::: tip Akılda tutun
Bir uzman, yoğun modeldeki FFN ile aynı yapıda bir ağdır. Uzmanların biçimi aynıdır, içlerindeki sayılar farklıdır. Modelin parametrelerinin çoğu uzmanlarda durur.
:::

## Yönlendiricinin hesabı

Yönlendirici, uzmanlara kıyasla minicik bir ağdır. Mixtral'da yönlendirici tek bir matristir: gizli boyut × uzman sayısı, yani 4096 × 8 = 32.768 parametre. Bir uzmanın 176 milyonluk parametresinin yanında bu, devede kulak kalır.

Bir token geldiğinde yönlendirici dört adım izler.

**1. Puan.** Token vektörü, yönlendirici matrisiyle çarpılır. Sonuç, her uzman için bir sayıdır. Her uzmanın yönlendiricide kendine ait bir "profil vektörü" vardır; puan, token vektörünün bu profile ne kadar benzediğini ölçer. Benzerlik ne kadar yüksekse puan o kadar büyüktür. Bu ham puanlara logit de denir; ayrıntısı [Logit değerleri](./logits) konusunda.

**2. Softmax.** Puanlar softmax fonksiyonuyla olasılıklara çevrilir: hepsi 0 ile 1 arasında olur ve toplamları 1 eder. Büyük puan büyük olasılığa, küçük puan küçük olasılığa dönüşür. Ayrıntısı [Softmax olasılıkları](./softmax) konusunda.

**3. Top-k seçimi.** En yüksek olasılıklı k uzman seçilir. Diğerleri bu token için çalışmaz.

**4. Yeniden ölçekleme.** Seçilen uzmanların olasılıkları kendi toplamlarına bölünür, böylece toplamları yine 1 olur. Bu sayılar, uzman çıktılarının ağırlıklı toplamında kullanılır.

<LlmRouterTopkDiagram />

Şekildeki örnekte U2'nin olasılığı 0,497, U5'inki 0,247'dir. İkisinin toplamı 0,744'tür. Yeniden ölçekleme sonrası U2'nin ağırlığı 0,497 / 0,744 ≈ 0,67, U5'inki ≈ 0,33 olur. Katmanın çıktısı 0,67 × (U2'nin çıktısı) + 0,33 × (U5'in çıktısı) olur.

Mixtral makalesi aynı işlemi tek satırda yazar: G(x) = Softmax(TopK(x · Wg)). Burada x token vektörü, Wg yönlendirici matrisi, TopK ise en büyük k puanı tutup diğerlerini eksi sonsuz yapan işlemdir. Eksi sonsuzun softmax'taki karşılığı 0'dır. Yani bu formülde önce top-k seçilir, sonra softmax yalnızca seçilenlere uygulanır. Sonuç, yukarıdaki "önce softmax, sonra seç ve yeniden ölçekle" yoluyla aynıdır: iki yol da seçilen uzmanlara, puanlarının üsleriyle orantılı ağırlıklar verir.

::: warning Top-k yönlendirme, top-k örneklemeyle karıştırılmamalı
Aynı "top-k" adı iki farklı yerde geçer. [Top-k örnekleme](./top-k-sampling), model metin üretirken bir sonraki token'ı en olası k aday arasından seçmektir ve modelin **çıktısında** çalışır. Top-k yönlendirme ise modelin **içinde**, her katmanda, her token için hangi k uzmanın çalışacağını seçer. Biri hangi kelimenin yazılacağını, diğeri hangi parametrelerin kullanılacağını belirler.
:::

::: tip Akılda tutun
Yönlendirici = küçük bir matris. Puanları hesaplar, softmax ile olasılığa çevirir, en iyi k uzmanı seçer ve ağırlıklarını toplamları 1 olacak şekilde yeniden ölçekler.
:::

## k kaç olmalı?

Farklı modeller farklı k değerleri seçmiştir:

| Model | Yıl | Uzman sayısı (katman başına) | Token başına seçilen |
| --- | --- | --- | --- |
| Shazeer ve ark., dil modeli | 2017 | Binlerce | 4 (düz MoE) |
| GShard | 2020 | Değişken | En fazla 2 |
| Switch Transformer | 2021 | 2048'e kadar | 1 |
| Mixtral 8x7B | 2023 | 8 | 2 |
| DeepSeek-V3 | 2024 | 256 yönlendirilen + 1 ortak | 8 + ortak uzman |

k büyüdükçe her token daha çok uzmanın görüşünü alır, ama işlem ve GPU'lar arası iletişim de artar. Switch Transformer'ın yazarları k = 1'i savunur: yönlendirme hesabı azalır, her uzmanın hazırlaması gereken yer (kapasite) yarıya iner ve iletişim sadeleşir. Bildirdiklerine göre bu sadeleştirme kaliteyi korur.

DeepSeek-V3 ise öbür uca gider: uzmanları küçültür ve token başına 8 tane seçer. Böylece aynı işlem bütçesiyle uzmanların çok daha fazla farklı birleşimi mümkün olur. Ayrıca bir **ortak uzman** (**shared expert**) her token'da yönlendirici sormadan çalışır. DeepSeekMoE makalesine göre ortak uzmanlar herkesin ihtiyaç duyduğu ortak bilgiyi üstlenir; böylece yönlendirilen uzmanlar aynı ortak bilgiyi tekrar tekrar öğrenmek zorunda kalmaz.

## Gürültülü top-k kapı

Shazeer ve arkadaşları, puanlara rastgele bir gürültü ekledi. Formülleri şöyledir:

> H(x)ᵢ = (x · Wg)ᵢ + StandardNormal() · Softplus((x · Wnoise)ᵢ)
>
> G(x) = Softmax(KeepTopK(H(x), k))

İlk satırda her uzmanın puanına, normal dağılımdan çekilmiş rastgele bir sayı eklenir. Gürültünün büyüklüğü de öğrenilen ikinci bir matrisle (Wnoise) ayarlanır; Softplus yalnızca bu büyüklüğün pozitif kalmasını sağlar. İkinci satır, bildiğiniz top-k ve softmax'tır.

Gürültünün amacı, birbirine yakın puanlı uzmanlar arasında seçimin bazen değişmesini sağlamaktır. Böylece eğitimin başında bir uzman birazcık önde diye hep onun seçilmesi engellenir ve geride kalan uzmanlar da örnek görme şansı bulur. Bu, sonraki bölümdeki dengeleme sorununa karşı ilk önlemlerden biridir.

## Python ile yönlendirici simülasyonu

Şimdi bir yönlendiricinin 1000 token'ı 8 uzmana nasıl dağıttığını simüle edelim. Gerçek bir modelin puanları yerine uydurma puanlar kullanıyoruz: her uzmanın sabit bir **eğilimi** var, her token'da buna rastgele bir sayı ekleniyor. İki senaryoyu karşılaştıracağız:

- **Dengeli:** Bütün uzmanların eğilimi 0. Hiçbir uzman ayrıcalıklı değil.
- **Eğilimli:** U1'in eğilimi +1,5, U8'inki −1,5. Bu, eğitimin başında bazı uzmanların biraz öne geçtiği durumu taklit ediyor.

Program her token için softmax ve top-2 seçimini yapar, her uzmanın kaç token aldığını sayar ve iki ölçü hesaplar: bir dengeleme kaybı ve kapasiteyi aşan atama sayısı. Bu iki ölçüyü kodun ardından açıklayacağız. Bütün sayılar örnek amaçlıdır; `random.Random(42)` sayesinde çıktı her çalıştırmada aynıdır.

```python
import math
import random
from collections import Counter

uzman_sayisi = 8
k = 2
token_sayisi = 1000


def softmax(puanlar):
    en_buyuk = max(puanlar)
    usler = [math.exp(p - en_buyuk) for p in puanlar]
    toplam = sum(usler)
    return [u / toplam for u in usler]


def en_iyi_k(olasiliklar, k):
    return sorted(range(len(olasiliklar)), key=lambda i: olasiliklar[i], reverse=True)[:k]


def yonlendir(egilimler, tohum):
    rng = random.Random(tohum)
    sayim = Counter()                         # uzman başına atanan token sayısı
    olasilik_toplami = [0.0] * uzman_sayisi   # uzman başına olasılıkların toplamı
    for _ in range(token_sayisi):
        puanlar = [e + rng.gauss(0, 1) for e in egilimler]
        olasiliklar = softmax(puanlar)
        for i in en_iyi_k(olasiliklar, k):
            sayim[i] += 1
        for i, p in enumerate(olasiliklar):
            olasilik_toplami[i] += p
    return sayim, olasilik_toplami


def dengeleme_kaybi(sayim, olasilik_toplami):
    f = [sayim[i] / (token_sayisi * k) for i in range(uzman_sayisi)]   # iş payı
    p = [t / token_sayisi for t in olasilik_toplami]                   # ortalama olasılık
    return uzman_sayisi * sum(fi * pi for fi, pi in zip(f, p))


def dusen_token(sayim, kapasite):
    return sum(max(0, sayim[i] - kapasite) for i in range(uzman_sayisi))


kapasite = int(1.25 * token_sayisi * k / uzman_sayisi)
print("uzman başına kapasite:", kapasite)

senaryolar = {
    "dengeli": [0.0] * uzman_sayisi,
    "eğilimli": [1.5, 1.0, 0.5, 0.0, 0.0, -0.5, -1.0, -1.5],
}

for ad, egilimler in senaryolar.items():
    sayim, olasilik_toplami = yonlendir(egilimler, tohum=42)
    print(ad)
    print("  uzman başına token:", [sayim[i] for i in range(uzman_sayisi)])
    print("  dengeleme kaybı:", round(dengeleme_kaybi(sayim, olasilik_toplami), 3))
    print("  kapasiteyi aşan atama:", dusen_token(sayim, kapasite))
```

Çıktı:

```text
uzman başına kapasite: 312
dengeli
  uzman başına token: [238, 233, 238, 254, 256, 252, 260, 269]
  dengeleme kaybı: 1.001
  kapasiteyi aşan atama: 0
eğilimli
  uzman başına token: [732, 529, 314, 159, 162, 65, 29, 10]
  dengeleme kaybı: 1.739
  kapasiteyi aşan atama: 639
```

<LlmRouterLoadBalanceDiagram />

Ne oldu?

- 1000 token'ın her biri 2 uzmana gittiği için toplam 2000 atama yapıldı. Tam eşit bir dağılımda her uzman 250 atama alırdı.
- **Dengeli** senaryoda sayılar 233 ile 269 arasında. Rastgelelik yüzünden tam 250 değil, ama hepsi yakın.
- **Eğilimli** senaryoda tablo bambaşka: U1 732 atama aldı, yani token'ların yüzde 73'ü U1'den geçti. U8 ise yalnızca 10 atama aldı. Eğilimler arasındaki fark yalnızca 1,5 puandı, ama softmax ve top-2 seçimi bu küçük farkı büyük bir dengesizliğe çevirdi.
- U8 gibi bir uzman eğitim sırasında neredeyse hiç örnek görmezse hiç gelişmez. U1 ise her şeyi yapmaya çalışan aşırı yüklü bir uzmana dönüşür. Model, parametrelerinin büyük kısmını boşa harcamış olur.

::: tip Akılda tutun
Yönlendiricinin puanlarındaki küçük farklar, softmax ve top-k seçimiyle büyük yük farklarına dönüşür. Bir şey yapılmazsa birkaç uzman bütün işi alır.
:::

## Yük dengeleme kaybı

Dengesizliği düzeltmenin en yaygın yolu, eğitime bir ceza eklemektir. Bunu anlamak için önce **kayıp** (**loss**) kavramına kısaca bakalım. Bir model eğitilirken her adımda ne kadar yanıldığı tek bir sayıyla ölçülür; bu sayıya kayıp denir. Eğitim, parametreleri kaybı azaltacak yönde azar azar değiştirir. Bir öğrencinin sınavdaki hata puanı gibi düşünebilirsiniz: öğrenci hata puanını düşürmeye çalışır. Kayıp ve eğitimin işleyişi ilerideki bir bölümde ayrıntılı anlatılacak.

Ana kayıp, modelin bir sonraki token'ı ne kadar iyi tahmin ettiğini ölçer ([Sonraki token tahmini](./next-token-prediction)). MoE modellerinde buna ikinci, küçük bir kayıp eklenir: **yardımcı yük dengeleme kaybı** (**auxiliary load-balancing loss**). Bu kayıp, uzmanlar dengesiz kullanıldıkça büyür. Eğitim toplam kaybı azaltmaya çalıştığı için yönlendirici, dengeli dağıtım yönünde de itilir.

Switch Transformer makalesindeki formül şöyledir:

> kayıp = α · N · Σ fᵢ · Pᵢ

- N uzman sayısıdır.
- fᵢ, i'nci uzmana giden token'ların oranıdır (iş payı).
- Pᵢ, yönlendiricinin i'nci uzmana verdiği ortalama olasılıktır.
- α, bu kaybın ana kayba göre ne kadar önemseneceğini belirleyen küçük bir katsayıdır. Switch makalesinde α = 0,01'dir. Mixtral'ın Hugging Face'teki ayar dosyasında ise `router_aux_loss_coef` değeri 0,02'dir.

Toplam Σ fᵢ · Pᵢ, hem çok token alan hem de yüksek olasılık verilen uzmanlarda büyür. Her şey eşit dağıldığında fᵢ ve Pᵢ'nin hepsi 1/N olur ve N · Σ fᵢ · Pᵢ tam olarak 1 eder. Dengesizlik arttıkça bu değer 1'in üstüne çıkar. Simülasyondaki `dengeleme_kaybi` fonksiyonu α'sız halini hesaplıyor: dengeli senaryoda 1,001, eğilimlide 1,739. Top-2 yönlendirmede iş payını bulmak için atama sayılarını 2000'e (token sayısı × k) böldük.

Shazeer ve arkadaşları 2017'de benzer bir amaçla iki kayıp kullanmıştı: uzmanların aldığı toplam olasılığın eşitliğini ölçen önem kaybı (**importance loss**) ve aldıkları örnek sayısının eşitliğini ölçen yük kaybı (**load loss**). İkisi de dağılımın ne kadar dalgalandığını ölçen bir istatistiğin (değişim katsayısının) karesine dayanır.

::: warning Dengeleme kaybını çok büyütmek de zararlıdır
α çok büyük seçilirse model, iyi tahmin yapmak yerine uzmanları eşit kullanmayı öğrenmeye odaklanır. Yönlendirici token'ları "en uygun uzmana" değil "en boş uzmana" göndermeye başlar ve kalite düşer. Bu yüzden α, ana kaybın yanında küçük kalacak şekilde seçilir. DeepSeek-V3'ün yardımcı kayıp kullanmayan yöntemi de bu gerilimden doğmuştur.
:::

## Uzman kapasitesi ve düşen token'lar

Uzmanlar farklı GPU'larda çalıştığında, her uzmanın bir adımda en fazla kaç token işleyeceği önceden belirlenir. Buna **uzman kapasitesi** (**expert capacity**) denir. GPU'larda işler sabit boyutlu tablolarla daha verimli yürüdüğü için bu sınır gereklidir. Switch Transformer'daki tanım:

> kapasite = (batch'teki token sayısı / uzman sayısı) × kapasite çarpanı

Kapasite çarpanı (**capacity factor**) 1'den biraz büyük seçilir, böylece dağılımdaki küçük dalgalanmalara yer kalır. Hugging Face'in özetine göre top-2 yönlendirme ve 1,25 civarında bir kapasite çarpanı yaygın bir başlangıç noktasıdır. Simülasyonumuzda da top-2 için toplam atamayı (1000 × 2) kullanarak kapasiteyi 1,25 × 2000 / 8 ≈ 312 bulduk.

Bir uzmana kapasitesinden fazla token gelirse ne olur? Switch makalesine göre fazlalık token'lar o katmanın uzman hesabını atlar ve artık bağlantı (**residual connection**) üzerinden bir sonraki katmana olduğu gibi geçer. Artık bağlantı, her bloğun girdisini çıktısına ekleyen bir "kestirme yol"dur; ayrıntısı [Model katmanları](./model-layers) konusunda. Bu token'lara **düşen token** (**dropped token**) denir. Eğilimli senaryomuzda 639 atama böyle düşerdi: U1'in 732 atamasından 420'si, U2'nin 529'undan 217'si ve U3'ün 314'ünden 2'si.

Kapasite çarpanı bir ödünleşimdir. Büyük çarpan daha az token düşürür ama daha çok bellek ve iletişim harcar. Küçük çarpan verimlidir ama dengesiz bir yönlendiricide birçok token'ın uzman hesabını kaçırmasına yol açar. DeepSeek-V2 bu konuda bir orta yol izledi: eğitimde cihaz başına kapasiteyi aşan, yönlendirici puanı en düşük token'ları düşürdü, ama değerlendirme sırasında hiç token düşürmedi.

::: tip Akılda tutun
Kapasite, bir uzmanın bir adımda işleyebileceği en fazla token sayısıdır. Kapasiteyi aşan token'lar o katmanın uzmanlarını atlar. İyi dengelenmiş bir yönlendirici, düşen token sayısını da azaltır.
:::

## Yardımcı kayıp kullanmadan dengeleme

DeepSeek-V3 dengeyi başka bir yoldan kurar. Her uzmanın yönlendirici puanına, yalnızca **seçim** sırasında kullanılan bir sapma (**bias**) eklenir. Her eğitim adımından sonra, fazla yüklenen uzmanın sapması biraz azaltılır, az yüklenenin sapması biraz artırılır. Uzman çıktılarının ağırlığı ise sapmasız, asıl puandan hesaplanır. Böylece ana kayba bir ceza terimi eklemeden yük dengelenir. DeepSeek-V3 teknik raporu, aşırı dengesizliği önlemek için yalnızca çok küçük katsayılı (α = 0,0001) bir dizi içi dengeleme kaybı daha kullandığını belirtir. Yöntemin Python simülasyonu [DeepSeek mimarisi](./deepseek-architecture) konusunda.

## Yönlendiricinin kararlılığı

Yönlendirici küçük bir ağdır ama eğitimin kararlılığını büyük ölçüde etkiler. Bir uzmanın puanı aşırı büyürse softmax neredeyse bütün olasılığı ona verir ve küçük bir değişiklik yönlendirmeyi tamamen değiştirebilir. İki önlem öne çıkar:

- **Seçici hassasiyet.** Modelin büyük kısmı daha az bitle temsil edilen sayılarla (örneğin bfloat16) eğitilirken, Switch Transformer yönlendiricinin hesabını daha hassas float32 sayılarla yapar. Sayı hassasiyeti [Karma hassasiyetli eğitim](./mixed-precision-training) konusunda.
- **Yönlendirici z-kaybı** (**router z-loss**). Hugging Face'in özetine göre ST-MoE çalışmasında önerilen bu ek kayıp, yönlendiriciye giren puanların aşırı büyümesini cezalandırır.

Ani kayıp sıçramaları ve eğitimin bozulması gibi genel sorunlar [Eğitim kararlılığı](./training-stability) konusunda anlatılıyor.

## Uzmanlar gerçekte ne öğrenir?

Yönlendiriciye kimse "matematik sorularını 3 numaralı uzmana gönder" demez. Hangi token'ın hangi uzmana gideceği eğitim sırasında kendiliğinden ortaya çıkar. Mixtral makalesindeki analiz, yönlendirmenin konulardan çok sözdizimini izlediğini gösterdi: farklı alanlardaki metinlerde uzman dağılımları birbirine çok benziyordu, ama koddaki girinti token'ları gibi yapısal parçalar tutarlı biçimde aynı uzmanlara gidiyordu. Ardışık token'ların da çoğu zaman aynı uzmana gittiği görüldü.

Bu gözlemin pratik bir sonucu var. Ardışık token'lar aynı uzmana yığılırsa, uzmanları farklı GPU'lara dağıttığınızda bazı GPU'lar aşırı yüklenebilir. Mixtral'ın yazarları bunu da not eder.

::: warning Yönlendirme kararlarını açıklama sanmayın
Bir token'ın 5 numaralı uzmana gitmesi, modelin o token'ı "neden" öyle işlediğini açıklamaz. Uzmanların anlamlı etiketleri yoktur ve bir uzmanın katkısı diğer katmanlardaki binlerce hesaba karışır. Modelleri anlamaya çalışan [açıklanabilir yapay zeka](../03-fundamentals/explainable-ai) için yönlendirme verisi bir ipucu olabilir, ama tek başına bir açıklama değildir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Uzman | Expert | MoE katmanındaki, yoğun modelin FFN'i ile aynı yapıdaki küçük ağ. |
| Yönlendirici | Router | Token vektörünü bir matrisle çarpıp her uzmana puan veren küçük ağ. |
| Kapı fonksiyonu | Gating function | Uzmanlara verilecek ağırlıkları hesaplayan fonksiyon, örneğin Softmax(TopK(x · Wg)). |
| Top-k yönlendirme | Top-k routing | Her token için en yüksek puanlı k uzmanın seçilmesi. |
| Ortak uzman | Shared expert | Yönlendiriciye sorulmadan her token'da çalışan uzman. |
| İnce taneli uzman bölme | Fine-grained expert segmentation | Az sayıda büyük uzman yerine çok sayıda küçük uzman kullanma. |
| Gürültülü top-k kapı | Noisy top-k gating | Seçimden önce puanlara öğrenilen büyüklükte rastgele gürültü ekleme. |
| Yük dengeleme kaybı | Load-balancing loss | Uzmanlar dengesiz kullanıldıkça büyüyen yardımcı kayıp. |
| Uzman kapasitesi | Expert capacity | Bir uzmanın bir adımda işleyebileceği en fazla token sayısı. |
| Kapasite çarpanı | Capacity factor | Eşit paya göre kapasiteye ne kadar pay bırakıldığını belirleyen çarpan. |
| Düşen token | Dropped token | Kapasite dolduğu için uzman hesabını atlayıp artık bağlantıdan geçen token. |
| Yönlendirici z-kaybı | Router z-loss | Yönlendirici puanlarının aşırı büyümesini cezalandıran ek kayıp. |

## Özet

::: tip Özet
- Her uzman, yoğun modeldeki FFN ile aynı yapıda küçük bir ağdır. Mixtral'da bir uzman katman başına yaklaşık 176 milyon parametre tutar; yönlendirici ise yalnızca 32.768 parametrelik bir matristir.
- Yönlendirici token vektöründen her uzman için bir puan hesaplar, softmax ile olasılığa çevirir, en iyi k uzmanı seçer ve ağırlıklarını yeniden ölçekler.
- k değeri modelden modele değişir: Switch Transformer'da 1, Mixtral'da 8 uzmandan 2, DeepSeek-V3'te 256 uzmandan 8 artı bir ortak uzman.
- Puanlardaki küçük farklar büyük yük farklarına dönüşebilir. Simülasyonda 1,5 puanlık eğilim farkı, bir uzmana 732, diğerine 10 atama gitmesine yol açtı.
- Yardımcı dengeleme kaybı (α · N · Σ fᵢ · Pᵢ) eşit dağılımda 1'dir ve dengesizlikle büyür. Kapasite sınırını aşan token'lar uzmanları atlar.
- DeepSeek-V3, ana kayba ceza eklemek yerine seçim puanlarına ayarlanabilir sapmalar ekleyerek dengeyi kurar.
- Uzmanlar konulara göre değil, çoğu zaman sözdizimi ve token türü gibi örüntülere göre ayrışır.
:::

## Kaynaklar

- [Shazeer ve ark. (2017): The Sparsely-Gated Mixture-of-Experts Layer](https://arxiv.org/abs/1701.06538)
- [Fedus, Zoph, Shazeer (2021): Switch Transformers](https://arxiv.org/abs/2101.03961)
- [Jiang ve ark. (2024): Mixtral of Experts](https://arxiv.org/abs/2401.04088)
- [Dai ve ark. (2024): DeepSeekMoE](https://arxiv.org/abs/2401.06066)
- [DeepSeek-AI (2024): DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437)
- [Hugging Face: Mixture of Experts Explained](https://huggingface.co/blog/moe)
