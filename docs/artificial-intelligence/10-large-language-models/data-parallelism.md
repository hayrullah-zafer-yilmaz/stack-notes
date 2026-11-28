---
title: Veri paralelliği (Data Parallelism)
description: Veri paralelliğinin fikri, bir eğitim adımının dört GPU'da adım adım işleyişi, gradyan ortalamasının neden tek GPU ile aynı sonucu verdiği (Python simülasyonu), halka all-reduce ve iletişim hacmi, PyTorch DDP'nin kovaları, bellek israfı ve FSDP, toplam batch büyüklüğü ve sık yapılan hatalar.
---

# Veri paralelliği (Data Parallelism)

Veri paralelliği, dağıtık eğitimin en eski ve en yaygın biçimidir. Her GPU modelin tam bir kopyasını tutar ve batch'in farklı bir parçasını işler. Adımın sonunda GPU'lar gradyanlarının ortalamasını alır, böylece bütün kopyalar aynı kalır. Bu sayfada bu ortalamanın neden doğru sonucu verdiğini Python ile gösterecek, GPU'ların ortalamayı nasıl hesapladığını izleyecek ve yöntemin bellek sorununu göreceksiniz.

::: info Bu konuda
- Fikir: aynı model, farklı veri
- Bir eğitim adımı dört GPU'da nasıl ilerler?
- Python ile dört "GPU"nun gradyan ortalaması
- Halka all-reduce: ortalama nasıl hesaplanır, kaç bayt taşınır?
- PyTorch DDP: kovalar ve iletişimi hesapla üst üste bindirmek
- Bellek israfı ve FSDP
- Toplam batch büyüklüğü ve sık yapılan hatalar
:::

## Fikir: aynı model, farklı veri

Bir öğretmenin 400 sınav kağıdını okuyacağını düşünün. Dört öğretmen aynı cevap anahtarıyla 100'er kağıt okursa iş dört kat hızlanır. Önemli olan, dördünün de aynı anahtarı kullanmasıdır; yoksa notlar tutarsız olur.

Veri paralelliği (**data parallelism**) aynı fikri eğitime uygular. Cevap anahtarı modelin parametreleridir, sınav kağıtları ise batch'teki örneklerdir. Bir eğitim adımının ne olduğunu hatırlamak isterseniz [Dağıtık eğitim](./distributed-training) konusuna bakın: ileri geçiş tahmin üretir, kayıp hatayı ölçer, geri geçiş her parametrenin gradyanını bulur, güncelleme parametreleri değiştirir. Gradyan, "bu parametreyi biraz artırırsam kayıp nasıl değişir?" sorusunun cevabıdır.

Veri paralelliğinde dört GPU varsa:

1. **Başlangıç:** Dört GPU'ya modelin birebir aynı kopyası yüklenir. PyTorch'un `DistributedDataParallel` (DDP) sınıfı bunu, başlarken 0 numaralı süreçteki parametreleri diğer süreçlere yayınlayarak (broadcast) sağlar. Genellikle her GPU'yu bir süreç yönetir.
2. **Veriyi bölmek:** Batch dört parçaya ayrılır ve her GPU farklı bir parçayı alır.
3. **Yerel hesap:** Her GPU kendi parçasıyla ileri ve geri geçişi yapar. Sonuçta her GPU'nun elinde kendi "yerel" gradyanı olur. Bu gradyanlar birbirinden farklıdır, çünkü farklı örneklerden hesaplanmıştır.
4. **Ortalama:** GPU'lar gradyanlarını all-reduce ile toplar ve GPU sayısına böler. Artık her GPU'da aynı ortalama gradyan vardır.
5. **Güncelleme:** Her GPU bu ortalama gradyanla kendi kopyasını günceller. Hepsi aynı noktadan başlayıp aynı güncellemeyi yaptığı için adımın sonunda yine birebir aynıdır.

<LlmDataParallelStepDiagram />

Şekildeki renkler, bu konu grubunun bütün şekillerinde olduğu gibi modelin katmanlarıdır (K1–K4); gri şeritler GPU'nun işlediği veriyi gösterir. Her GPU kutusunda dört rengin de bulunması, modelin her GPU'da tam olarak kopyalandığı anlamına gelir.

::: tip Akılda tutun
Veri paralelliğinde model kopyalanır, veri bölünür. Kopyaları aynı tutan tek şey, her adımın sonundaki gradyan ortalamasıdır.
:::

## Ortalama neden doğru sonucu verir?

Akla şu soru gelebilir: dört GPU ayrı ayrı küçük parçalarla çalışıyor. Bunun sonucu, sekiz örneğin hepsini tek bir GPU'da işlemekle aynı mıdır?

Cevap evettir, bir şartla: parçalar eşit büyüklükte olmalı ve kayıp, örnekler üzerinden ortalama olarak tanımlanmalıdır. Kaybın ortalamasının gradyanı, parçaların gradyanlarının ortalamasına eşittir. Bunu Python ile görelim. Tek parametreli küçük bir model kullanıyoruz: tahmin `w * x`. Veride doğru cevap yaklaşık `2 * x`, ama her örneğe biraz rastgele gürültü eklenmiş. Sayılar yalnızca örnek içindir:

```python
import random

rng = random.Random(7)
veri = [(x, 2 * x + rng.uniform(-0.5, 0.5)) for x in range(1, 9)]   # 8 örnek
w = 0.5

def gradyan(parca, w):
    return sum(2 * (w * x - y) * x for x, y in parca) / len(parca)

# 4 "GPU": her biri verinin 2 örneklik bir parçasını alır
gpu_sayisi = 4
parcalar = [veri[i::gpu_sayisi] for i in range(gpu_sayisi)]
yerel_gradyanlar = [gradyan(p, w) for p in parcalar]
for i, g in enumerate(yerel_gradyanlar):
    print(f"GPU {i}: örnekler {[x for x, _ in parcalar[i]]}  gradyan={g:.4f}")

ortalama = sum(yerel_gradyanlar) / gpu_sayisi       # all-reduce + bölme
tek_gpu = gradyan(veri, w)                         # 8 örneğin hepsi tek yerde
print(f"ortalama gradyan : {ortalama:.4f}")
print(f"tek GPU gradyanı : {tek_gpu:.4f}")
print("aynı mı?", abs(ortalama - tek_gpu) < 1e-9)
```

```text
GPU 0: örnekler [1, 5]  gradyan=-39.0032
GPU 1: örnekler [2, 6]  gradyan=-58.4958
GPU 2: örnekler [3, 7]  gradyan=-84.3588
GPU 3: örnekler [4, 8]  gradyan=-118.3492
ortalama gradyan : -75.0518
tek GPU gradyanı : -75.0518
aynı mı? True
```

`veri[i::gpu_sayisi]` dilimi, listeden i'nci elemandan başlayarak dörder atlayarak eleman alır. Böylece GPU 0 birinci ve beşinci örneği, GPU 1 ikinci ve altıncı örneği alır. Her "GPU" kendi iki örneğiyle bir gradyan hesaplar. Bu dört gradyan birbirinden çok farklıdır: -39 ile -118 arasında. Ama ortalamaları, sekiz örneğin hepsiyle tek seferde hesaplanan gradyanla aynıdır: -75,0518.

Son satırda `==` yerine küçük bir fark kontrolü (`< 1e-9`) kullandık. Ondalıklı sayılarla yapılan işlemlerde, toplama sırası değişince son basamaklarda çok küçük yuvarlama farkları çıkabilir. Gerçek GPU'larda da aynı durum vardır: veri paralel bir eğitim, tek GPU'lu eğitimle matematik olarak aynıdır ama bit bit aynı olmayabilir.

::: tip Akılda tutun
Eşit büyüklükte parçalarda, parçaların gradyan ortalaması bütün batch'in gradyanına eşittir. Veri paralelliği bu yüzden modelin öğrendiği şeyi değiştirmez, yalnızca hesabı böler.
:::

## Ortalama nasıl hesaplanır: halka all-reduce

"Gradyanların ortalamasını al" demek kolaydır, ama 70B parametreli bir modelde gradyanlar BF16 biçiminde 140 GB tutar. Bu veriyi GPU'lar arasında akıllıca taşımak gerekir.

En basit yol, bütün GPU'ların gradyanlarını tek bir GPU'ya göndermesi, o GPU'nun toplayıp sonucu geri yollamasıdır. Bu yöntemde o tek GPU'nun bağlantısı darboğaz olur: GPU sayısı arttıkça ona gelen veri de artar.

Yaygın çözüm **halka all-reduce**'tur (**ring all-reduce**). GPU'lar bir halka oluşturur ve her biri yalnızca sağ komşusuna veri gönderir. Her GPU'nun gradyanı GPU sayısı kadar parçaya bölünür. İş iki evrede yapılır:

1. **Reduce-scatter evresi:** N−1 adım boyunca her GPU bir parçayı sağ komşusuna gönderir, komşu da onu kendi parçasına ekler. Sonunda her GPU, bir parçanın tam toplamına sahip olur.
2. **All-gather evresi:** N−1 adım boyunca tamamlanmış parçalar halkada dolaşır. Sonunda her GPU, bütün parçaların tam toplamına sahip olur.

Bu iki evre, [Dağıtık eğitim](./distributed-training) konusundaki iletişim işlemleri tablosundaki eşitliğin ta kendisidir: reduce-scatter ve ardından all-gather, bir all-reduce eder. Aşağıdaki kod bu algoritmayı dört "GPU" ile çalıştırır. Her GPU'nun gradyanı dört parçalı bir listedir; sayıları, toplamda hangi GPU'nun katkısının nereye gittiği kolayca görülsün diye 1, 10, 100 ve 1000'in katları olarak seçtik:

```python
def ring_all_reduce(gpu_verileri):
    n = len(gpu_verileri)
    veri = [list(v) for v in gpu_verileri]     # her GPU'nun n parçalı gradyanı
    gonderilen = 0
    # 1. evre (reduce-scatter): n-1 adım, her GPU bir parçayı sağ komşusuna yollar
    for adim in range(n - 1):
        paketler = [(i, (i - adim) % n, veri[i][(i - adim) % n]) for i in range(n)]
        for i, parca, deger in paketler:
            veri[(i + 1) % n][parca] += deger
            gonderilen += 1
    # 2. evre (all-gather): n-1 adım, tamamlanmış parçalar halka boyunca dolaşır
    for adim in range(n - 1):
        paketler = [(i, (i + 1 - adim) % n, veri[i][(i + 1 - adim) % n]) for i in range(n)]
        for i, parca, deger in paketler:
            veri[(i + 1) % n][parca] = deger
            gonderilen += 1
    return veri, gonderilen

gradyanlar = [
    [1, 2, 3, 4],      # GPU 0'ın gradyanı (4 parçaya bölünmüş)
    [10, 20, 30, 40],  # GPU 1
    [100, 200, 300, 400],
    [1000, 2000, 3000, 4000],
]
sonuc, gonderilen = ring_all_reduce(gradyanlar)
for i, v in enumerate(sonuc):
    print(f"GPU {i}: {v}")
print("gönderilen parça sayısı:", gonderilen)
print("GPU başına gönderilen:", gonderilen // len(gradyanlar), "parça (her parça verinin 1/4'ü)")
```

```text
GPU 0: [1111, 2222, 3333, 4444]
GPU 1: [1111, 2222, 3333, 4444]
GPU 2: [1111, 2222, 3333, 4444]
GPU 3: [1111, 2222, 3333, 4444]
gönderilen parça sayısı: 24
GPU başına gönderilen: 6 parça (her parça verinin 1/4'ü)
```

Her adımda önce bütün paketler hazırlanıyor (`paketler` listesi), sonra hepsi birden teslim ediliyor. Bu, gerçek GPU'ların aynı anda gönderip almasını taklit eder. `(i - adim) % n` ifadesi, GPU `i`'nin o adımda hangi parçayı göndereceğini seçer; `%` işareti bölümden kalanı verir ve halkanın sonundan başına dönmeyi sağlar.

Sonuçta her GPU aynı toplamı tutar: `1111` sayısının her basamağı farklı bir GPU'dan gelir. Bu toplamı GPU sayısına bölmek ortalamayı verir. Asıl ilginç olan son satırdır. Her GPU 6 parça, yani verisinin 6/4 = 1,5 katını gönderdi. Genel formül **2 × (N − 1) / N**'dir. N büyüdükçe bu sayı 2'ye yaklaşır ama hiç geçmez:

```python
gradyan_gb = 70e9 * 2 / 1e9          # 70B parametre, BF16 gradyan: 140 GB
for n in [2, 4, 8, 64, 1024]:
    gonderilen = 2 * (n - 1) / n * gradyan_gb
    print(f"{n:>4} GPU: GPU başına gönderilen {gonderilen:5.1f} GB")
```

```text
   2 GPU: GPU başına gönderilen 140.0 GB
   4 GPU: GPU başına gönderilen 210.0 GB
   8 GPU: GPU başına gönderilen 245.0 GB
  64 GPU: GPU başına gönderilen 275.6 GB
1024 GPU: GPU başına gönderilen 279.7 GB
```

Halka all-reduce'un gücü buradadır: GPU sayısı 64'ten 1024'e çıksa da her GPU'nun göndermesi gereken veri neredeyse aynı kalır. Kötü haber ise şudur: 70B'lik bir model için bu miktar her adımda yaklaşık 280 GB'tır. Bu kadar veriyi her adımda taşımak, bu konunun geri kalanındaki optimizasyonların neden var olduğunu açıklar.

::: tip Akılda tutun
Halka all-reduce'ta her GPU, gradyan boyutunun en fazla iki katı kadar veri gönderir; bu miktar GPU sayısıyla neredeyse değişmez. Ama büyük modellerde bu yine de her adımda yüzlerce GB demektir.
:::

## DDP: iletişimi hesapla üst üste bindirmek

Eğer GPU'lar önce geri geçişin tamamını bitirip sonra 140 GB'lık gradyanı göndermeye başlasaydı, iletişim süresince bütün hesap birimleri boşta beklerdi. PyTorch'un `DistributedDataParallel` (DDP) uygulaması bunu önlemek için gradyanları **kovalara** (**bucket**) ayırır.

Geri geçiş, modelin son katmanından ilk katmanına doğru ilerler. Son katmanların gradyanları önce hazır olur. PyTorch belgelerine göre DDP, bir kovadaki bütün gradyanlar hazır olduğu anda o kova için eş zamansız (**asynchronous**) bir all-reduce başlatır. Geri geçiş ilk katmanlara doğru ilerlemeye devam ederken, son katmanların gradyanları zaten ağ üzerinde taşınmaktadır. Kovaların büyüklüğü `bucket_cap_mb` ayarıyla değiştirilebilir.

Bu fikre **iletişimi hesapla üst üste bindirme** (**overlapping communication with computation**) denir ve dağıtık eğitimin hemen her türünde karşımıza çıkar. İletişim tamamen gizlenebilirse, GPU'lar hiç beklemez.

::: tip Akılda tutun
İyi bir dağıtık eğitimde iletişim hesabı beklemez, onunla aynı anda yürür. DDP bunu gradyanları kovalara bölüp hazır olan kovayı hemen göndererek yapar.
:::

## Bellek israfı: dört GPU, dört aynı kopya

Veri paralelliğinin büyük bir zayıflığı vardır: model, gradyanlar ve optimize edici durumu her GPU'da baştan sona kopyalanır. Karma hassasiyetli Adam ile eğitimde her parametre 16 bayt tuttuğu için, 70B'lik bir modelin 1120 GB'lık durumu her GPU'da ayrı ayrı bulunmalıdır. Bu, hiçbir GPU'ya sığmaz. ZeRO makalesi bu durumu açıkça "fazlalık" olarak tanımlar: veri paralelliği bütün model durumlarını her süreçte kopyaladığı için bellek açısından verimsizdir.

Çözüm, model durumlarını GPU'lar arasında paylaştırmaktır. PyTorch belgeleri **FSDP**'yi (**Fully Sharded Data Parallel**, tamamen paylaştırılmış veri paralelliği) "modül parametrelerini veri paralel çalışanlar arasında paylaştıran bir sarmalayıcı" olarak tanımlar ve DeepSpeed'in ZeRO aşama 3'ünden esinlendiğini belirtir.

<LlmDdpFsdpShardingDiagram />

FSDP'de her GPU, her katmanın ağırlıklarının, gradyanlarının ve optimize edici durumunun yalnızca bir dilimini kalıcı olarak saklar. Bir katman hesaplanacağı zaman dilimler all-gather ile toplanır, katman kullanılır ve tam kopya hemen bellekten atılır. Gradyanlar reduce-scatter ile toplanıp bölünür. Böylece her GPU yalnızca kendi dilimini günceller. GPU başına bellek, GPU sayısıyla ters orantılı azalır:

```python
parametre_sayisi = 70e9
bayt = 16                                   # ağırlık + gradyan + Adam durumları

for gpu_sayisi in [8, 16, 64]:
    ddp = parametre_sayisi * bayt / 1e9                  # her GPU'da tam kopya
    fsdp = parametre_sayisi * bayt / gpu_sayisi / 1e9    # her GPU'da 1/gpu_sayisi
    print(f"{gpu_sayisi:>2} GPU: DDP {ddp:6.0f} GB/GPU   FSDP {fsdp:6.1f} GB/GPU")
```

```text
 8 GPU: DDP   1120 GB/GPU   FSDP  140.0 GB/GPU
16 GPU: DDP   1120 GB/GPU   FSDP   70.0 GB/GPU
64 GPU: DDP   1120 GB/GPU   FSDP   17.5 GB/GPU
```

DDP sütunu GPU sayısıyla hiç değişmez. FSDP sütunu ise 64 GPU'da 17,5 GB'a iner; geriye aktivasyonlar ve geçici olarak toplanan katmanlar için yer kalır. Paylaştırmanın aşamaları, iletişim maliyeti ve formülleri [ZeRO optimizasyonu](./zero-optimization) konusunda ayrıntılı olarak anlatılıyor.

::: warning FSDP bir model paralelliği türü değildir
FSDP parametreleri böldüğü için model paralelliğine benzer, ama hesap hala veri paraleldir: her GPU, katmanın tam ağırlıklarıyla (geçici olarak toplanmış haliyle) kendi örneklerini işler. Tek bir katmanın hesabı ya da aktivasyonları GPU'lara bölünmez. Tek bir katmanın aktivasyonları bile bir GPU'ya sığmıyorsa FSDP yetmez; o zaman [Tensör paralelliği](./tensor-parallelism) ya da [Bağlam paralelliği](./context-parallelism) gerekir.
:::

## Toplam batch büyüklüğü

Veri paralelliğinde bir adımda işlenen toplam örnek sayısına **toplam batch büyüklüğü** (**global batch size**) denir:

**toplam batch = GPU başına batch × veri paralel GPU sayısı**

GPU başına 4 örnek ve 256 GPU ile her adım 1024 örnek işler. GPU sayısını artırmanın yan etkisi budur: GPU başına batch'i sabit tutarsanız toplam batch büyür. Eğitimde batch büyüklüğü sıradan bir ayar değildir; her güncellemenin büyüklüğünü belirleyen öğrenme oranı (**learning rate**) ile birlikte modelin nasıl öğrendiğini etkiler. Çok büyük batch'ler bazen kararsızlığa ya da daha kötü sonuçlara yol açabilir. Bu konu [Eğitim kararlılığı](./training-stability) sayfasında ele alınıyor.

Tersi de olur: istediğiniz toplam batch, GPU sayısı × GPU başına batch'ten büyük olabilir. O zaman her GPU birkaç küçük batch'i art arda işleyip gradyanlarını biriktirir ve all-reduce'u yalnızca en sonda yapar. Bu yöntem [Gradyan biriktirme](./gradient-accumulation) konusunda anlatılıyor.

::: warning GPU sayısını değiştirince batch'i unutmak
Bir eğitimi 64 GPU'dan 128 GPU'ya taşıyıp başka hiçbir şeyi değiştirmezseniz toplam batch iki katına çıkar. Model aynı sayıda adımda iki kat veri görür ve öğrenme oranı ayarı artık eskisi kadar uygun olmayabilir. GPU sayısını değiştirdiğinizde ya GPU başına batch'i ya da gradyan biriktirme adımlarını ayarlayarak toplam batch'i sabit tutun.
:::

## Sık yapılan hatalar

::: warning Her GPU'ya aynı veriyi vermek
Veri paralelliğinin bütün faydası, GPU'ların farklı örnekleri işlemesindedir. Her GPU veri yükleyicisini aynı rastgelelik tohumuyla ve aynı sırayla başlatırsa, dört GPU aynı örnekleri dört kez işler. Kod hatasız çalışır, kayıp da düşer, ama dört kat daha az veri görülmüş olur. PyTorch'ta `DistributedSampler` gibi araçlar her GPU'ya farklı bir dilim verir. Eğitimin başında her GPU'nun gördüğü ilk örnekleri yazdırıp farklı olduklarını kontrol edin.
:::

::: warning Ortalama yerine toplam almak
All-reduce varsayılan olarak toplar; ortalama için sonucun GPU sayısına bölünmesi gerekir. DDP bunu kendisi yapar, ama gradyanları elle eşleyen bir kod yazarsanız bölmeyi unutmak kolaydır. Unutulduğunda gradyanlar GPU sayısı kadar büyük çıkar ve bu, öğrenme oranını gizlice GPU sayısıyla çarpmak demektir. Eğitim ya kararsızlaşır ya da GPU sayısını değiştirdiğinizde davranışı değişir.
:::

::: warning Eşit olmayan parçalar
Ortalamanın tek GPU ile aynı sonucu vermesi, parçaların eşit büyüklükte olmasına bağlıdır. Veri kümesinin son batch'i GPU sayısına tam bölünmüyorsa bazı GPU'lar daha az örnek alır ve basit ortalama bu örneklere fazladan ağırlık verir. Bu nedenle dağıtık veri yükleyiciler genellikle son eksik batch'i atar ya da eksik yerleri tekrar eden örneklerle doldurur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Veri paralelliği | data parallelism | Modeli kopyalayıp her GPU'ya batch'in farklı bir parçasını vermek. |
| Kopya | replica | Bir GPU'daki modelin tam kopyası. |
| Yerel gradyan | local gradient | Bir GPU'nun yalnızca kendi örnekleriyle hesapladığı gradyan. |
| All-reduce | all-reduce | Bütün GPU'ların verilerini toplayıp sonucu herkese veren iletişim işlemi. |
| Halka all-reduce | ring all-reduce | GPU'ların halka oluşturup yalnızca komşularıyla konuştuğu all-reduce yöntemi. |
| Kova | bucket | DDP'nin birlikte gönderdiği gradyan grubu. |
| Üst üste bindirme | overlap | İletişimi hesapla aynı anda yürütmek. |
| DDP | DistributedDataParallel | PyTorch'un veri paralelliği sınıfı. |
| FSDP | Fully Sharded Data Parallel | Model durumlarını GPU'lar arasında paylaştıran veri paralelliği. |
| Toplam batch büyüklüğü | global batch size | Bir adımda bütün GPU'larda işlenen toplam örnek sayısı. |

## Özet

::: tip Özet
- Veri paralelliğinde her GPU modelin tam kopyasını tutar ve batch'in farklı bir parçasını işler.
- Adım sonunda gradyanlar all-reduce ile ortalanır. Eşit parçalarda bu ortalama, bütün batch'in tek GPU'da hesaplanan gradyanına eşittir.
- Halka all-reduce'ta her GPU, gradyan boyutunun 2 × (N − 1) / N katını gönderir; 70B bir model için bu, adım başına yaklaşık 280 GB'tır.
- PyTorch DDP gradyanları kovalara böler ve geri geçiş sürerken hazır kovaları göndererek iletişimi gizler.
- Klasik veri paralelliği belleği azaltmaz: 1120 GB'lık durum her GPU'da tekrar edilir. FSDP ve ZeRO bu durumu paylaştırır.
- Toplam batch, GPU başına batch ile GPU sayısının çarpımıdır; GPU sayısı değişince bu sayıyı korumak gerekir.
:::

## Kaynaklar

- [PyTorch belgeleri: Distributed Data Parallel (tasarım notları)](https://docs.pytorch.org/docs/2.15/notes/ddp.html)
- [PyTorch belgeleri: FullyShardedDataParallel](https://docs.pytorch.org/docs/2.15/fsdp.html)
- [NVIDIA NCCL belgeleri: Collective Operations](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/usage/collectives.html)
- [Rajbhandari ve diğerleri (2019): ZeRO: Memory Optimizations Toward Training Trillion Parameter Models](https://arxiv.org/abs/1910.02054)
