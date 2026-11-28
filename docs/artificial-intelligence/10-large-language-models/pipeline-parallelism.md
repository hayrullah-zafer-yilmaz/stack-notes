---
title: Ardışık düzen paralelliği (Pipeline Parallelism)
description: Katmanları GPU'lara aşama aşama dağıtmak, mikro-batch'ler, GPipe çizelgesi ve kabarcık (bubble), Python ile çizelge tablosu ve boşluk payı hesabı, 1F1B çizelgesi ve aktivasyon belleği, araya serpiştirilmiş çizelge, PipeDream ve sık yapılan hatalar.
---

# Ardışık düzen paralelliği (Pipeline Parallelism)

Ardışık düzen paralelliği, modelin katmanlarını GPU'lara gruplar halinde dağıtır ve veriyi bir üretim bandındaki gibi bir GPU'dan diğerine akıtır. [Model paralelliği](./model-parallelism) konusunda gördüğünüz gibi, bu bölme tek başına GPU'ları büyük ölçüde boşta bekletir. Bu sayfada batch'i küçük parçalara bölerek bu boşluğun nasıl küçültüldüğünü, GPipe ve 1F1B çizelgelerini Python ile adım adım çıkararak göreceksiniz.

::: info Bu konuda
- Fikir: çamaşırhane benzetmesi ve aşamalar
- Mikro-batch'ler ve GPipe çizelgesi
- Python ile çizelge tablosu ve kabarcık payı
- Kabarcığı küçültmek: daha çok mikro-batch
- Bellek sorunu ve 1F1B çizelgesi
- Araya serpiştirilmiş çizelge
- Senkron ve asenkron ardışık düzenler: GPipe ve PipeDream
- Sık yapılan hatalar
:::

## Fikir: çamaşırhane benzetmesi

Bir çamaşırhanede üç makine olduğunu düşünün: yıkama, kurutma, ütü. Her biri bir saat sürüyor. Tek bir sepet çamaşır üç saatte biter. Dört sepetiniz varsa ve her sepetin bütün işini bitirmeden bir sonrakine başlamazsanız iş 12 saat sürer. Ama birinci sepet kurutmaya geçtiği anda ikinci sepeti yıkamaya başlarsanız, dört sepet 6 saatte biter. Makineler aynı anda farklı sepetler üzerinde çalışır.

Ardışık düzen paralelliği (**pipeline parallelism**) bu fikri eğitime uygular:

- **Aşama** (**stage**): Makinelerin karşılığıdır. Her aşama bir GPU'dur ve art arda gelen katmanlardan bir grubu tutar. 80 katmanlı bir model 4 aşamaya bölünürse her GPU 20 katman alır.
- **Mikro-batch** (**micro-batch**): Sepetlerin karşılığıdır. Bir eğitim adımının batch'i, birkaç küçük parçaya bölünür.

Eğitimin bir farkı vardır: her mikro-batch bantta iki kez dolaşır. İleri geçişte (**F**, **forward**) GPU 0'dan son GPU'ya doğru, geri geçişte (**B**, **backward**) ters yönde. İleri geçiş tahminleri üretir; geri geçiş her parametrenin gradyanını, yani "bu sayıyı değiştirirsem kayıp nasıl değişir?" sorusunun cevabını hesaplar. Bu kavramlar [Dağıtık eğitim](./distributed-training) konusunda anlatılıyor.

Çamaşırhane benzetmesinde de bir sorun göze çarpar: ilk saatte kurutma ve ütü makineleri boştur, son saatte de yıkama ve kurutma. Bandın dolması ve boşalması sırasında bekleyen makinelere **kabarcık** (**bubble**) denir. Ardışık düzen paralelliğinin bütün mühendisliği, bu kabarcığı küçültmekle ilgilidir.

::: tip Akılda tutun
Ardışık düzende her GPU bir aşamadır ve batch mikro-batch'lere bölünür. Kazanç, GPU'ların aynı anda farklı mikro-batch'ler üzerinde çalışmasından gelir; kayıp, bandın dolup boşalırken oluşan kabarcıktır.
:::

## GPipe çizelgesi

Google'dan Huang ve arkadaşları, 2018'de yayımladıkları GPipe çalışmasında basit ve etkili bir çizelge önerdi:

1. Batch M mikro-batch'e bölünür.
2. Her aşama, bütün mikro-batch'lerin ileri geçişini art arda yapar ve her sonucu bir sonraki aşamaya iletir.
3. Son mikro-batch'in ileri geçişi bittikten sonra geri geçişler ters yönde aynı biçimde akar.
4. Bütün mikro-batch'lerin gradyanları toplanır ve parametreler adımın sonunda **bir kez** güncellenir.

Dördüncü madde önemlidir. Makale, gradyanların bir batch'teki bütün mikro-batch'ler boyunca biriktirildiğini ve batch'in sonunda uygulandığını açıkça belirtir. Bu sayede sonuç, batch'in tamamının tek seferde işlenmesiyle matematik olarak aynıdır. Bu tür çizelgelere **senkron** (**synchronous**) denir.

Çizelgeyi Python ile çıkaralım. Sade tutmak için iki varsayım yapıyoruz: her ileri ve geri geçiş bir zaman adımı sürüyor ve GPU'lar arası aktarım hiç zaman almıyor. Gerçekte geri geçiş, ileri geçişten yaklaşık iki kat uzun sürer; bu, kabarcığın oranını değiştirmez.

Aşama `s`, mikro-batch `j`'nin ileri geçişini `s + j` anında yapar: birinci aşama hemen başlar, her sonraki aşama bir adım geriden gelir. Geri geçişler, son ileri geçişten sonra ters sırayla başlar:

```python
def gpipe_cizelgesi(p, m):
    toplam_adim = 2 * (m + p - 1)
    tablo = [[".."] * toplam_adim for _ in range(p)]
    for s in range(p):                      # s: aşama (GPU) numarası
        for j in range(m):                  # j: mikro-batch numarası
            tablo[s][s + j] = f"F{j + 1}"                   # ileri geçiş
            tablo[s][(m + p - 1) + (p - 1 - s) + j] = f"B{j + 1}"   # geri geçiş
    return tablo

def yazdir(tablo):
    for s, satir in enumerate(tablo):
        print(f"GPU {s}: " + " ".join(satir))
    hucre = sum(len(satir) for satir in tablo)
    bos = sum(satir.count("..") for satir in tablo)
    print(f"boşta geçen pay: {bos}/{hucre} = %{100 * bos / hucre:.0f}")

yazdir(gpipe_cizelgesi(p=4, m=4))
```

```text
GPU 0: F1 F2 F3 F4 .. .. .. .. .. .. B1 B2 B3 B4
GPU 1: .. F1 F2 F3 F4 .. .. .. .. B1 B2 B3 B4 ..
GPU 2: .. .. F1 F2 F3 F4 .. .. B1 B2 B3 B4 .. ..
GPU 3: .. .. .. F1 F2 F3 F4 B1 B2 B3 B4 .. .. ..
boşta geçen pay: 24/56 = %43
```

Tablonun her satırı bir GPU, her sütunu bir zaman adımıdır. `..` boş geçen adımı gösterir. `p` aşama sayısı, `m` mikro-batch sayısıdır. İleri geçişler çapraz olarak aşağı kayar: GPU 3, F1'e ancak dördüncü adımda başlayabilir, çünkü önce üç GPU'nun bitirmesini bekler. Geri geçişler en alttaki GPU'dan başlar ve yukarı çıkar. Toplam süre `2 × (m + p − 1)` adım, yani 14'tür. 56 hücrenin 24'ü boştur: GPU'lar zamanın %43'ünü bekleyerek geçirir.

<LlmGpipeScheduleDiagram />

Şekilde renkler, bu konu grubunun bütün şekillerinde olduğu gibi her GPU'nun tuttuğu model parçasını (katman grubunu) gösterir. Kesikli kutular kabarcıktır.

Karşılaştırma için: [Model paralelliği](./model-parallelism) sayfasındaki basit, mikro-batch'siz yöntemde boşta geçen pay %75'ti. Dört mikro-batch onu %43'e indirdi.

## Kabarcığı küçültmek: daha çok mikro-batch

Kabarcığın boyutu yalnızca aşama sayısına bağlıdır: başta p − 1 adım dolma, sonda p − 1 adım boşalma. Mikro-batch sayısı arttıkça kabarcık sabit kalır ama faydalı iş büyür. Bu yüzden boşta geçen pay küçülür. GPipe makalesi bu payı O((K − 1) / (M + K − 1)) olarak verir; burada K aşama, M mikro-batch sayısıdır. Aşağıdaki kod bu formülü 4 aşama için farklı mikro-batch sayılarıyla hesaplıyor:

```python
p = 4                                    # aşama (GPU) sayısı
print(" m   boşluk payı   (p-1)/m")
for m in [1, 4, 8, 16, 32, 64]:          # mikro-batch sayısı
    pay = (p - 1) / (m + p - 1)          # toplam sürenin boşta geçen kısmı
    oran = f"%{100 * pay:.0f}"
    print(f"{m:>2}   {oran:>11}   {(p - 1) / m:>7.2f}")
```

```text
 m   boşluk payı   (p-1)/m
 1           %75      3.00
 4           %43      0.75
 8           %27      0.38
16           %16      0.19
32            %9      0.09
64            %4      0.05
```

İlk satır (m = 1), mikro-batch'e hiç bölmemenin sonucudur: basit model paralelliği. 64 mikro-batch ile kabarcık %4'e iner. GPipe makalesi, mikro-batch sayısı aşama sayısının en az dört katı olduğunda (M ≥ 4 × K) kabarcık yükünün ihmal edilebilir hale geldiğini bildirir.

Üçüncü sütun aynı şeyi başka bir ölçüyle verir. Narayanan ve arkadaşlarının 2021 makalesi kabarcığı "ideal süreye oranla" ölçer: (p − 1) / m. Örneğin 0,75, kabarcığın işin kendisinin %75'i kadar ek süre eklediği anlamına gelir. İki ölçü aynı olguyu anlatır; kaynak okurken hangisinin kullanıldığına dikkat edin.

::: warning Mikro-batch sayısı sınırsız artırılamaz
Mikro-batch sayısını artırmak kabarcığı küçültür, ama mikro-batch'ler de küçülür. Çok küçük mikro-batch'ler GPU'nun hesap birimlerini dolduramaz ve her biri sabit bir aktarım ve başlatma maliyeti getirir. Ayrıca mikro-batch sayısı toplam batch'e bağlıdır: Narayanan ve arkadaşlarının makalesinde m = B / (b × d), yani toplam batch bölü (mikro-batch büyüklüğü × veri paralel derecesi). Veri paralel derecesini büyüttükçe her ardışık düzene düşen mikro-batch sayısı azalır ve kabarcık yeniden büyür.
:::

::: tip Akılda tutun
Kabarcık p − 1 adım dolma ve p − 1 adım boşalmadan oluşur. Toplam sürenin boşta geçen payı (p − 1) / (m + p − 1)'dir; mikro-batch sayısı aşama sayısının birkaç katı olduğunda küçülür.
:::

## Bellek sorunu ve 1F1B çizelgesi

GPipe çizelgesinin gizli bir bedeli vardır. Bir mikro-batch'in geri geçişi, ileri geçişte saklanan **aktivasyonlara**, yani ara sonuçlara ihtiyaç duyar. GPipe'ta GPU 0, ilk geri geçişe başlamadan önce bütün mikro-batch'lerin ileri geçişini bitirir. Yani m mikro-batch'in aktivasyonlarını aynı anda bellekte tutmak zorundadır. Kabarcığı küçültmek için m'yi büyüttükçe bellek de büyür.

GPipe bu sorunu kısmen **yeniden hesaplamayla** (**re-materialization**) çözer: aktivasyonların yalnızca aşama sınırlarındaki kısmı saklanır, geri kalanı geri geçiş sırasında yeniden hesaplanır. Bu yöntem bellek kazandırır ama fazladan hesap ister. Ayrıntıları [Gradyan kontrol noktaları](./gradient-checkpointing) konusunda.

Daha akıllıca bir çözüm, çizelgenin sırasını değiştirmektir. 2018'de yayımlanan PipeDream çalışması (Harlap, Narayanan ve diğerleri), ileri ve geri geçişleri sırayla dönüşümlü yapan bir düzen önerdi. Bu düzene **1F1B** (**one forward, one backward**: bir ileri, bir geri) denir:

1. **Isınma:** Her GPU, bandı doldurmaya yetecek kadar ileri geçiş yapar. İlk GPU p tane, son GPU bir tane.
2. **Kararlı durum:** Her GPU bir ileri, bir geri geçiş yapar. Bir mikro-batch'in geri geçişi biter bitmez aktivasyonları bellekten silinir.
3. **Soğuma:** Kalan geri geçişler tamamlanır.

Aşağıdaki simülasyon bu kuralı uygular. Her zaman adımında her GPU şuna bakar: geri geçişi yapılabilecek bir mikro-batch var mı ve bellekte yeterince mikro-batch birikti mi? Öyleyse geri geçiş yapar. Değilse ve bellekte yer varsa yeni bir ileri geçişe başlar:

```python
def bir_ileri_bir_geri(p, m):
    bitenler = set()                 # önceki adımlarda biten işler: ("F", s, j)
    sira_f = [0] * p                 # her GPU'nun sıradaki ileri mikro-batch'i
    sira_b = [0] * p                 # her GPU'nun sıradaki geri mikro-batch'i
    tablo = [[] for _ in range(p)]
    en_cok_bellekte = [0] * p
    while min(sira_b) < m:
        bu_adim = []
        for s in range(p):
            f, b = sira_f[s], sira_b[s]
            bellekte = f - b         # ileri geçişi bitmiş, geri geçişi bekleyenler
            ileri_hazir = f < m and (s == 0 or ("F", s - 1, f) in bitenler)
            geri_kaynak = ("F", s, b) if s == p - 1 else ("B", s + 1, b)
            geri_hazir = b < f and geri_kaynak in bitenler
            if geri_hazir and (bellekte >= p - s or f == m):
                bu_adim.append(("B", s, b)); sira_b[s] += 1
                tablo[s].append(f"B{b + 1}")
            elif ileri_hazir and bellekte < p - s:
                bu_adim.append(("F", s, f)); sira_f[s] += 1
                tablo[s].append(f"F{f + 1}")
                en_cok_bellekte[s] = max(en_cok_bellekte[s], bellekte + 1)
            else:
                tablo[s].append("..")
        bitenler.update(bu_adim)
    return tablo, en_cok_bellekte

tablo, bellek = bir_ileri_bir_geri(p=4, m=8)
for s, satir in enumerate(tablo):
    print(f"GPU {s}: {' '.join(satir)}   en çok {bellek[s]} mikro-batch bellekte")
```

```text
GPU 0: F1 F2 F3 F4 .. .. .. B1 F5 B2 F6 B3 F7 B4 F8 B5 .. B6 .. B7 .. B8   en çok 4 mikro-batch bellekte
GPU 1: .. F1 F2 F3 .. .. B1 F4 B2 F5 B3 F6 B4 F7 B5 F8 B6 .. B7 .. B8 ..   en çok 3 mikro-batch bellekte
GPU 2: .. .. F1 F2 .. B1 F3 B2 F4 B3 F5 B4 F6 B5 F7 B6 F8 B7 .. B8 .. ..   en çok 2 mikro-batch bellekte
GPU 3: .. .. .. F1 B1 F2 B2 F3 B3 F4 B4 F5 B5 F6 B6 F7 B7 F8 B8 .. .. ..   en çok 1 mikro-batch bellekte
```

Kodun kilit noktaları şunlardır:

- `bitenler` kümesi yalnızca **önceki** adımlarda biten işleri tutar. Bir GPU, komşusunun bu adımda bitirdiği işi ancak bir sonraki adımda kullanabilir; aktarımın bir adım sürdüğünü böyle modelliyoruz.
- Bir mikro-batch'in ileri geçişi, bir önceki GPU'nun aynı mikro-batch'i bitirmesini bekler. Geri geçişi ise bir sonraki GPU'nun geri geçişini bekler; son GPU kendi ileri geçişinin bitmesini bekler.
- `bellekte` sayısı, ileri geçişi bitmiş ama geri geçişi henüz yapılmamış mikro-batch'lerdir. GPU `s` en fazla `p - s` tanesini aynı anda tutar. Sınıra varınca yeni ileri geçişe başlamaz, geri geçiş sırasını bekler.

Sonuç iki şey söyler. Birincisi, 1F1B'de en dolu GPU (GPU 0) aynı anda en fazla 4 mikro-batch'in aktivasyonunu tutar. GPipe'ta aynı GPU 8'ini birden tutmak zorundadır; m = 64 olsaydı 64'ünü. 1F1B'de bu sayı m'ye değil, aşama sayısına bağlıdır. İkincisi, toplam süre değişmez: iki çizelge de 22 adım sürer ve 88 hücrenin 24'ü boştur.

<LlmOneFOneBScheduleDiagram />

Narayanan ve arkadaşlarının 2021 makalesi aynı sonucu formül olarak verir: GPipe ve 1F1B'de kabarcık aynıdır, ama 1F1B aktivasyonları p ya da daha az mikro-batch için saklar. Megatron-LM'in kullandığı bu senkron sürüm, makalede **PipeDream-Flush** adıyla geçer.

::: tip Akılda tutun
1F1B, GPipe ile aynı kabarcığa sahiptir ama belleği mikro-batch sayısından kurtarır: bir GPU en fazla aşama sayısı kadar mikro-batch'in aktivasyonunu tutar. Bu yüzden bugünün büyük eğitimlerinde 1F1B türevleri kullanılır.
:::

## Araya serpiştirilmiş çizelge

Kabarcığı mikro-batch sayısını artırmadan küçültmenin bir yolu daha vardır. Narayanan ve arkadaşları, her GPU'ya art arda gelen tek bir katman grubu yerine birkaç küçük ve aralıklı grup vermeyi önerdi. Örneğin 16 katmanlı bir model 4 GPU'ya bölünürken GPU 0, katman 1–2 ile 9–10'u; GPU 1, katman 3–4 ile 11–12'yi alır. Buna **araya serpiştirilmiş** (**interleaved**) 1F1B çizelgesi denir.

Her GPU'da v tane model parçası varsa, makaleye göre kabarcık v kat küçülür: (1 / v) × (p − 1) / m. Bedeli, iletişimin de yaklaşık v kat artmasıdır, çünkü bir mikro-batch artık bant boyunca v kez dolaşır. Makale bu çizelgeyle verimin, benzer bellek kullanımında %10'dan fazla arttığını bildirir.

## Senkron ve asenkron: GPipe ve PipeDream

İlk PipeDream çalışması kabarcığı tamamen ortadan kaldırmayı hedefledi. Bunun için batch sonunda bütün GPU'ların durmasını beklemeden güncelleme yapar. Bu durumda farklı mikro-batch'ler, ağırlıkların farklı sürümleriyle hesaplanır. PipeDream, bir mikro-batch'in geri geçişinin, ileri geçişte kullanılan ağırlık sürümüyle yapılmasını sağlamak için birden fazla ağırlık sürümü saklar. Makale, büyük modellerde veri paralel eğitime göre iletişimi %95'e kadar azalttığını ve hedef doğruluğa 5 kata kadar daha hızlı ulaştığını bildirir.

Asenkron çizelgelerin sonucu, tek GPU'daki eğitimle matematik olarak aynı değildir ve fazladan ağırlık kopyaları bellek ister. Büyük dil modellerinin eğitiminde bugün yaygın olan, GPipe gibi senkron ama 1F1B sırasıyla çalışan çizelgelerdir.

::: warning "Ardışık düzen" ile "asenkron eğitim" aynı şey değildir
Ardışık düzen paralelliği, GPU'ların aynı anda farklı mikro-batch'ler üzerinde çalışması demektir. Bu, güncellemelerin asenkron yapıldığı anlamına gelmez. GPipe ve 1F1B (PipeDream-Flush) senkrondur: güncelleme her batch'in sonunda bir kez yapılır ve sonuç, aynı batch'in tek seferde işlenmesiyle aynıdır. Bir kaynağı okurken çizelgenin senkron mu asenkron mu olduğuna bakın.
:::

## Sık yapılan hatalar

::: warning Aşamaları dengelememek
Bir ardışık düzen, en yavaş aşaması kadar hızlıdır. Bir aşama diğerlerinden %20 daha uzun sürerse diğer bütün aşamalar her mikro-batch'te onu bekler. İlk aşama modelin giriş katmanını, son aşama ise çıkış katmanını ve kayıp hesabını da taşıdığı için bu ikisi sık sık ağır kalır. Aşamaları süreleri ölçerek dengeleyin.
:::

::: warning Aşama sayısını gereğinden fazla artırmak
Aşama sayısını artırmak GPU başına belleği azaltır ama kabarcığı büyütür: (p − 1) terimi büyür. Aynı kabarcık payını korumak için mikro-batch sayısının da artması gerekir. Model sığıyorsa daha az aşama ve daha fazla veri paralelliği çoğu zaman daha hızlıdır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ardışık düzen paralelliği | pipeline parallelism | Katman gruplarını GPU'lara dağıtıp veriyi aşamalar boyunca akıtmak. |
| Aşama | stage | Ardışık düzende bir katman grubunu tutan GPU. |
| Mikro-batch | micro-batch | Batch'in ardışık düzende ayrı ayrı akıtılan küçük parçası. |
| Kabarcık | bubble | Bandın dolması ve boşalması sırasında GPU'ların boşta geçirdiği süre. |
| GPipe | GPipe | Önce bütün ileri, sonra bütün geri geçişleri yapan senkron çizelge (2018). |
| 1F1B | one forward, one backward | İleri ve geri geçişleri dönüşümlü yapıp belleği sınırlayan çizelge. |
| Araya serpiştirilmiş çizelge | interleaved schedule | Her GPU'ya birden çok aralıklı katman grubu veren çizelge. |
| Yeniden hesaplama | re-materialization / recomputation | Aktivasyonları saklamak yerine geri geçişte yeniden hesaplamak. |
| Senkron çizelge | synchronous schedule | Güncellemenin batch sonunda bir kez yapıldığı çizelge. |
| PipeDream-Flush | PipeDream-Flush | 1F1B sırasını kullanan senkron çizelge. |

## Özet

::: tip Özet
- Ardışık düzen paralelliği katman gruplarını GPU'lara (aşamalara) dağıtır ve batch'i mikro-batch'lere böler; GPU'lar aynı anda farklı mikro-batch'ler üzerinde çalışır.
- Bandın dolması ve boşalması kabarcık oluşturur. Toplam sürenin boşta geçen payı (p − 1) / (m + p − 1)'dir: 4 aşama ve 4 mikro-batch ile %43, 64 mikro-batch ile %4.
- GPipe önce bütün ileri, sonra bütün geri geçişleri yapar ve gradyanları batch sonunda bir kez uygular; ama m mikro-batch'in aktivasyonunu aynı anda tutar.
- 1F1B aynı kabarcıkla çalışır, ama bir GPU en fazla p mikro-batch'in aktivasyonunu tutar.
- Araya serpiştirilmiş çizelge kabarcığı v kat küçültür, iletişimi v kat artırır.
- En yavaş aşama bütün hattın hızını belirler; aşamaları ölçerek dengeleyin.
:::

## Kaynaklar

- [Huang ve diğerleri (2018): GPipe: Efficient Training of Giant Neural Networks using Pipeline Parallelism](https://arxiv.org/abs/1811.06965)
- [Harlap ve diğerleri (2018): PipeDream: Fast and Efficient Pipeline Parallel DNN Training](https://arxiv.org/abs/1806.03377)
- [Narayanan ve diğerleri (2021): Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM](https://arxiv.org/abs/2104.04473)
