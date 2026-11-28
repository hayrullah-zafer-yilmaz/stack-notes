---
title: Model paralelliği (Model Parallelism)
description: Tek GPU'ya sığmayan bir modeli GPU'lara bölmek, katman kavramı, katmanlar arası ve katman içi bölme, Llama 3 70B için GPU başına bellek hesabı, basit model paralelliğinde GPU'ların boşta beklemesi (Python zaman çizelgesi), iletişim miktarları, uzman paralelliği ve sık yapılan hatalar.
---

# Model paralelliği (Model Parallelism)

[Veri paralelliği](./data-parallelism) modeli her GPU'ya kopyalar; model tek bir GPU'ya sığmıyorsa bu mümkün değildir. Model paralelliği (**model parallelism**), modelin kendisini parçalara ayırıp her parçayı farklı bir GPU'ya koyma fikrinin genel adıdır. Bu sayfada bir modelin hangi yönlerde kesilebileceğini, en basit kesmenin neden GPU'ları boşta beklettiğini ve bu sorunun hangi yöntemlerle çözüldüğünü göreceksiniz.

::: info Bu konuda
- Model neden bölünmek zorunda?
- Katman nedir? Modeli kesmenin iki yönü
- Python ile hesap: Llama 3 70B kaç GPU'ya bölünmeli?
- Basit model paralelliği ve boşta bekleyen GPU'lar
- İki yönün iletişim maliyeti
- Uzman paralelliği
- Hangi durumda hangi bölme?
- Sık yapılan hatalar
:::

## Model neden bölünmek zorunda?

[Dağıtık eğitim](./distributed-training) konusunda hesapladığımız gibi, 70 milyar parametreli bir modelin eğitimi, ara sonuçlar hiç sayılmadan 1120 GB bellek ister. Bu, karma hassasiyetli Adam ile parametre başına 16 bayt demektir: 2 bayt ağırlık, 2 bayt gradyan ve 12 bayt optimize edici durumu. Bugünün eğitim GPU'larının çoğunda 80 GB bellek vardır.

Veri paralelliğinde her GPU bu 1120 GB'ın tamamını tutmak zorundadır, bu yüzden GPU sayısını artırmak hiçbir şeyi değiştirmez. Yapılabilecek iki şey vardır:

- Model **durumlarını** paylaştırmak: ağırlıkları, gradyanları ve optimize edici durumlarını GPU'lara dağıtıp gerektiğinde toplamak. Bu, [ZeRO optimizasyonu](./zero-optimization) ve FSDP'nin yaptığı iştir. Hesap hala veri paraleldir.
- Modelin **hesabını** bölmek: her GPU'nun modelin yalnızca bir kısmını hesaplaması. Bu sayfanın konusu budur.

İkisi birbirinin rakibi değildir; büyük eğitimlerde ikisi birlikte kullanılır.

## Katman nedir? Modeli kesmenin iki yönü

Bir LLM, art arda dizilmiş çok sayıda **katmandan** (**layer**) oluşur. Her katman, kendisine gelen sayı listesini alır, birkaç büyük matris çarpımı ve basit işlemle dönüştürür ve sonucu bir sonraki katmana verir. Bir fabrikanın üretim bandındaki istasyonları düşünebilirsiniz: her istasyon ürüne bir şey ekler ve bandın bir sonraki istasyonuna iletir. Llama 3 70B'de bu katmanlardan 80 tane vardır. Bir katmanın içinde neler olduğu [Model katmanları](./model-layers) konusunda anlatılıyor.

Matris çarpımı, iki sayı tablosunun satır ve sütunlarını çarpıp toplayarak yeni bir tablo üretme işlemidir. Ayrıntıları ilerideki bir bölümde göreceksiniz; şimdilik bir katmanın ağırlıklarının büyük sayı tabloları halinde durduğunu bilmeniz yeterli.

Bu yapının iki doğal kesme yönü vardır:

1. **Katmanlar arası bölme** (**inter-layer**): Bandı istasyonların arasından kesmek. Her GPU art arda gelen katmanlardan bir grubu alır. Örneğin 80 katmanlı bir modelde GPU 0 ilk 20 katmanı, GPU 1 sonraki 20 katmanı alır. Bu yaklaşım [Ardışık düzen paralelliği](./pipeline-parallelism) adıyla bilinir.
2. **Katman içi bölme** (**intra-layer**): Her istasyonu birkaç işçiye paylaştırmak. Her katmanın büyük matrisleri dilimlere bölünür ve her GPU her katmanın bir dilimini hesaplar. Bu yaklaşım [Tensör paralelliği](./tensor-parallelism) adıyla bilinir. "Tensör", çok boyutlu sayı tablosunun genel adıdır; matris, iki boyutlu bir tensördür.

<LlmModelSplitDirectionsDiagram />

Şekilde, bu konu grubundaki bütün şekillerde olduğu gibi, kutular GPU'ları, renkler modelin katmanlarını gösteriyor. Üst sırada her GPU tek bir rengi tam genişlikte tutuyor: her GPU bir katmanın tamamına sahip. Alt sırada her GPU dört rengi de tutuyor ama her birinin yalnızca dörtte birini: her GPU her katmanın bir dilimine sahip.

::: tip Akılda tutun
Model iki yönde kesilir: katmanların arasından (ardışık düzen paralelliği) ya da katmanların içinden (tensör paralelliği). Her iki yön de "model paralelliği" şemsiyesi altındadır.
:::

## Llama 3 70B kaç GPU'ya bölünmeli?

Katmanlar arası bölmeyle 80 katmanlı bir modeli dağıttığımızı düşünelim. Hesabı sadeleştirmek için katmanların eşit büyüklükte olduğunu ve model durumunun tamamının katmanlarda durduğunu varsayıyoruz. Gerçekte modelin başındaki gömme tablosu ve sonundaki çıkış katmanı da yer tutar.

```python
katman_sayisi = 80              # Llama 3 70B'deki katman sayısı
toplam_durum_gb = 1120          # ağırlık + gradyan + Adam durumları (16 bayt x 70B)
gpu_bellegi = 80

for gpu_sayisi in [4, 8, 16]:
    katman = katman_sayisi // gpu_sayisi
    gb = toplam_durum_gb / gpu_sayisi
    durum = "sığar" if gb < gpu_bellegi else "sığmaz"
    print(f"{gpu_sayisi:>2} GPU: GPU başına {katman:>2} katman, {gb:>5.0f} GB -> {durum}")
```

```text
 4 GPU: GPU başına 20 katman,   280 GB -> sığmaz
 8 GPU: GPU başına 10 katman,   140 GB -> sığmaz
16 GPU: GPU başına  5 katman,    70 GB -> sığar
```

Model durumları ancak 16 GPU'ya bölündüğünde 80 GB'ın altına iniyor. Ama "sığar" sözü yanıltıcıdır: 80 GB'ın 70 GB'ı model durumlarıyla dolarsa aktivasyonlara yalnızca 10 GB kalır. Gerçek bir eğitimde model paralelliği, FSDP ile ve aktivasyonları azaltan yöntemlerle birlikte kullanılır.

## Basit model paralelliği: GPU'lar sırayla çalışır

Katmanları dört GPU'ya dağıttık. Şimdi bir batch'i işleyelim. İleri geçişte veri önce GPU 0'ın katmanlarından geçer, sonuç GPU 1'e gider, oradan GPU 2'ye, oradan GPU 3'e. Geri geçiş ters yönde ilerler: GPU 3'ten GPU 0'a. Kim hangi adımda çalışıyor? Python ile bir zaman tablosu çizelim. `##` çalışan, `..` bekleyen GPU'yu gösteriyor:

```python
gpu_sayisi = 4
calisan = []                                # her adımda hangi GPU çalışıyor?
for g in range(gpu_sayisi):                 # ileri geçiş: GPU 0'dan 3'e
    calisan.append(g)
for g in reversed(range(gpu_sayisi)):       # geri geçiş: GPU 3'ten 0'a
    calisan.append(g)

for g in range(gpu_sayisi):
    satir = " ".join("##" if c == g else ".." for c in calisan)
    print(f"GPU {g}: {satir}")
print(f"her GPU zamanın %{100 / gpu_sayisi:.0f}'inde çalışıyor")
```

```text
GPU 0: ## .. .. .. .. .. .. ##
GPU 1: .. ## .. .. .. .. ## ..
GPU 2: .. .. ## .. .. ## .. ..
GPU 3: .. .. .. ## ## .. .. ..
her GPU zamanın %25'inde çalışıyor
```

`calisan` listesi sekiz adımda hangi GPU'nun iş yaptığını tutar: `[0, 1, 2, 3, 3, 2, 1, 0]`. Her GPU için bu listeye bakıp kendi numarasının geçtiği yerlere `##` koyuyoruz. Tabloda görülen çapraz desen, bu yöntemin temel sorununu gösterir: herhangi bir anda yalnızca bir GPU çalışır. Dört GPU'nun her biri zamanın dörtte üçünü bekleyerek geçirir. Dört GPU'ya para ödeyip bir GPU'nun hızını almış olursunuz.

<LlmNaiveModelParallelTimelineDiagram />

Bu yönteme **basit** (**naive**) model paralelliği denir. Belleği çözer ama hızı çözmez. GPU sayısı arttıkça durum kötüleşir: 16 GPU'da her GPU zamanın yalnızca %6'sında çalışır.

Çözüm, bir fabrikanın yaptığını yapmaktır: banda tek bir büyük ürün koyup bitmesini beklemek yerine, birçok küçük ürünü art arda göndermek. Batch küçük parçalara (**mikro-batch**) bölünür. GPU 0 birinci mikro-batch'i GPU 1'e ilettikten sonra hemen ikinciye başlar. Böylece GPU'lar aynı anda farklı mikro-batch'ler üzerinde çalışır. Bu fikir, 2018'de Google'ın GPipe çalışmasıyla yaygınlaştı ve [Ardışık düzen paralelliği](./pipeline-parallelism) konusunda ayrıntılı anlatılıyor.

::: warning Katmanları bölmek tek başına hızlandırmaz
Modeli dört GPU'ya katman katman bölmek, eğitimi dört kat hızlandırmaz. Mikro-batch'lere bölünmeyen basit model paralelliğinde eğitim, model tek bir dev GPU'ya sığsaydı ne kadar sürecekse en az o kadar sürer. Üstüne GPU'lar arası aktarım eklenir. Model paralelliğinin ilk amacı belleği çözmektir; hız için ardışık düzen çizelgeleri ya da tensör paralelliği gerekir.
:::

## İki yönün iletişim maliyeti

İki kesme yönü, GPU'ların ne sıklıkla ve ne kadar konuştuğu bakımından çok farklıdır.

**Katmanlar arası bölmede** GPU'lar yalnızca sınırlarda konuşur: bir GPU kendi son katmanının çıkışını bir sonraki GPU'ya gönderir. Bu çıkış, her token için bir sayı listesidir. Listenin uzunluğu modelin [gizli boyutudur](./hidden-dimensions); Llama 3 70B'de 8192. Bu sayılar BF16 biçiminde 2 bayt tutar. 8192 token'lık bir dizinin sınırdan geçen verisi şöyle hesaplanır:

8192 token × 8192 sayı × 2 bayt ≈ 134 MB

Bu, veri paralelliğinde her adımda taşınan yüzlerce GB'lık gradyanın yanında küçüktür. Üstelik yalnızca komşu iki GPU arasında, **noktadan noktaya** (**point-to-point**) gönderilir. Bu yüzden katmanlar arası bölme, sunucular arası yavaş bağlantılarda bile iyi çalışır.

**Katman içi bölmede** ise her katmanın içinde GPU'ların sonuçlarını birleştirmesi gerekir. Megatron-LM makalesi (Shoeybi ve diğerleri, 2019), bir Transformer katmanını bölmenin akıllıca bir yolunu bulmuştur: ileri geçişte iki, geri geçişte iki all-reduce. Yine de bu, 80 katmanlı bir modelde her adımda yüzlerce all-reduce demektir. Bu yüzden tensör paralelliği neredeyse her zaman aynı sunucunun içindeki, NVLink ile bağlı GPU'lar arasında yapılır.

| | Katmanlar arası (ardışık düzen) | Katman içi (tensör) |
| --- | --- | --- |
| Her GPU'da | Bir katman grubunun tamamı | Her katmanın bir dilimi |
| İletişim | Yalnızca sınırlarda, komşu GPU'lar arası | Her katmanda, gruptaki bütün GPU'lar arası |
| İletişim türü | Noktadan noktaya | All-reduce |
| Uygun bağlantı | Sunucular arası ağ da olur | Sunucu içi hızlı bağlantı (NVLink) |
| Ana sorun | GPU'ların boşta beklemesi (kabarcık) | Sık iletişim |
| Örnek derece | Llama 3 405B'de 16 aşama | Llama 3 405B'de 8 GPU |

Tablodaki son satır Llama 3 raporundan gelir. Narayanan ve arkadaşlarının 2021 makalesi de tensör paralelliğinin, 8 GPU'lu sunucularda en fazla 8 ile sınırlı tutulmasını önerir.

Megatron-LM'in kendi örneği bu iki fikrin birleşimini gösterir: 8,3 milyar parametreli model, her biri 8 GPU'luk tensör paralel gruplara bölünmüş ve bu gruptan 64 tanesi veri paralel olarak çalıştırılmıştır. Toplam 8 × 64 = 512 GPU eder.

::: tip Akılda tutun
Katmanlar arası bölme az ve seyrek konuşur, ama GPU'ları bekletir. Katman içi bölme GPU'ları bekletmez, ama çok ve sık konuşur. Bu yüzden katman içi bölme sunucunun içinde, katmanlar arası bölme sunucular arasında kullanılır.
:::

## Uzman paralelliği

[Uzman karışımı](./mixture-of-experts) (**MoE**) modellerde üçüncü bir model bölme yolu vardır. Bu modellerde bazı katmanlar tek bir büyük alt ağ yerine birçok "uzman" alt ağ içerir ve her token yalnızca birkaç uzmana gönderilir. **Uzman paralelliğinde** (**expert parallelism**) farklı uzmanlar farklı GPU'lara yerleştirilir. Her token, kendisini işleyecek uzmanın bulunduğu GPU'ya gönderilir ve sonuç geri getirilir. Bu gidiş-geliş, her GPU'nun diğer bütün GPU'larla veri değiştirdiği **all-to-all** adlı bir iletişim işlemiyle yapılır. Uzmanların nasıl seçildiği [Uzman ve yönlendirici ağlar](./expert-and-router-networks) konusunda anlatılıyor.

## Hangi durumda hangi bölme?

Pratikte seçim sırası kabaca şöyledir:

1. **Model, FSDP ile paylaştırıldığında bir GPU'ya sığıyorsa** yalnızca veri paralelliği (FSDP ya da ZeRO) çoğu zaman en basit ve yeterli çözümdür.
2. **Tek bir katmanın hesabı ya da aktivasyonları bile bir GPU için çok büyükse** tensör paralelliği eklenir, sunucunun içinde tutulur.
3. **Model, tensör paralelliğiyle bir sunucuya sığmıyorsa** ardışık düzen paralelliği eklenir ve katmanlar sunuculara dağıtılır.
4. **Dizi çok uzunsa** aktivasyonları bölmek için [Dizi paralelliği](./sequence-parallelism) ve [Bağlam paralelliği](./context-parallelism) eklenir.

Bu sıra bir kural değil, bir başlangıç noktasıdır. Llama 3 405B gibi en büyük eğitimlerde dört yöntem birlikte kullanılır.

## Sık yapılan hatalar

::: warning Katmanları sayıya göre bölüp yükü dengelememek
80 katmanı 4 GPU'ya 20'şer bölmek adil görünür, ama ilk GPU ayrıca modelin girişindeki gömme tablosunu, son GPU da çıkıştaki büyük katmanı ve kayıp hesabını taşır. Bu GPU'lar diğerlerinden daha fazla bellek ve süre harcar. Ardışık bir düzende en yavaş aşama bütün hattın hızını belirler. Bölmeyi katman sayısına göre değil, ölçülen bellek ve süreye göre yapın; gerekirse ilk ve son aşamaya daha az katman verin.
:::

::: warning Tensör paralelliğini sunucular arasına yaymak
Tensör paralelliğinin derecesini 8'den 16'ya çıkarınca, 8 GPU'lu sunucularda her katmandaki all-reduce'lar artık yavaş sunucular arası ağdan geçmek zorunda kalır. Bellek tasarrufu küçük, hız kaybı büyük olur. Tensör paralel grubunu bir sunucunun GPU'larıyla sınırlı tutun; daha fazla bölme gerekiyorsa ardışık düzen paralelliğini kullanın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Model paralelliği | model parallelism | Modelin hesabını GPU'lara bölmenin genel adı. |
| Katman | layer | Modelde art arda dizilmiş, girdisini dönüştürüp bir sonrakine veren birim. |
| Katmanlar arası bölme | inter-layer parallelism | Her GPU'ya bir katman grubunun verilmesi; ardışık düzen paralelliği. |
| Katman içi bölme | intra-layer parallelism | Her katmanın matrislerinin GPU'lara dilimlenmesi; tensör paralelliği. |
| Tensör | tensor | Çok boyutlu sayı tablosu; matris iki boyutlu bir tensördür. |
| Basit model paralelliği | naive model parallelism | Katmanların bölündüğü ama GPU'ların sırayla çalıştığı yöntem. |
| Mikro-batch | micro-batch | Ardışık düzende batch'in bölündüğü küçük parçalar. |
| Noktadan noktaya iletişim | point-to-point communication | Bir GPU'dan tek bir GPU'ya veri gönderme. |
| Uzman paralelliği | expert parallelism | MoE modellerde uzmanların farklı GPU'lara yerleştirilmesi. |
| All-to-all | all-to-all | Her GPU'nun diğer her GPU'ya farklı veri gönderdiği iletişim işlemi. |

## Özet

::: tip Özet
- Model paralelliği, tek GPU'ya sığmayan bir modelin hesabını GPU'lara bölmektir. Model durumlarını paylaştıran FSDP/ZeRO'dan farkı, her GPU'nun modelin yalnızca bir kısmını hesaplamasıdır.
- Model iki yönde kesilir: katmanlar arası (ardışık düzen paralelliği) ve katman içi (tensör paralelliği).
- Basit model paralelliğinde GPU'lar sırayla çalışır; dört GPU'nun her biri zamanın yalnızca %25'inde iş yapar. Mikro-batch'ler bu boşluğu doldurur.
- Katmanlar arası bölmede yalnızca sınırlardaki aktivasyonlar taşınır (8192 token için yaklaşık 134 MB); tensör paralelliğinde ise her katmanda all-reduce gerekir.
- Tensör paralelliği sunucunun içinde, ardışık düzen paralelliği sunucular arasında kullanılır. MoE modellerde uzmanlar ayrıca uzman paralelliğiyle dağıtılır.
:::

## Kaynaklar

- [Shoeybi ve diğerleri (2019): Megatron-LM: Training Multi-Billion Parameter Language Models Using Model Parallelism](https://arxiv.org/abs/1909.08053)
- [Huang ve diğerleri (2018): GPipe: Efficient Training of Giant Neural Networks using Pipeline Parallelism](https://arxiv.org/abs/1811.06965)
- [Narayanan ve diğerleri (2021): Efficient Large-Scale Language Model Training on GPU Clusters Using Megatron-LM](https://arxiv.org/abs/2104.04473)
- [Llama Team, Meta (2024): The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)
