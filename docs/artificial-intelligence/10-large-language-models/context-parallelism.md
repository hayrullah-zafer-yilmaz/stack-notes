---
title: Bağlam paralelliği (Context Parallelism)
description: Uzun bağlamlı eğitimde bellek sorunu, dikkatin sorgu, anahtar ve değerlerle sade bir anlatımı, token'ları bütün katmanlarda GPU'lara bölmek, anahtar-değer bloklarının all-gather ile toplanması ya da Ring Attention ile halkada dolaştırılması (Python simülasyonu), nedensel maskede yük dengesi, DeepSpeed Ulysses, Llama 3'teki 4D paralellik ve sık yapılan hatalar.
---

# Bağlam paralelliği (Context Parallelism)

Bir modeli 128 bin token'lık metinlerle eğitmek istediğinizde, tek bir örneğin ara sonuçları bile bir GPU'nun belleğini doldurabilir. Bağlam paralelliği (**context parallelism**, kısaca **CP**), tek bir uzun örneğin token'larını GPU'lara böler ve bunu modelin bütün katmanlarında yapar. Bu sayfada en zor parçanın, yani dikkat hesabının, token'lar farklı GPU'lardayken nasıl doğru yapıldığını Python ile adım adım göreceksiniz.

::: info Bu konuda
- Uzun bağlam neden belleği zorlar?
- Dikkat: sorgu, anahtar ve değer
- Token'ları bölmek kolay, dikkati bölmek zor
- Birinci yol: anahtar ve değerleri all-gather ile toplamak
- İkinci yol: Ring Attention ve Python simülasyonu
- Nedensel maske ve yük dengesi
- Üçüncü yol: DeepSpeed Ulysses
- 4D paralellik: Llama 3 405B'de bağlam paralelliği
- Sık yapılan hatalar
:::

## Uzun bağlam neden belleği zorlar?

[Bağlam uzunluğu](./context-length), bir modelin tek seferde okuyabildiği en fazla token sayısıdır. Token, modelin metni böldüğü küçük parçadır (Türkçede "belirteç" de denir); İngilizce metinde bir token ortalama bir kelimeden biraz kısadır. 128 bin token (128K), kabaca birkaç yüz sayfalık bir kitap eder. Bir modelin bu kadar uzun metinleri anlayabilmesi için eğitimin bir aşamasında bu uzunlukta örneklerle eğitilmesi gerekir.

Eğitimde ileri geçiş, geri geçişte kullanılmak üzere ara sonuçları, yani **aktivasyonları** saklar. Aktivasyonlar her token için ayrı tutulduğu için dizi uzunluğuyla birlikte büyür. NVIDIA'nın Megatron Core belgeleri bunu açıkça söyler: aktivasyon belleği dizi uzunluğuyla doğrusal olarak artar ve uzun bağlamda bellek yetersizliği hatasına yol açar. Belge, bütün aktivasyonları yeniden hesaplamanın da bir çözüm olduğunu, ama yaklaşık %30 ek süreye mal olduğunu belirtir.

[Veri paralelliği](./data-parallelism) burada işe yaramaz: farklı örnekleri farklı GPU'lara verir, ama tek bir örneğin kendisi bir GPU'ya sığmıyorsa çözüm değildir. [Dizi paralelliği](./sequence-parallelism) yalnızca LayerNorm ve Dropout bölgelerini böler. Bize gereken, tek bir örneğin token'larını modelin **her yerinde** bölmektir. Megatron Core belgelerinin tanımıyla: bağlam paralelliği ağın girdilerini ve bütün aktivasyonları dizi boyutu boyunca böler.

## Dikkat: sorgu, anahtar ve değer

Modelin çoğu işlemi her token için ayrı ayrı yapılır. Bu işlemleri token'lara göre bölmek kolaydır: her GPU kendi token'larını işler. Tek istisna **dikkattir** (**attention**). Dikkatte her token diğer token'lara bakar.

Dikkati bir kütüphane benzetmesiyle anlatalım. Her token üç şey üretir:

- **Sorgu** (**query**, Q): "Ben ne arıyorum?" Kütüphanede aradığınız konu.
- **Anahtar** (**key**, K): "Bende ne var?" Her kitabın sırtındaki etiket.
- **Değer** (**value**, V): "Bakarsan alacağın bilgi." Kitabın içeriği.

Bir token'ın dikkat sonucu şöyle hesaplanır: kendi sorgusu, her token'ın anahtarıyla karşılaştırılıp bir benzerlik puanı bulunur. Puanlar [softmax](./softmax) ile toplamı 1 olan ağırlıklara çevrilir. Sonuç, değerlerin bu ağırlıklarla alınmış ortalamasıdır. Benzer etiketli kitaplar sonuca daha çok katkı verir. Dikkatin ayrıntıları [Dikkat başlıkları](./attention-heads) konusunda ve ilerideki bir bölümde, Transformer mimarisi anlatılırken ele alınacak.

Dil modellerinde bir kural daha vardır: **nedensel maske** (**causal mask**). Her token yalnızca kendisinden önceki token'lara bakabilir, sonrakilere bakamaz. Çünkü model sıradaki token'ı tahmin etmeyi öğrenir ve geleceği görmesi kopya çekmek olur.

## Token'ları bölmek kolay, dikkati bölmek zor

Diziyi dört GPU'ya böldüğümüzü düşünelim: GPU 0 ilk dörtte biri, GPU 1 ikinci dörtte biri alır ve bu böyle gider. Her GPU kendi token'larının sorgularını, anahtarlarını ve değerlerini hesaplar.

Sorun şudur: GPU 1'deki bir token'ın sorgusu, GPU 0'daki token'ların anahtarlarına ve değerlerine de bakmak zorundadır. Megatron Core belgeleri bunu şöyle özetler: her token'ın sorgusu dizinin tamamının anahtar ve değerlerine dikkat etmelidir. Yani anahtar ve değerlerin (kısaca **K/V**) bir şekilde GPU'lar arasında taşınması gerekir. Bunun üç yaygın yolu var.

## Birinci yol: K/V'yi all-gather ile toplamak

En doğrudan yol, dikkat hesabından önce bütün GPU'ların anahtar ve değerlerini **all-gather** ile birleştirmektir. All-gather, her GPU'daki parçaları birleştirip tam veriyi herkese veren iletişim işlemidir. Sonra her GPU, yalnızca kendi token'larının sorgularıyla, ama dizinin tamamının K/V'siyle dikkat hesaplar.

Megatron Core belgelerine göre bağlam paralelliği bu ek all-gather'ı gerektirir; geri geçişte ise K/V'nin gradyanları reduce-scatter ile dağıtılır. Belleği korumak için her GPU ileri geçişten sonra yalnızca kendi K/V parçasını saklar ve geri geçişte yeniden toplar. Belgeye göre bu toplama işlemleri, GPU'ların halka biçiminde dizildiği noktadan noktaya gönderimlerle yapılır.

Meta da Llama 3 eğitiminde all-gather tabanlı bir yöntem seçti. Raporda bunun gerekçesi, farklı türde dikkat maskelerini desteklemenin bu yöntemle daha kolay ve esnek olmasıdır.

Burada bir ayrıntı işi kolaylaştırır. Llama 3 gibi modellerde **gruplanmış sorgu dikkati** (**grouped-query attention**, GQA) kullanılır: birkaç sorgu başlığı aynı anahtar ve değerleri paylaşır, yani K/V, Q'dan çok daha küçüktür. Megatron Core belgeleri, GQA ya da MQA kullanmanın bağlam paralelliğindeki iletişim hacmini azalttığını belirtir.

## İkinci yol: Ring Attention

Hao Liu, Matei Zaharia ve Pieter Abbeel 2023'te **Ring Attention** adlı bir yöntem yayımladı. Fikir, K/V'nin tamamını aynı anda bir GPU'ya toplamamaktır:

1. GPU'lar bir halka oluşturur. Her GPU kendi sorgu bloğunu tutar ve bu blok hiç yerinden kıpırdamaz.
2. Her adımda her GPU, elindeki K/V bloğuyla kendi sorguları için kısmi bir dikkat hesaplar.
3. Aynı anda elindeki K/V bloğunu sağ komşusuna gönderir ve sol komşusundan yenisini alır.
4. GPU sayısı kadar adımdan sonra her sorgu bloğu bütün K/V bloklarını görmüş olur.

Bunun işe yaramasının nedeni, dikkatin blok blok biriktirilebilmesidir. Her sorgu için iki toplam tutulur: ağırlıklı değerlerin toplamı (pay) ve ağırlıkların toplamı (payda). Her yeni K/V bloğu bu iki toplama eklenir. Sonunda pay paydaya bölünür. Toplama sırası sonucu değiştirmez.

Aşağıdaki simülasyon bunu 8 token ve 4 "GPU" ile yapar. Hesabı okunur tutmak için her sorgu, anahtar ve değer tek bir sayı; gerçek modellerde bunlar uzun sayı listeleridir ve benzerlik puanı iki listenin çarpımlarının toplamıdır. Sayılar rastgele ve yalnızca örnek içindir. Bu ilk örnekte nedensel maskeyi kullanmıyoruz; her token bütün token'lara bakıyor:

```python
import math
import random

rng = random.Random(42)
n_token, n_gpu = 8, 4
q = [rng.uniform(-1, 1) for _ in range(n_token)]   # sorgular (query)
k = [rng.uniform(-1, 1) for _ in range(n_token)]   # anahtarlar (key)
v = [rng.uniform(-1, 1) for _ in range(n_token)]   # değerler (value)

def tam_dikkat(i):
    puanlar = [q[i] * k[j] for j in range(n_token)]
    agirliklar = [math.exp(p) for p in puanlar]
    return sum(a * v[j] for j, a in enumerate(agirliklar)) / sum(agirliklar)

# Halka: GPU g, token g*2 ve g*2+1'in sorgularını tutar
blok = n_token // n_gpu
kv_bloklari = [(k[g * blok:(g + 1) * blok], v[g * blok:(g + 1) * blok]) for g in range(n_gpu)]
pay = [[0.0] * blok for _ in range(n_gpu)]      # ağırlıklı değer toplamı
payda = [[0.0] * blok for _ in range(n_gpu)]    # ağırlık toplamı
elimdeki = list(range(n_gpu))                   # GPU g şu an hangi K/V bloğunu tutuyor

for adim in range(n_gpu):
    for g in range(n_gpu):
        kb, vb = kv_bloklari[elimdeki[g]]
        for yerel in range(blok):
            i = g * blok + yerel
            for kj, vj in zip(kb, vb):
                a = math.exp(q[i] * kj)
                pay[g][yerel] += a * vj
                payda[g][yerel] += a
    print(f"adım {adim}: GPU'ların tuttuğu K/V blokları = {elimdeki}")
    elimdeki = [elimdeki[(g - 1) % n_gpu] for g in range(n_gpu)]   # bloklar sağa kayar

halka = [pay[g][y] / payda[g][y] for g in range(n_gpu) for y in range(blok)]
tam = [tam_dikkat(i) for i in range(n_token)]
print("halka:", [round(x, 4) for x in halka])
print("tam  :", [round(x, 4) for x in tam])
print("aynı mı?", all(abs(a - b) < 1e-12 for a, b in zip(halka, tam)))
```

```text
adım 0: GPU'ların tuttuğu K/V blokları = [0, 1, 2, 3]
adım 1: GPU'ların tuttuğu K/V blokları = [3, 0, 1, 2]
adım 2: GPU'ların tuttuğu K/V blokları = [2, 3, 0, 1]
adım 3: GPU'ların tuttuğu K/V blokları = [1, 2, 3, 0]
halka: [-0.1516, 0.0983, 0.0003, 0.0214, -0.1907, -0.1667, -0.2499, 0.0751]
tam  : [-0.1516, 0.0983, 0.0003, 0.0214, -0.1907, -0.1667, -0.2499, 0.0751]
aynı mı? True
```

Kodu parça parça okuyalım:

- `tam_dikkat(i)`, i'nci token için dikkatin tek GPU'daki karşılığıdır: her anahtarla bir puan, `math.exp` ile pozitif ağırlıklar, sonra ağırlıklı ortalama. Bu, softmax ile ağırlıklandırmanın kendisidir.
- `elimdeki` listesi, her GPU'nun o anda hangi K/V bloğunu tuttuğunu gösterir. Başta her GPU kendi bloğunu tutar: `[0, 1, 2, 3]`.
- Her adımda her GPU, elindeki bloğun her anahtarı için kendi iki sorgusunun `pay` ve `payda` toplamlarını büyütür.
- Adımın sonunda bloklar sağa kayar: GPU 1, GPU 0'ın bloğunu alır; GPU 0, halkanın sonundaki GPU 3'ün bloğunu alır. `(g - 1) % n_gpu` ifadesi bu dönüşü sağlar.

Dört adımın sonunda her GPU dört bloğun hepsini görmüştür ve `pay / payda` tam dikkatle birebir aynı sonucu verir. Hiçbir GPU, dizinin bütün K/V'sini aynı anda bellekte tutmadı; her an yalnızca bir blok tuttu.

<LlmRingAttentionDiagram />

Şekilde, bu konu grubunun diğer şekillerinde olduğu gibi kutular GPU'ları, gri şeritler verinin (burada sorgu token'larının) parçalarını gösteriyor. Her K/V bloğu, ait olduğu GPU'nun rengiyle çiziliyor; böylece blokların halkada nasıl dolaştığı izlenebiliyor.

::: warning Simülasyon sayısal kararlılığı atlıyor
Örnekteki `math.exp`, küçük sayılarla sorunsuz çalışır. Gerçek modellerde puanlar büyük olabilir ve `exp` taşma yapar. Gerçek uygulamalar bu yüzden her sorgu için o ana kadar görülen en büyük puanı da tutar, her yeni blokta toplamları bu değere göre yeniden ölçekler. Bu yönteme çevrimiçi softmax (**online softmax**) denir. Sonuç aynıdır, yalnızca hesap taşmaya karşı güvenli hale gelir. Kendi kodunuzda puanları en büyük değerden çıkarmadan `exp` almayın.
:::

### İletişimi gizlemek

Ring Attention'ın asıl iddiası, K/V aktarımının hesabın arkasına tamamen gizlenebilmesidir: bir GPU bir blokla hesap yaparken bir sonraki blok yoldadır. Makaleye göre bunun şartı, bir bloğun hesabının en az bir bloğun aktarımı kadar sürmesidir. Bu da blok büyüklüğünün, GPU'nun hesap hızı bölü GPU'lar arası bant genişliği oranından büyük olmasını gerektirir. Bağlantı yavaşsa blokların, dolayısıyla dizinin çok uzun olması gerekir.

Makale bu yöntemle, önceki bellek verimli Transformer yöntemlerine göre cihaz sayısı kadar daha uzun dizilerin işlenebileceğini bildirir. Deneylerinde 7B parametreli bir model için 1 milyonu aşan bağlam uzunluğu raporlanır.

::: tip Akılda tutun
Bağlam paralelliğinde sorgular yerinde kalır, anahtar ve değerler hareket eder. Dikkat blok blok biriktirilebildiği için K/V bloklarını hangi sırayla gördüğünüz sonucu değiştirmez.
:::

## Nedensel maske ve yük dengesi

Gerçek dil modeli eğitiminde nedensel maske vardır: token i yalnızca 0'dan i'ye kadar olan token'lara bakar. Bu, işin token'lar arasında eşit dağılmadığı anlamına gelir. Dizinin başındaki token çok az, sonundaki token çok fazla token'a bakar.

Diziyi GPU'lara art arda dilimler halinde bölerseniz, son GPU en ağır işi alır ve diğerleri onu bekler. Llama 3 raporunda kullanılan çözüm, diziyi 2 × CP parçaya bölüp i numaralı GPU'ya hem i'nci parçayı hem de (2 × CP − 1 − i)'nci parçayı vermektir. Böylece her GPU bir hafif, bir ağır parça alır. İki bölmeyi 16 token ve 4 GPU ile karşılaştıralım. Bir token'ın işi, baktığı token sayısı kadar sayılıyor:

```python
n_token, cp = 16, 4

def is_miktari(tokenler):
    # nedensel maske: token i yalnızca 0..i arasındaki token'lara bakar
    return sum(i + 1 for i in tokenler)

# Düz bölme: her GPU art arda 4 token alır
duz = [list(range(g * 4, g * 4 + 4)) for g in range(cp)]

# Dengeli bölme: 2*cp = 8 parça, GPU g parça g ile parça (2*cp - 1 - g)'yi alır
parca = n_token // (2 * cp)
dengeli = []
for g in range(cp):
    ilk = list(range(g * parca, (g + 1) * parca))
    son_no = 2 * cp - 1 - g
    son = list(range(son_no * parca, (son_no + 1) * parca))
    dengeli.append(ilk + son)

for ad, bolme in [("düz", duz), ("dengeli", dengeli)]:
    print(ad)
    for g, tokenler in enumerate(bolme):
        print(f"  GPU {g}: token {tokenler}  iş = {is_miktari(tokenler)}")
```

```text
düz
  GPU 0: token [0, 1, 2, 3]  iş = 10
  GPU 1: token [4, 5, 6, 7]  iş = 26
  GPU 2: token [8, 9, 10, 11]  iş = 42
  GPU 3: token [12, 13, 14, 15]  iş = 58
dengeli
  GPU 0: token [0, 1, 14, 15]  iş = 34
  GPU 1: token [2, 3, 12, 13]  iş = 34
  GPU 2: token [4, 5, 10, 11]  iş = 34
  GPU 3: token [6, 7, 8, 9]  iş = 34
```

Düz bölmede GPU 3, GPU 0'ın 5,8 katı iş yapar; adımın süresini GPU 3 belirler ve diğerleri zamanlarının bir kısmını bekleyerek geçirir. Dengeli bölmede her GPU tam 34 birim iş yapar. Toplam iş aynıdır (136), yalnızca dağılımı değişmiştir. Megatron Core belgeleri de bağlam paralelliğinin, nedensel maskenin getirdiği fazladan işi önlerken GPU'lar arasında yükü dengelediğini belirtir.

<LlmContextLoadBalanceDiagram />

::: warning Nedensel maskeyle düz bölme
Nedensel maskeli bir modelde diziyi GPU'lara art arda bölmek, hesabın doğruluğunu bozmaz ama hızını bozar. Yukarıdaki örnekte en yavaş GPU, ortalamanın yaklaşık 1,7 katı iş yapar. Bağlam paralelliği uygularken kütüphanenizin yük dengeleme seçeneğinin açık olduğundan emin olun.
:::

## Üçüncü yol: DeepSpeed Ulysses

Microsoft'un DeepSpeed ekibi 2023'te farklı bir yaklaşım yayımladı: **DeepSpeed Ulysses**. Burada da girdi dizi boyutunda bölünür, ama dikkat hesabından önce **all-to-all** adlı bir iletişim işlemi yapılır. All-to-all, her GPU'nun diğer her GPU'ya farklı bir veri parçası gönderdiği işlemdir. Makaleye göre bu işlemden sonra her GPU dizinin **tamamını**, ama dikkat başlıklarının yalnızca bir alt kümesi için alır. Dikkat başlıkları birbirinden bağımsız çalıştığı için her GPU kendi başlıklarının dikkatini tek başına hesaplar. Sonra ikinci bir all-to-all ile düzen yeniden dizi bölmesine döner.

Makale, dizi uzunluğu ve GPU sayısı birlikte büyüdüğünde iletişim hacminin sabit kaldığını ve önceki en iyi yönteme göre 4 kat uzun dizilerle 2,5 kat daha hızlı eğitim yapıldığını bildirir. Her GPU başlıkların ayrık bir alt kümesini aldığı için, bu yolla bölme derecesinin başlık sayısını aşamayacağı da yöntemin yapısından anlaşılır.

| Yol | Dikkatten önce ne olur? | Bir GPU'daki K/V | Güçlü yanı |
| --- | --- | --- | --- |
| All-gather (Megatron, Llama 3) | K/V parçaları birleştirilir | Dizinin tamamı | Basit; farklı maske türlerine kolay uyar |
| Ring Attention | K/V blokları halkada dolaşır | Her an bir blok | Bellek dizi uzunluğundan bağımsız; iletişim gizlenebilir |
| DeepSpeed Ulysses | All-to-all ile başlıklara göre bölmeye geçilir | Dizinin tamamı, başlıkların bir kısmı için | İletişim hacmi sabit kalır |

## 4D paralellik: Llama 3 405B

Bağlam paralelliği diğer paralellik türleriyle birlikte kullanılır. Megatron Core belgelerine göre toplam GPU sayısı TP × CP × PP × DP'dir: tensör, bağlam, ardışık düzen ve veri paralel derecelerinin çarpımı.

Llama 3 raporu bu dört boyutu birlikte kullanır ve buna **4D paralellik** der. Boyutların sırası [TP, CP, PP, DP]'dir; en çok konuşan tensör paralelliği en içte, aynı sunucunun GPU'ları arasındadır. Bağlam paralelliği onun hemen dışındadır. Rapordaki iki yapılandırma, bağlam paralelliğinin rolünü açıkça gösterir:

| GPU | TP | CP | PP | DP | Dizi uzunluğu |
| --- | --- | --- | --- | --- | --- |
| 16.384 | 8 | 1 | 16 | 128 | 8.192 |
| 16.384 | 8 | 16 | 16 | 8 | 131.072 |

GPU sayısı aynı kalırken dizi uzunluğu 16 katına çıkıyor. Bunun için CP 1'den 16'ya çıkarılmış, DP de 128'den 8'e indirilmiş. Her bağlam paralel grupta 131.072 token 16 GPU'ya bölündüğü için her GPU, kısa bağlamlı yapılandırmadaki gibi yine 8.192 token işliyor. Yani bağlam paralelliği, veri paralelliğinden "ödünç alınan" GPU'larla uzun örneği parçalara ayırıyor. Bu dört boyutun genel resmi [Dağıtık eğitim](./distributed-training) konusunda.

::: tip Akılda tutun
Bağlam paralelliği, uzun bağlamı GPU başına token sayısını sabit tutarak eğitmenin yoludur. Llama 3 405B'de 128K token'lık bağlam için CP = 16 kullanıldı; her GPU yine 8.192 token işledi.
:::

## Sık yapılan hatalar

::: warning Bağlam paralelliğini dizi paralelliğiyle karıştırmak
Megatron'daki dizi paralelliği yalnızca LayerNorm ve Dropout bölgelerinde token'ları böler ve tensör paralelliğiyle birlikte çalışır. Bağlam paralelliği ise dikkat dahil bütün katmanlarda token'ları böler. Uzun bağlam yüzünden belleğiniz yetmiyorsa dizi paralelliğini açmak sorunu çözmez. Adların karışık tarihi [Dizi paralelliği](./sequence-parallelism) konusunda anlatılıyor.
:::

::: warning Kısa dizilerde bağlam paralelliği kullanmak
Bağlam paralelliğinin iletişimi, ancak her GPU'ya düşen blok yeterince büyükse hesabın arkasına gizlenebilir. Ring Attention makalesi bu sınırın donanıma bağlı olduğunu gösterir: GPU'lar arası bağlantı yavaşladıkça gereken blok büyüklüğü artar. 8 bin token'lık bir diziyi 16 GPU'ya bölmek, GPU başına 512 token bırakır; GPU'lar zamanlarının çoğunu K/V beklemekle geçirebilir. Bağlam paralelliğini dizi bir GPU'ya sığmadığında kullanın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bağlam paralelliği | context parallelism (CP) | Tek bir örneğin token'larını bütün katmanlarda GPU'lara bölmek. |
| Sorgu | query (Q) | Bir token'ın "ne arıyorum?" sorusunu temsil eden vektör. |
| Anahtar | key (K) | Bir token'ın "bende ne var?" bilgisini temsil eden vektör. |
| Değer | value (V) | Dikkat sonucunda ağırlıklı ortalaması alınan vektör. |
| Nedensel maske | causal mask | Her token'ın yalnızca önceki token'lara bakmasını sağlayan kural. |
| Ring Attention | Ring Attention | K/V bloklarını GPU halkasında dolaştırarak dikkat hesaplayan yöntem (2023). |
| Çevrimiçi softmax | online softmax | Softmax'ı blok blok, taşmaya karşı güvenli biçimde biriktirme yöntemi. |
| Yük dengesi | load balancing | İşin GPU'lar arasında eşit dağıtılması. |
| All-to-all | all-to-all | Her GPU'nun diğer her GPU'ya farklı veri gönderdiği iletişim işlemi. |
| Gruplanmış sorgu dikkati | grouped-query attention (GQA) | Birkaç sorgu başlığının aynı anahtar ve değerleri paylaştığı dikkat. |
| 4D paralellik | 4D parallelism | Tensör, bağlam, ardışık düzen ve veri paralelliğinin birlikte kullanılması. |

## Özet

::: tip Özet
- Bağlam paralelliği, tek bir uzun örneğin token'larını modelin bütün katmanlarında GPU'lara böler; uzun bağlamlı eğitimde aktivasyon belleğini paylaştırır.
- Dikkat dışındaki işlemler token'lar arasında bağımsızdır. Dikkatte ise her token'ın sorgusu, dizinin tamamının anahtar ve değerlerine bakmalıdır.
- K/V ya all-gather ile toplanır (Megatron, Llama 3), ya Ring Attention ile halkada dolaştırılır, ya da DeepSpeed Ulysses'te all-to-all ile başlıklara göre bölmeye geçilir.
- Dikkat blok blok biriktirilebilir: Python simülasyonunda halkada hesaplanan dikkat, tek GPU'daki dikkatle aynı sonucu verdi.
- Nedensel maskede düz bölme işi 10 ile 58 arasında dağıtır; diziyi 2 × CP parçaya bölüp her GPU'ya bir baştan, bir sondan parça vermek işi eşitler.
- Llama 3 405B, 128K bağlam için [TP, CP, PP, DP] = [8, 16, 16, 8] yapılandırmasıyla 16.384 GPU kullandı.
:::

## Kaynaklar

- [Liu, Zaharia ve Abbeel (2023): Ring Attention with Blockwise Transformers for Near-Infinite Context](https://arxiv.org/abs/2310.01889)
- [NVIDIA Megatron Core belgeleri: Context Parallel Overview](https://docs.nvidia.com/megatron-core/developer-guide/0.20.0/user-guide/features/context_parallel.html)
- [Llama Team, Meta (2024): The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
- [Jacobs ve diğerleri (2023): DeepSpeed Ulysses](https://arxiv.org/abs/2309.14509)
