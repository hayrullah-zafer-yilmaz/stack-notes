---
title: Gradyan kontrol noktaları (Gradient Checkpointing)
description: İleri ve geri geçişte aktivasyonların neden saklandığı, aktivasyon belleğinin neye göre büyüdüğü, ara sonuçları atıp geri geçişte yeniden hesaplama fikri, Python ile küçük bir zincirde aynı gradyanı yarı bellekle bulma, √n kuralı ve bellek-süre tablosu, Chen ve arkadaşlarının 2016 sonuçları, seçici yeniden hesaplama, PyTorch'taki kullanım ve sık yapılan hatalar.
---

# Gradyan kontrol noktaları (Gradient Checkpointing)

Bir LLM eğitilirken GPU belleğini yalnızca parametreler doldurmaz. Modelin ileri geçişte ürettiği ara sonuçlar da geri geçişe kadar bellekte bekler ve uzun metinlerde bunlar parametrelerden fazla yer tutabilir. Gradyan kontrol noktaları (**gradient checkpointing**), bu ara sonuçların yalnızca bir kısmını saklayıp geri kalanını gerektiğinde yeniden hesaplayan tekniktir. Bu sayfada neden ara sonuç saklandığını, yeniden hesaplamanın belleği nasıl azalttığını ve bunun bedelinin neden kabaca üçte bir ek süre olduğunu göreceksiniz.

::: info Bu konuda
- İleri geçiş, geri geçiş ve aktivasyon kavramları
- Aktivasyon belleği neden bu kadar büyür?
- Fikir: sakla, at, yeniden hesapla
- Python ile küçük bir zincirde aynı gradyanı yarı bellekle bulmak
- √n kuralı ve bellek-süre tablosu
- Chen ve arkadaşlarının 2016 makalesi ve LLM'lerde seçici yeniden hesaplama
- PyTorch'ta kullanım, rastgelelik ve sık yapılan hatalar
:::

## Önce kavramlar: ileri geçiş, geri geçiş, aktivasyon

Bir LLM'in içi, art arda dizilmiş katmanlardan oluşur. Her katman bir önceki katmanın çıktısını alır, onu bir miktar hesapla dönüştürür ve bir sonrakine verir. Katmanların içinde ne olduğu [Model katmanları](./model-layers) konusundadır. Burada katmanı, bir sayı listesini alıp başka bir sayı listesi veren bir fonksiyon olarak düşünmeniz yeter.

Eğitimin her adımı iki yönde yürür:

1. **İleri geçiş** (**forward pass**): Girdi birinci katmandan son katmana kadar akar. Sonunda modelin tahmini ne kadar yanlış olduğunu ölçen tek bir sayı hesaplanır: kayıp (**loss**).
2. **Geri geçiş** (**backward pass**): Hesap bu kez sondan başa yürür. Her parametre için "bu sayı biraz değişirse kayıp nasıl değişir?" sorusunun cevabı bulunur. Bu cevaba gradyan (**gradient**) denir. Optimize edici, parametreleri gradyanlara bakarak günceller.

Geri geçişte bir katmanın gradyanını hesaplamak için o katmanın ileri geçişte ne ürettiğini bilmek gerekir. Bu ara sonuçlara aktivasyon (**activation**) denir. Bunun nedeni, türevin zincir kuralıdır (**chain rule**): uzun bir hesabın türevi, her adımın kendi küçük türevinin çarpımıdır, ve her küçük türev o adımın girdisine ya da çıktısına bağlıdır.

Bir gündelik benzetme: Uzun bir ormanda yürürken her kavşakta yere bir taş bırakırsınız. Geri dönerken taşları izlersiniz. Taş bırakmazsanız, dönüş yolunu bulmak için ormanın girişinden yeniden yürümeniz gerekir. Aktivasyonlar bu taşlardır. Gradyan ve zincir kuralı ilerideki bir bölümde ayrıntılı anlatılacak. Eğitim adımının çok GPU'lu hali [Dağıtık eğitim](./distributed-training) konusundadır.

::: tip Akılda tutun
Geri geçiş, ileri geçişin ürettiği ara sonuçlara (aktivasyonlara) ihtiyaç duyar. Bu yüzden normal eğitimde bütün aktivasyonlar, geri geçiş onları kullanana kadar bellekte bekler.
:::

## Aktivasyon belleği neden büyür?

Parametrelerin kapladığı yer sabittir: model ne kadar büyükse o kadar. Aktivasyonların kapladığı yer ise o adımda işlenen veriye bağlıdır. Kabaca şu dört şeyin çarpımıyla büyür:

- **Batch boyutu**: Aynı anda kaç metin işleniyorsa, her biri için ayrı aktivasyon tutulur. Toplu iş (**batch**) kavramı [Gradyan biriktirme](./gradient-accumulation) konusunda anlatılır.
- **Dizi uzunluğu**: Her metindeki her token için ayrı aktivasyon tutulur. 8.192 token'lık bir metin, 1.024 token'lık bir metnin 8 katı yer ister. Dikkat (**attention**) hesabının bazı ara sonuçları ise uzunluğun karesiyle büyüyebilir. Dikkat mekanizması [Dikkat başlıkları](./attention-heads) konusundadır.
- **Gizli boyut**: Her token'ı temsil eden sayı listesinin uzunluğu. Ayrıntısı [Gizli boyut](./hidden-dimensions) konusundadır.
- **Katman sayısı**: Her katman kendi aktivasyonlarını üretir.

Bu yüzden aynı model, kısa metinlerle rahatça eğitilirken uzun metinlerde bellek yetmezliğiyle (**out of memory**, kısaca **OOM**) durabilir. [ZeRO optimizasyonu](./zero-optimization) parametreleri, gradyanları ve optimize edici durumunu paylaştırır ama bu sayfanın konusu olan aktivasyonlara dokunmaz. Aktivasyonlar için ayrı bir çözüm gerekir.

::: tip Akılda tutun
Parametre belleği modelin boyutuna, aktivasyon belleği o adımda işlenen veriye bağlıdır: batch boyutu, dizi uzunluğu, gizli boyut ve katman sayısı büyüdükçe aktivasyonlar da büyür.
:::

## Fikir: sakla, at, yeniden hesapla

Tianqi Chen ve arkadaşları 2016'da yayımladıkları "Training Deep Nets with Sublinear Memory Cost" makalesinde basit bir takas önerdi: Bütün aktivasyonları saklamak yerine yalnızca bazılarını saklayın. Bunlara **kontrol noktası** (**checkpoint**) denir. Geri kalanları ileri geçişte kullandıktan sonra atın. Geri geçiş bir parçaya geldiğinde, o parçanın aktivasyonlarını en yakın kontrol noktasından başlayarak yeniden hesaplayın.

Ormandaki benzetmeye dönersek: her kavşağa değil, her dördüncü kavşağa taş bırakırsınız. Dönüşte bir taşa geldiğinizde, oradan ileriye doğru dört kavşaklık yolu yeniden yürür, ara kavşakları öğrenir ve sonra geri dönersiniz. Daha az taş taşırsınız, ama biraz daha fazla yürürsünüz.

<LlmCheckpointRecomputeDiagram />

Bu takasın iki önemli özelliği vardır:

- **Sonuç değişmez.** Yeniden hesaplanan aktivasyonlar, ilk hesaplananların tıpatıp aynısıdır (rastgelelik içeren işlemlerde bunun için özen gerekir; aşağıda anlatılıyor). Gradyanlar da aynı çıkar.
- **Bedel, fazladan hesaptır.** Atılan her aktivasyon geri geçişte bir kez daha üretilir. Bu, kabaca bir ileri geçiş daha yapmak demektir.

::: tip Akılda tutun
Gradyan kontrol noktaları belleği hesapla takas eder: ara sonuçların çoğunu atar, geri geçişte yeniden üretir. Gradyanlar değişmez; değişen yalnızca süre ve bellektir.
:::

## Python ile küçük bir zincir

Fikri çalışan bir örnekle görelim. Aşağıdaki "model", 16 katmanlı bir zincirdir. Her katman tek bir sayı alır, kendi ağırlığıyla çarpar ve sonucu `math.tanh` fonksiyonundan geçirir. `tanh`, her sayıyı -1 ile 1 arasına sıkıştıran yumuşak bir fonksiyondur. Ağırlıklar uydurmadır.

Kod, zincirin çıktısının girdiye göre türevini (gradyanını) iki yolla hesaplar. Zincir kuralına göre bu türev, her katmanın yerel türevinin çarpımıdır. `tanh(w · x)` için yerel türev `w · (1 - çıktı²)` olur, yani her katmanın çıktısını bilmemiz gerekir. Gerçek eğitimde parametrelere göre gradyan aranır, ama ihtiyaç aynıdır: katman çıktıları.

```python
import math

agirliklar = [0.9, 1.1, 0.8, 1.2, 0.7, 1.3, 1.0, 0.95,
              1.05, 0.85, 1.15, 0.75, 1.25, 0.9, 1.1, 1.0]
cagri_sayisi = 0

def katman(i, x):
    global cagri_sayisi
    cagri_sayisi += 1
    return math.tanh(agirliklar[i] * x)

def yerel_turev(i, cikti):
    return agirliklar[i] * (1 - cikti ** 2)

def hepsini_sakla(x):
    ciktilar = []
    for i in range(len(agirliklar)):
        x = katman(i, x)
        ciktilar.append(x)
    gradyan = 1.0
    for i in reversed(range(len(agirliklar))):
        gradyan *= yerel_turev(i, ciktilar[i])
    return gradyan, len(ciktilar)

def kontrol_noktali(x, aralik):
    noktalar = {}
    for i in range(len(agirliklar)):
        if i % aralik == 0:
            noktalar[i] = x
        x = katman(i, x)
    en_fazla = len(noktalar)
    gradyan = 1.0
    for bas in sorted(noktalar, reverse=True):
        x = noktalar[bas]
        parca = []
        for i in range(bas, min(bas + aralik, len(agirliklar))):
            x = katman(i, x)
            parca.append(x)
        en_fazla = max(en_fazla, len(noktalar) + len(parca))
        for j in reversed(range(len(parca))):
            gradyan *= yerel_turev(bas + j, parca[j])
    return gradyan, en_fazla

cagri_sayisi = 0
g1, bellek1 = hepsini_sakla(0.5)
print(f"Hepsini sakla:  gradyan={g1:.6f}  bellek={bellek1}  katman çağrısı={cagri_sayisi}")

cagri_sayisi = 0
g2, bellek2 = kontrol_noktali(0.5, aralik=4)
print(f"Kontrol noktalı: gradyan={g2:.6f}  bellek={bellek2}  katman çağrısı={cagri_sayisi}")
```

```text
Hepsini sakla:  gradyan=0.164977  bellek=16  katman çağrısı=16
Kontrol noktalı: gradyan=0.164977  bellek=8  katman çağrısı=32
```

İki fonksiyonu adım adım okuyalım:

- `hepsini_sakla`, ileri geçişte 16 katmanın çıktısını `ciktilar` listesine yazar. Geri geçişte listeyi sondan başa dolaşır ve yerel türevleri çarpar. Bellekte en fazla 16 değer durur, `katman` 16 kez çağrılır.
- `kontrol_noktali`, ileri geçişte yalnızca 0., 4., 8. ve 12. katmanların girdisini `noktalar` sözlüğüne yazar. Diğer çıktıları hemen unutur. Geri geçişte en sondaki kontrol noktasından (12) başlar. O noktadan dört katmanı yeniden çalıştırır, dört çıktıyı `parca` listesine yazar, türevlerini çarpar. Sonra bir önceki kontrol noktasına (8) geçer ve aynı işi tekrarlar.

Sonuç: gradyan iki yolda da aynı (0.164977). Bellekte aynı anda en fazla 8 değer durdu: 4 kontrol noktası ve o an işlenen parçanın 4 çıktısı. Bedel olarak `katman` 32 kez çağrıldı. İleri geçiş, geri geçişte bir kez daha yapılmış oldu.

`global cagri_sayisi` satırı, fonksiyonun dışarıda tanımlı sayacı artırabilmesi içindir. Yalnızca kaç kez hesap yapıldığını saymak için var.

::: tip Akılda tutun
Kontrol noktalarıyla gradyan aynı çıkar. Değişen iki sayıdır: aynı anda bellekte duran ara sonuç azalır, katmanların çalıştırılma sayısı artar.
:::

## Kontrol noktaları ne sıklıkta konmalı? √n kuralı

Kontrol noktalarını çok sık koyarsanız (her katmana), hiçbir şey kazanmazsınız: her şeyi yine saklıyorsunuzdur. Çok seyrek koyarsanız (yalnızca en başa), geri geçişte bütün zinciri yeniden hesaplarken her şeyi yine aynı anda tutmanız gerekir. En iyi nokta ikisinin arasındadır.

n katmanlı bir zincirde her k katmanda bir kontrol noktası koyduğunuzu düşünün. Bellekte n/k kontrol noktası durur, artı o an yeniden hesaplanan parçanın k çıktısı. Toplam **n/k + k** olur. Bu toplam, k = √n olduğunda en küçük değerini alır. Chen ve arkadaşlarının makalesinin adındaki "doğrusal altı bellek" (**sublinear memory**) buradan gelir: n katmanlı bir ağ için bellek n'e değil, kabaca √n'e bağlıdır.

Süreyi de hesaba katmak için yaygın bir kabul kullanalım: geri geçiş, ileri geçişin yaklaşık iki katı sürer. İleri geçişin süresine 1 birim derseniz, normal bir adım 1 birim ileri + 2 birim geri = 3 birim sürer. Kontrol noktalı bir adım buna 1 ileri geçiş daha ekler ve 4 birim sürer. 4 / 3 ≈ 1,33 eder. Aşağıdaki kod 64 katmanlı bir model için tabloyu çıkarır. Bellek, saklanan ara sonuç sayısıdır.

```python
import math

n = 64
ileri = n
geri = 2 * n

print(f"{'yöntem':<22}{'bellek':>8}{'süre':>8}")
print(f"{'hepsini sakla':<22}{n:>8}{1.0:>7.2f}x")
for aralik in [2, 4, 8, 16, 32]:
    bellek = n // aralik + aralik
    sure = (ileri + geri + n) / (ileri + geri)
    print(f"{'her ' + str(aralik) + ' katmanda bir':<22}{bellek:>8}{sure:>7.2f}x")

print("En az bellek için aralık ≈ √n =", math.isqrt(n))
```

```text
yöntem                  bellek    süre
hepsini sakla               64   1.00x
her 2 katmanda bir          34   1.33x
her 4 katmanda bir          20   1.33x
her 8 katmanda bir          16   1.33x
her 16 katmanda bir         20   1.33x
her 32 katmanda bir         34   1.33x
En az bellek için aralık ≈ √n = 8
```

`f"{...:<22}"` metni 22 karakterlik bir alana sola yaslar, `:>8` ise sağa yaslar; tablonun hizalı görünmesi bundandır. `math.isqrt(n)`, n'in tam sayı karekökünü verir.

Tablo iki şey söylüyor. Birincisi, bellek bir U çizer: aralık 8 iken 16 değere iner, aralık büyüdükçe yeniden artar. 64 değeri saklamak yerine 16 değer saklamak, aktivasyon belleğini 4 kat azaltır. İkincisi, kontrol noktalı her seçenekte süre aynıdır: yaklaşık 1,33 kat, yani üçte bir fazla. Çünkü hangi aralığı seçerseniz seçin, atılan aktivasyonların toplamı kabaca bir ileri geçiş kadardır.

<LlmCheckpointMemoryDiagram />

Makalenin kendi sonuçları da bu tabloya uyar. Chen ve arkadaşlarına göre 1.000 katmanlı bir görüntü tanıma ağının (ResNet) belleği 48 GB'tan 7 GB'a indi, karşılığında çalışma süresi yaklaşık yüzde 30 arttı. Makale daha da ileri gidip belleği log n'e indiren bir sürümü de anlatır; o sürümde ek hesap daha fazladır. ZeRO makalesi de aktivasyon kontrol noktaları için aynı tahmini verir: aktivasyon belleği kabaca karekök oranında azalır, ek hesap yaklaşık yüzde 33'tür.

::: tip Akılda tutun
n katmanlı bir modelde her √n katmanda bir kontrol noktası koymak aktivasyon belleğini kabaca n'den 2√n'e indirir. Bedeli yaklaşık bir ileri geçiş, yani adım başına üçte bir ek süredir.
:::

## LLM'lerde pratik: katman sınırları ve seçici yeniden hesaplama

Gerçek bir LLM'de kontrol noktaları genellikle her Transformer bloğunun girişine konur. Transformer bloğu, LLM'leri oluşturan ve art arda tekrarlanan katman grubudur; ayrıntısı [Model mimarisi](./model-architecture) konusundadır. Bir bloğun içinde onlarca ara sonuç üretilir, ama bloğun girişi tek bir sayı tablosudur. Yalnızca girişi saklayıp bloğun içini geri geçişte yeniden hesaplamak, bellekten büyük kazanç sağlar.

Her şeyi yeniden hesaplamak ise pahalıdır. NVIDIA araştırmacıları (Korthikanti ve arkadaşları, 2022), Transformer bloğundaki ara sonuçların eşit olmadığını gösterdi. Bazıları çok yer kaplar ama hesaplanması ucuzdur, bazıları az yer kaplar ama pahalıdır. Yalnızca "çok yer kaplayan ve ucuz" olanları yeniden hesaplamaya **seçici yeniden hesaplama** (**selective activation recomputation**) denir. Makaleye göre bu yöntem, dizi paralelliğiyle birlikte aktivasyon belleğini 5 kat azalttı ve yeniden hesaplamanın getirdiği ek süreyi yüzde 90'dan fazla düşürdü. 2.240 A100 GPU'da eğitilen 530 milyar parametreli bir modelde donanımdan yararlanma oranı yüzde 42,1'den yüzde 54,2'ye çıktı. Dizi paralelliği [Dizi paralelliği](./sequence-parallelism) konusundadır.

Kontrol noktaları başka tekniklerle de birleşir. ZeRO makalesindeki ZeRO-R bölümü, model paralelliği kullanılan sistemlerde kontrol noktalarını GPU'lar arasında paylaştırmayı ve istenirse CPU belleğine aktarmayı önerir. [Gradyan biriktirme](./gradient-accumulation) ile birlikte kullanıldığında ise küçük mikro batch'ler ve az aktivasyon belleğiyle büyük batch'lerin etkisi elde edilir.

::: tip Akılda tutun
LLM'lerde kontrol noktası genellikle her bloğun girişine konur. Hepsini değil, yalnızca çok yer kaplayıp ucuz hesaplanan ara sonuçları yeniden hesaplamak, bellek kazancının çoğunu çok daha az ek süreyle verir.
:::

## PyTorch'ta kullanım

PyTorch'ta bu teknik `torch.utils.checkpoint` modülüyle kullanılır. Belgelere göre `checkpoint` fonksiyonuna verilen bir kod parçasının ürettiği ara sonuçlar geri geçişe kadar saklanmaz; geri geçişte bu parça yeniden çalıştırılarak gerekli değerler yeniden üretilir. Yalnızca parçanın girdileri saklanır. Art arda dizilmiş katmanlar için `checkpoint_sequential` fonksiyonu modeli verilen sayıda parçaya böler ve son parça dışındakilerin ara sonuçlarını saklamaz.

Belgeler iki ayrıntının altını çizer. Birincisi, `checkpoint` fonksiyonunun iki uygulaması vardır ve `use_reentrant` parametresiyle seçilir. Belgeler `use_reentrant=False` kullanılmasını önerir ve bu parametrenin açıkça verilmesini ister; gelecekteki bir sürümde verilmezse hata verileceğini söyler. İkincisi rastgelelikle ilgilidir.

::: warning Rastgele işlemler yeniden hesaplamada farklı sonuç verebilir
Bazı katmanlar eğitim sırasında rastgele davranır. Örneğin **dropout**, her adımda rastgele seçilen bazı değerleri sıfırlar. Yeniden hesaplamada rastgele sayı üreticisi farklı bir yerden devam ederse, ikinci hesap ilkinden farklı değerleri sıfırlar ve gradyanlar yanlış olur. PyTorch bu yüzden varsayılan olarak (`preserve_rng_state=True`) rastgele sayı üreticisinin durumunu saklar ve yeniden hesaplamadan önce geri yükler. Bu seçeneği hız için kapatırsanız tekrarlanabilirliği kaybedersiniz. Kendi yeniden hesaplama kodunuzu yazıyorsanız aynı önlemi siz almalısınız.
:::

::: warning "Gradyan kontrol noktası" ile "eğitim kontrol noktası" farklı şeylerdir
İngilizcede ikisine de **checkpoint** denir ve bu sık karışıklığa yol açar. Gradyan kontrol noktası, tek bir eğitim adımının içinde bellekte tutulan birkaç ara sonuçtur ve adım bitince silinir. Eğitim kontrol noktası ise eğitimin kaldığı yerden sürebilmesi için model ağırlıklarının ve optimize edici durumunun diske kaydedilmesidir. İkincisi [Eğitim kontrol noktaları](./training-checkpoints) konusundadır. Literatürde birincisi için **activation checkpointing** ve **activation recomputation** adları da kullanılır.
:::

::: warning Çıkarımda işe yaramaz
Gradyan kontrol noktaları yalnızca eğitimde, yani geri geçiş olduğunda anlamlıdır. Eğitilmiş bir modeli yalnızca çalıştırırken (çıkarım, **inference**) geri geçiş yoktur ve ara sonuçlar zaten hemen atılabilir. Çıkarımda belleği dolduran başka şeyler vardır; örneğin üretilen token'lar için tutulan önbellek [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda anlatılır.
:::

::: tip Akılda tutun
Gradyan kontrol noktalarını, bellek yetmediği için batch boyutunu ya da dizi uzunluğunu küçültmek zorunda kaldığınızda açın. Bellek yetiyorsa açmayın: eğitimi yaklaşık üçte bir yavaşlatır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Gradyan kontrol noktaları | Gradient checkpointing, activation checkpointing | Ara sonuçların yalnızca bir kısmını saklayıp geri kalanını geri geçişte yeniden hesaplama tekniği. |
| Kontrol noktası | Checkpoint | Saklanan ve yeniden hesaplamanın başladığı ara sonuç. |
| Aktivasyon | Activation | İleri geçişte üretilen ve geri geçiş için gereken ara sonuç. |
| İleri geçiş | Forward pass | Girdinin ilk katmandan son katmana akıp kaybın hesaplandığı aşama. |
| Geri geçiş | Backward pass | Gradyanların sondan başa doğru hesaplandığı aşama. |
| Zincir kuralı | Chain rule | Art arda yapılan işlemlerin türevinin, her adımın türevinin çarpımı olması. |
| Yeniden hesaplama | Recomputation | Atılmış bir ara sonucu gerektiğinde yeniden üretmek. |
| Seçici yeniden hesaplama | Selective activation recomputation | Yalnızca çok yer kaplayıp ucuz hesaplanan ara sonuçları yeniden hesaplamak. |
| Doğrusal altı bellek | Sublinear memory | Belleğin katman sayısından daha yavaş (örneğin karekökle) büyümesi. |
| Bellek yetmezliği | Out of memory (OOM) | GPU belleğinin dolması nedeniyle hesabın durması. |

## Özet

::: tip Özet
- Geri geçiş, ileri geçişte üretilen ara sonuçlara (aktivasyonlara) ihtiyaç duyar. Normal eğitimde bunların hepsi bellekte bekler.
- Aktivasyon belleği batch boyutu, dizi uzunluğu, gizli boyut ve katman sayısıyla büyür; uzun metinlerde parametre belleğini geçebilir.
- Gradyan kontrol noktaları yalnızca bazı ara sonuçları saklar, diğerlerini geri geçişte en yakın kontrol noktasından yeniden hesaplar. Gradyanlar değişmez.
- n katmanlı bir modelde her √n katmanda bir kontrol noktası, belleği kabaca n'den 2√n'e indirir. Bedeli yaklaşık bir ileri geçiş, yani üçte bir ek süredir.
- Chen ve arkadaşları (2016), 1.000 katmanlı bir ağda belleği 48 GB'tan 7 GB'a, yaklaşık yüzde 30 ek süreyle indirdi.
- Seçici yeniden hesaplama (Korthikanti ve ark., 2022) yalnızca ucuz ve büyük ara sonuçları yeniden hesaplayarak ek süreyi büyük ölçüde azaltır.
- PyTorch'ta `torch.utils.checkpoint` kullanılır; belgeler `use_reentrant=False` önerir ve rastgelelik için üretici durumunu varsayılan olarak saklar.
- Bu teknik eğitim kontrol noktalarıyla karıştırılmamalıdır ve çıkarımda işe yaramaz.
:::

## Kaynaklar

- [Chen ve ark. (2016): Training Deep Nets with Sublinear Memory Cost (arXiv)](https://arxiv.org/abs/1604.06174)
- [Korthikanti ve ark. (2022): Reducing Activation Recomputation in Large Transformer Models (arXiv)](https://arxiv.org/abs/2205.05198)
- [Rajbhandari ve ark. (2019): ZeRO: Memory Optimizations Toward Training Trillion Parameter Models (arXiv)](https://arxiv.org/abs/1910.02054)
- [PyTorch belgeleri: torch.utils.checkpoint](https://docs.pytorch.org/docs/2.15/checkpoint.html)
