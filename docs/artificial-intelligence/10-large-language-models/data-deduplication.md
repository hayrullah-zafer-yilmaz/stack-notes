---
title: Yinelenen verinin ayıklanması (Data Deduplication)
description: Eğitim verisinde yinelenen metnin kaynakları ve zararları, Lee ve diğerleri (2021) bulguları, tam kopyaları hashlib ile bulmak, normalleştirme, kiremitler ve Jaccard benzerliği, MinHash imzası ve LSH kovaları, alt dizi tekilleştirme, FineWeb ve Gopher ayarları ve aşırı tekilleştirmenin riski.
---

# Yinelenen verinin ayıklanması (Data Deduplication)

Web'de aynı metin defalarca bulunur: aynı haber yüzlerce sitede, aynı çerez uyarısı milyonlarca sayfada, aynı lisans metni binlerce kod deposunda. Bu kopyalar eğitim verisine olduğu gibi girerse model onları ezberler ve hesaplama bütçesi boşa harcanır. Yinelenen verinin ayıklanması, kısaca tekilleştirme (**deduplication**), aynı ya da çok benzer metinlerden yalnızca birini bırakma işidir. Bu sayfada tam kopyaları özet fonksiyonlarıyla, yakın kopyaları ise MinHash ile nasıl bulacağınızı Python örnekleriyle göreceksiniz.

::: info Bu konuda
- Yinelenen metin nereden gelir, neden zararlıdır?
- Üç tür yineleme: tam kopya, yakın kopya, ortak alt dizi
- Tam kopyaları `hashlib` ile bulmak ve normalleştirmenin önemi
- Kiremitler ve Jaccard benzerliği
- MinHash: benzerliği kısa bir imzayla tahmin etmek
- LSH kovaları: milyarlarca belgede benzer çiftleri bulmak
- Ne kadar tekilleştirme fazladır?
:::

## Yinelenen metin nereden gelir?

Bir web taraması, birbirinden bağımsız sayfaları değil, birbirini kopyalayan bir ağı toplar. Yinelemenin tipik kaynakları şunlardır:

- **Ayna siteler ve kopyalanan içerik:** Bir haber ajansının metni onlarca haber sitesinde aynen yayımlanır. Bir blog yazısı başka sitelere izinli ya da izinsiz kopyalanır.
- **Kalıp metinler:** Çerez uyarıları, gizlilik politikaları, alt bilgiler ve "Tüm hakları saklıdır" satırları milyonlarca sayfada tekrar eder.
- **Şablonla üretilmiş sayfalar:** Bir e-ticaret sitesinde yalnızca ürün adı değişen binlerce sayfa vardır.
- **Kod depoları:** Aynı kütüphane, aynı lisans dosyası ve aynı yapılandırma dosyası sayısız depoda kopyalanmıştır.
- **Tekrarlanan taramalar:** Common Crawl her taramada web'i yeniden gezer. Değişmeyen bir sayfa birçok taramada aynen yer alır.

Bu kopyalar beklenenden çok daha yaygındır. Katherine Lee ve arkadaşlarının 2021'de yayımladığı "Deduplicating Training Data Makes Language Models Better" makalesi, Google'ın C4 veri kümesinde 61 kelimelik tek bir İngilizce cümlenin 60.000'den fazla kez geçtiğini buldu.

## Yineleme neden zararlıdır?

Bir LLM, ön eğitimde metnin devamını tahmin etmeyi öğrenir (ayrıntılar: [Ön eğitim](./pretraining)). Aynı metni binlerce kez görürse, o metnin devamını tahmin etmenin en kolay yolu onu kelimesi kelimesine ezberlemektir. Bu ezber üç soruna yol açar.

**Model ezberlediğini tekrarlar.** Lee ve arkadaşları, tekilleştirilmemiş veriyle eğitilen modellerin, istem (**prompt**) verilmeden serbestçe ürettikleri metnin %1'inden fazlasının eğitim verisinden kelimesi kelimesine kopya olduğunu gösterdi. Tekilleştirilmiş veriyle eğitilen modeller ezberlenmiş metni on kat daha az üretti.

**Hesaplama boşa gider.** Eğitim bütçesi, modelin görebileceği token sayısıyla ölçülür. Token, modelin okuduğu metin parçasıdır; bir kelime ya da kelime parçası gibi düşünebilirsiniz (ayrıntılar: [Tokenizasyon hattı](./tokenization-pipeline)). Aynı çerez uyarısını bir milyon kez okumak, o bütçeyi yeni bir şey öğretmeyen metne harcamaktır. Aynı çalışmada tekilleştirilmiş veriyle eğitilen modeller aynı ya da daha iyi doğruluğa daha az eğitim adımıyla ulaştı.

**Ölçümler bozulur.** Aynı metin hem eğitim verisinde hem de modeli sınamak için ayrılan doğrulama verisinde bulunursa, model sınavın cevaplarını önceden görmüş olur. Lee ve arkadaşları, standart veri kümelerinin doğrulama bölümlerinin %4'ten fazlasının eğitim bölümüyle örtüştüğünü buldu; C4'te bu oran %4,6'ydı. Bu sorun [Veri kirlenmesi](./data-contamination) konusunda ayrıntılı anlatılır.

::: danger Ezberlenen metin dışarı sızar
Yinelenen bir metin yalnızca boşa harcanan bütçe değildir. Bir e-posta imzası, bir telefon numarası ya da telifli bir kitabın bir sayfası verinin içinde yüzlerce kez geçerse, modelin onu ezberleyip başka bir kullanıcıya aynen yazma olasılığı artar. Tekilleştirme, kişisel verinin ve telifli metnin sızma riskini azaltan en etkili önlemlerden biridir. Ama tek başına yeterli değildir; kişisel verinin maskelenmesi için [Veri kümesi filtreleme](./dataset-filtering) konusuna bakın.
:::

::: tip Akılda tutun
Yinelenen veri, modeli ezbere iter, bütçeyi boşa harcar ve ölçümleri bozar. Tekilleştirme, aynı içerikten yalnızca bir kopya bırakarak bu üç sorunu birden azaltır.
:::

## Üç tür yineleme

| Tür | Örnek | Nasıl bulunur? |
| --- | --- | --- |
| Tam kopya | Aynı haber iki sitede harfi harfine aynı | Belgenin özet değeri (hash) karşılaştırılır |
| Yakın kopya | Aynı haber, bir kelimesi ya da tarih satırı farklı | Kiremitler, Jaccard benzerliği, MinHash |
| Ortak alt dizi | Farklı belgelerin içinde aynı uzun paragraf | Sonek dizisi gibi metin dizinleri |

Gerçek hatlarda bu yöntemler çoğu zaman sırayla uygulanır. DeepMind'ın 2021'deki MassiveText veri kümesinde önce tam kopyalar atıldı, sonra yakın kopyalar MinHash ile bulundu. Bu sayfanın geri kalanı bu üç türü sırayla anlatıyor.

## Tam kopyaları bulmak

Milyarlarca belgeyi birbiriyle harf harf karşılaştırmak imkansızdır. Bunun yerine her belgenin bir parmak izi çıkarılır. Bu parmak izine özet değeri (**hash**) denir. Özet fonksiyonu, uzunluğu ne olursa olsun bir metni sabit uzunlukta bir sayıya ya da harf dizisine çevirir. Aynı metin her zaman aynı özeti verir; tek bir harfi farklı olan metin ise bambaşka bir özet verir.

Özetleri bir kümede (**set**) tutarsanız, "bu belgeyi daha önce gördüm mü?" sorusunu belge sayısından bağımsız olarak hızlıca cevaplayabilirsiniz. Python'un standart kütüphanesindeki `hashlib` modülü bunun için kullanılabilir:

```python
import hashlib

belgeler = [
    "İstanbul'da yarın yağmur bekleniyor.",
    "Ankara'da hava güneşli olacak.",
    "İstanbul'da yarın yağmur bekleniyor.",
    "istanbul'da  yarın yağmur bekleniyor. ",
]

def parmak_izi(metin):
    return hashlib.sha256(metin.encode("utf-8")).hexdigest()

gorulen = set()
tekiller = []
for metin in belgeler:
    iz = parmak_izi(metin)
    if iz in gorulen:
        print("tekrar atlandı:", iz[:12])
        continue
    gorulen.add(iz)
    tekiller.append(metin)

print(len(belgeler), "->", len(tekiller))
```

```text
tekrar atlandı: f6670bb08159
4 -> 3
```

`parmak_izi`, metni önce UTF-8 baytlarına çevirir (`encode`), sonra SHA-256 özetini 64 karakterlik onaltılık bir metin olarak döndürür (`hexdigest`). `hashlib` metin değil bayt ister; `hashlib.sha256("abc")` yazarsanız `# ✗ TypeError: Strings must be encoded before hashing` hatası alırsınız. Döngü her belgenin özetine bakar ve daha önce görülmüşse belgeyi atlar.

Üçüncü belge birincinin tam kopyası olduğu için atlandı. Dördüncü belge ise kalmıştır, çünkü küçük "i" ile başlıyor, içinde çift boşluk var ve sonunda bir boşluk duruyor. Bir insan için aynı cümledir, ama baytları farklı olduğu için özeti de farklıdır.

### Önce normalleştirin

Bu sorunu çözmek için özet almadan önce metni normalleştirirsiniz (**normalization**): büyük-küçük harf farkını kaldırır, boşlukları tekleştirirsiniz. Türkçede burada bir tuzak vardır. Python'un `lower()` metodu "I" harfini "i"ye çevirir (Türkçede "ı" olmalıdır) ve "İ" harfini "i" ile görünmez bir nokta işaretine böler. Bu yüzden Türkçe metinde bu iki harfi önce kendiniz çevirmeniz gerekir:

```python
import hashlib

belgeler = [
    "İstanbul'da yarın yağmur bekleniyor.",
    "Ankara'da hava güneşli olacak.",
    "İstanbul'da yarın yağmur bekleniyor.",
    "istanbul'da  yarın yağmur bekleniyor. ",
]

def normallestir(metin):
    metin = metin.replace("I", "ı").replace("İ", "i").lower()
    return " ".join(metin.split())

def parmak_izi(metin):
    return hashlib.sha256(normallestir(metin).encode("utf-8")).hexdigest()

izler = {parmak_izi(m) for m in belgeler}
print(len(belgeler), "->", len(izler))  # → 4 -> 2
```

`normallestir` önce Türkçe büyük harfleri doğru küçük harflere çevirir, sonra `lower()` ile kalanları küçültür. `split()` metni boşluklardan böler ve baştaki, sondaki ve tekrar eden boşlukları atar; `" ".join` parçaları tek boşlukla birleştirir. Artık üç İstanbul cümlesi aynı özeti verir ve geriye iki farklı belge kalır.

::: warning Normalleştirme yalnızca karşılaştırma içindir
Özet almak için metni küçük harfe çevirmek, modele küçük harfli metin vermek anlamına gelmez. Normalleştirilmiş metni yalnızca parmak izi hesaplamak için kullanın; eğitim verisine belgenin orijinal halini koyun. Aksi halde model büyük harf kullanmayı ve doğru boşlukları öğrenemez. Türkçe harflerin tokenizasyondaki yeri: [Tokenizasyon hattı](./tokenization-pipeline).
:::

::: tip Akılda tutun
Tam kopyalar, normalleştirilmiş metnin özetiyle bulunur. Özetler bir kümede tutulur ve her belge için tek bir "daha önce gördüm mü?" sorusu sorulur.
:::

## Yakın kopyalar: kiremitler ve Jaccard benzerliği

İki haber sitesi aynı ajans haberini yayımlarken biri bir kelimeyi değiştirmiş olabilir. Tek bir kelime farkı, özetleri tamamen farklı yapar. Yakın kopyaları bulmak için belgeleri parçalara bölüp parçaların ne kadarının ortak olduğuna bakarız.

Bu parçalara kiremit (**shingle**) denir: metindeki art arda gelen n kelimelik gruplar. Ad, çatıdaki üst üste binen kiremitlerden gelir; ardışık gruplar da birbirinin üstüne biner. "bugün hava çok güzel" cümlesinin 3 kelimelik kiremitleri "bugün hava çok" ve "hava çok güzel"dir.

İki belgenin kiremit kümeleri ne kadar örtüşüyor? Bunu ölçen sayıya Jaccard benzerliği (**Jaccard similarity**) denir:

> J(A, B) = ortak kiremit sayısı / toplam farklı kiremit sayısı

İki küme aynıysa J = 1, hiç ortak elemanları yoksa J = 0 olur.

```python
def kiremitler(metin, n=3):
    kel = metin.lower().replace(".", "").replace(",", "").split()
    return {" ".join(kel[i:i + n]) for i in range(len(kel) - n + 1)}

def jaccard(a, b):
    return len(a & b) / len(a | b)

haber_a = "Meteoroloji yarın İstanbul ve Kocaeli için kuvvetli yağış uyarısı yaptı. Vatandaşların dikkatli olması istendi."
haber_b = "Meteoroloji yarın İstanbul ve Kocaeli için kuvvetli yağış uyarısı yaptı. Vatandaşların tedbirli olması istendi."
haber_c = "Belediye, hafta sonu sahil yolunda bisiklet etkinliği düzenleyeceğini duyurdu."

ka, kb, kc = kiremitler(haber_a), kiremitler(haber_b), kiremitler(haber_c)
print(len(ka), len(kb))                      # → 12 12
print(sorted(ka - kb))
print(round(jaccard(ka, kb), 3))             # → 0.6
print(round(jaccard(ka, kc), 3))             # → 0.0
```

```text
12 12
['dikkatli olması istendi', 'vatandaşların dikkatli olması', 'yaptı vatandaşların dikkatli']
0.6
0.0
```

`kiremitler`, noktalamayı atıp metni kelimelere böler ve her konumdan başlayan 3 kelimelik grupları bir kümeye koyar. 14 kelimelik bir metinden 12 kiremit çıkar. `a & b` iki kümenin kesişimini, `a | b` birleşimini verir.

İki haber yalnızca bir kelimede ("dikkatli" ve "tedbirli") farklıdır, ama bu tek kelime üç kiremidi birden değiştirir. A'nın 12 kiremidinden 9'u B'de de vardır; iki kümenin birleşiminde 15 farklı kiremit bulunur. Benzerlik 9/15 = 0,6 olur. İlgisiz haber C ile benzerlik 0'dır.

Bir eşik seçersiniz: örneğin Gopher'ın MassiveText veri kümesinde 13 kelimelik kiremitlerle ölçülen Jaccard benzerliği 0,8'i geçen iki belgeden biri rastgele atıldı.

### Neden doğrudan karşılaştıramayız?

Bu yöntem iki belge için kolaydır. Ama bir milyar belgeniz varsa, her belgeyi her belgeyle karşılaştırmak yaklaşık 10⁹ × 10⁹ / 2 = 5 × 10¹⁷ çift eder. Saniyede bir milyar çift karşılaştırabilen bir sistem bile bu işi yaklaşık 16 yılda bitirir. Üstelik her belgenin bütün kiremitlerini bellekte tutmak da çok yer kaplar. İki şeye ihtiyacımız var: her belgeyi kısa bir imzayla özetlemek ve yalnızca benzer olma olasılığı yüksek çiftleri karşılaştırmak. İlkini MinHash, ikincisini LSH kovaları sağlar.

::: tip Akılda tutun
Yakın kopyalar, kiremit kümelerinin örtüşmesiyle ölçülür. Tek bir kelime farkı n kiremidi birden değiştirir; bu yüzden eşikler 1'in epey altında seçilir.
:::

## MinHash: benzerliği kısa bir imzayla tahmin etmek

MinHash, Andrei Broder'ın 1997'de yayımladığı bir yöntemdir. İlk olarak AltaVista arama motorunda, arama sonuçlarındaki yinelenen web sayfalarını bulmak için kullanıldı.

Fikir şaşırtıcı derecede basittir. Bir özet fonksiyonu seçin ve bir belgenin bütün kiremitlerinin özetini hesaplayın. Bunların **en küçüğünü** alın. Aynı işi ikinci belge için de yapın. İki belgenin en küçük özet değerlerinin aynı çıkma olasılığı, tam olarak iki belgenin Jaccard benzerliğine eşittir.

Neden? İki belgenin kiremitlerinin birleşimini düşünün. Özet fonksiyonu bu kiremitleri rastgele bir sıraya dizer gibidir. Birleşimdeki en küçük özetli kiremit, ortak kiremitlerden biriyse iki belgenin en küçüğü aynı çıkar; değilse farklı çıkar. Birleşimdeki her kiremidin en küçük olma şansı eşit olduğundan, bu olasılık ortak kiremit sayısının birleşimdeki kiremit sayısına oranıdır. Bu da Jaccard benzerliğinin tanımıdır.

Tek bir özet fonksiyonu yalnızca "aynı" ya da "farklı" cevabı verir. Bu yüzden k farklı özet fonksiyonu kullanılır ve her belge k sayılık bir imzayla (**signature**) özetlenir. İki imzada aynı çıkan sütunların oranı, Jaccard benzerliğinin tahminidir.

<LlmDedupMinhashDiagram />

Aşağıdaki kod, `blake2b` özet fonksiyonunu farklı tohum değerleriyle (`0:`, `1:`, `2:` ... önekleriyle) çalıştırarak k farklı özet fonksiyonu elde ediyor:

```python
import hashlib

def kiremitler(metin, n=3):
    kel = metin.lower().replace(".", "").replace(",", "").split()
    return {" ".join(kel[i:i + n]) for i in range(len(kel) - n + 1)}

def ozet_degeri(tohum, kiremit):
    veri = f"{tohum}:{kiremit}".encode("utf-8")
    return int.from_bytes(hashlib.blake2b(veri, digest_size=8).digest(), "big")

def minhash_imzasi(kume, k):
    return [min(ozet_degeri(tohum, s) for s in kume) for tohum in range(k)]

def tahmini_benzerlik(imza_a, imza_b):
    ayni = sum(x == y for x, y in zip(imza_a, imza_b))
    return ayni / len(imza_a)

haber_a = "Meteoroloji yarın İstanbul ve Kocaeli için kuvvetli yağış uyarısı yaptı. Vatandaşların dikkatli olması istendi."
haber_b = "Meteoroloji yarın İstanbul ve Kocaeli için kuvvetli yağış uyarısı yaptı. Vatandaşların tedbirli olması istendi."
haber_c = "Belediye, hafta sonu sahil yolunda bisiklet etkinliği düzenleyeceğini duyurdu."

ka, kb, kc = kiremitler(haber_a), kiremitler(haber_b), kiremitler(haber_c)
for k in (16, 64, 256):
    ia, ib, ic = minhash_imzasi(ka, k), minhash_imzasi(kb, k), minhash_imzasi(kc, k)
    print(k, round(tahmini_benzerlik(ia, ib), 3), round(tahmini_benzerlik(ia, ic), 3))
```

```text
16 0.688 0.0
64 0.625 0.0
256 0.602 0.0
```

`ozet_degeri`, tohumu ve kiremidi birleştirip 8 baytlık bir `blake2b` özeti alır ve onu bir tam sayıya çevirir. Tohum değiştikçe aynı kiremit bambaşka bir sayı verir; böylece tek bir fonksiyondan k farklı özet fonksiyonu elde ederiz. `minhash_imzasi`, her tohum için kümedeki en küçük özeti alır ve k sayılık listeyi döndürür. `tahmini_benzerlik`, iki imzada aynı olan sütunları sayar.

Gerçek Jaccard benzerliği 0,6'ydı. 16 sayılık imza 0,688 tahmin ediyor, 64 sayılık imza 0,625, 256 sayılık imza 0,602. İmza uzadıkça tahmin gerçeğe yaklaşır. Tahminin beklenen hatası yaklaşık 1/√k ile orantılıdır: 4 kat uzun imza, hatayı yaklaşık yarıya indirir. İlgisiz haber C ile tahmin her durumda 0'dır.

Kazancın büyüklüğü, belge uzadıkça belirginleşir. Bin kelimelik bir belgenin yaklaşık bin kiremidi vardır; imzası ise birkaç yüz sayıdır ve belge ne kadar uzun olursa olsun aynı boyda kalır.

::: tip Akılda tutun
MinHash, her belgeyi k sayılık sabit boyutlu bir imzaya indirir. İki imzada aynı çıkan sütunların oranı, Jaccard benzerliğini tahmin eder; k büyüdükçe tahmin iyileşir.
:::

## LSH kovaları: hangi çiftlere bakacağız?

İmzalar kısa olsa da milyarlarca belgeyi ikişer ikişer karşılaştırmak hala imkansızdır. Bu sorunu yere duyarlı özetleme (**locality-sensitive hashing**, kısaca **LSH**) çözer. Benzer belgelerin aynı kovaya, farklı belgelerin farklı kovalara düşmesini sağlayan bir yöntemdir.

Uygulaması şöyledir. Uzun imza, eşit parçalara bölünür. Örneğin 112 sayılık bir imza, her biri 8 sayılık 14 parçaya ayrılır. Her parça için bir kova tablosu tutulur ve parçası **tamamen aynı** olan belgeler aynı kovaya düşer. İki belge, 14 parçadan en az birinde aynı kovaya düşerse aday çift (**candidate pair**) olur. Yalnızca aday çiftler ayrıntılı olarak karşılaştırılır.

Benzerliği s olan iki belgenin bir parçadaki 8 sayısının hepsinin aynı çıkma olasılığı s⁸'dir. 14 parçanın hiçbirinde eşleşmeme olasılığı (1 − s⁸)¹⁴'tür. Aday olma olasılığı bunun tersidir:

```python
def aday_olasiligi(benzerlik, kova, satir):
    return 1 - (1 - benzerlik ** satir) ** kova

for s in (0.5, 0.6, 0.7, 0.75, 0.8, 0.9):
    print(f"benzerlik {s:.2f} -> aday olma olasılığı {aday_olasiligi(s, 14, 8):.3f}")
```

```text
benzerlik 0.50 -> aday olma olasılığı 0.053
benzerlik 0.60 -> aday olma olasılığı 0.211
benzerlik 0.70 -> aday olma olasılığı 0.565
benzerlik 0.75 -> aday olma olasılığı 0.772
benzerlik 0.80 -> aday olma olasılığı 0.924
benzerlik 0.90 -> aday olma olasılığı 1.000
```

`benzerlik ** satir`, bir parçanın tamamen aynı çıkma olasılığıdır. `(1 - ...) ** kova`, hiçbir parçanın eşleşmeme olasılığıdır. Sonuç, benzerlik 0,5'ten 0,9'a çıkarken %5'ten neredeyse %100'e sıçrar. Son satırdaki 1.000 yuvarlanmış bir değerdir; gerçek değer 0,9996 civarındadır.

<LlmDedupLshCurveDiagram />

Bu S biçimli eğri, yöntemin istediğimiz şeyi yaptığını gösteriyor: çok benzer çiftler neredeyse kesin yakalanıyor, az benzer çiftler neredeyse hiç yakalanmıyor. Kova ve satır sayılarını değiştirerek eğrinin dikleştiği noktayı kaydırabilirsiniz. FineWeb tam bu ayarı kullanır: belgeler 5 kelimelik kiremitlere bölünür, 112 özet fonksiyonu 14 kovaya 8'er 8'er dağıtılır ve en az yaklaşık %75 benzer belgeler hedeflenir. Birbirine zincirleme bağlı kopyalar bir küme oluşturur ve her kümeden rastgele seçilen bir belge tutulur.

::: warning LSH olasılıksal bir yöntemdir
LSH bazı yakın kopyaları kaçırır, bazen de yeterince benzer olmayan çiftleri aday yapar. Yukarıdaki ayarla %80 benzer çiftlerin yaklaşık %8'i hiç aday olmaz. Kaçırılan kopyaların oranını önemsiyorsanız aday çiftlerin gerçek benzerliğini ayrıca hesaplayın ve kova sayısını artırın. Lee ve arkadaşları da aday çiftleri, ayrıca bir düzenleme benzerliği (**edit similarity**) ölçüsüyle 0,8 eşiğinde doğruladı.
:::

## Ortak alt dizileri bulmak

Bazen iki belge genel olarak farklıdır ama içlerinde aynı uzun paragraf vardır: iki farklı haberin sonuna eklenmiş aynı yasal uyarı ya da bir kitaptan alıntılanmış uzun bir bölüm. Belge düzeyindeki benzerlik bu tekrarları yakalamaz.

Lee ve arkadaşları bunun için iki araç geliştirdi. NearDup, MinHash ile (5'li kiremitler ve 9.000 özet fonksiyonu) yakın kopya belgeleri buldu. ExactSubstr ise bütün veri kümesini tek bir uzun dizi gibi birleştirip bir sonek dizisi (**suffix array**) kurdu. Sonek dizisi, bir metnin bütün son parçalarını alfabetik sırada tutan bir dizindir; aynı parçayla başlayan konumlar bu sırada yan yana düşer. Böylece en az 50 token uzunluğunda olup birden fazla kez geçen bütün parçalar bulunabildi.

Sonuçlar, yinelemenin ölçeğini gösteriyor:

| Veri kümesi | NearDup ile atılan örnek | ExactSubstr ile atılan token |
| --- | --- | --- |
| C4 | %3,04 | %7,18 |
| RealNews | %13,63 | %19,4 |
| LM1B | %4,86 | %0,76 |
| Wiki-40B | %0,39 | %2,76 |

"Temizlenmiş" kabul edilen C4'te bile token'ların %7'si başka bir yerde tekrar eden parçalardı. Haber metinlerinden oluşan RealNews'ta bu oran %19'u aştı; haber siteleri birbirinin metnini yoğun biçimde kopyalar.

## Ne kadar tekilleştirme fazladır?

Daha çok tekilleştirmenin her zaman daha iyi olduğunu düşünebilirsiniz. FineWeb'in raporundaki bir deney tersini gösterdi. Ekip, 96 Common Crawl taramasının tamamını birlikte tekilleştirdiğinde geriye yaklaşık 4 trilyon token kaldı ve bu veriyle eğitilen model kötü sonuç verdi. Eski taramalardan geriye kalan belgelerin, atılan belgelerden daha düşük kaliteli olduğu görüldü. Her taramayı kendi içinde tekilleştirmek ise yaklaşık 20 trilyon token bıraktı ve daha iyi sonuç verdi.

::: warning Tekrar, bazen kalite işaretidir
Bir metnin çok kopyalanmış olması, onun değerli olduğunu da gösterebilir: önemli bir yasa metni, iyi bir ders notu, sık alıntılanan bir haber. Bütün kopyaları atmak sorun değildir, çünkü biri kalır. Ama tekilleştirmenin hangi kopyayı bıraktığı ve hangi kapsamda (tek tarama, bütün veri, kaynak türü) yapıldığı sonucu değiştirir. Kapsamı ve eşiği, küçük modellerle yapılan deneylerle seçin. Ayrıntılar: [Veri küratörlüğü](./data-curation).
:::

::: tip Akılda tutun
Tekilleştirme bir "hepsini at" düğmesi değildir. Ne kadar benzerin kopya sayılacağı (eşik), neyin neyle karşılaştırılacağı (kapsam) ve hangi kopyanın kalacağı ayrı ayrı verilen kararlardır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tekilleştirme | deduplication | Aynı ya da çok benzer metinlerden yalnızca birini bırakma. |
| Özet değeri | hash | Bir metinden hesaplanan sabit uzunlukta parmak izi. |
| Normalleştirme | normalization | Karşılaştırmadan önce harf ve boşluk farklarını kaldırma. |
| Tam kopya | exact duplicate | Baytları birebir aynı (ya da normalleştirildikten sonra aynı) belge. |
| Yakın kopya | near duplicate | Küçük farklar dışında aynı olan belge. |
| Kiremit | shingle | Metindeki art arda gelen n kelimelik grup. |
| Jaccard benzerliği | Jaccard similarity | İki kümenin ortak elemanlarının toplam farklı elemanlara oranı. |
| MinHash | MinHash | En küçük özet değerleriyle Jaccard benzerliğini tahmin eden yöntem. |
| İmza | signature | Bir belgenin k özet fonksiyonundan aldığı en küçük değerlerin listesi. |
| Yere duyarlı özetleme | locality-sensitive hashing (LSH) | Benzer öğeleri aynı kovaya düşüren özetleme yöntemi. |
| Aday çift | candidate pair | LSH'de en az bir kovayı paylaşan ve ayrıca karşılaştırılacak belge çifti. |
| Sonek dizisi | suffix array | Bir metnin bütün son parçalarını sıralı tutan dizin. |
| Ezberleme | memorization | Modelin eğitim metnini kelimesi kelimesine yeniden üretebilmesi. |

## Özet

::: tip Özet
- Web verisi kopyalarla doludur: ayna siteler, kalıp metinler, şablon sayfalar, kod depoları ve tekrarlanan taramalar. C4'te 61 kelimelik tek bir cümle 60.000'den fazla kez geçiyordu.
- Yineleme modeli ezbere iter, bütçeyi boşa harcar ve ölçümleri bozar. Lee ve diğerleri (2021), tekilleştirilmiş veriyle eğitilen modellerin ezberlenmiş metni on kat daha az ürettiğini gösterdi.
- Tam kopyalar, normalleştirilmiş metnin özet değeriyle bulunur. Türkçede "I" ve "İ" harflerini `lower()` öncesinde kendiniz çevirin.
- Yakın kopyalar kiremit kümelerinin Jaccard benzerliğiyle ölçülür. MinHash bu benzerliği k sayılık bir imzayla tahmin eder.
- LSH, imzayı kovalara bölerek yalnızca benzer olma olasılığı yüksek çiftleri karşılaştırır. FineWeb 112 özet fonksiyonunu 14 kovaya 8'er 8'er böler.
- Sonek dizisiyle belgeler arasındaki uzun ortak parçalar da bulunabilir; C4'te token'ların %7'si böyle tekrar eden parçalardı.
- Tekilleştirmenin kapsamı ve eşiği deneyle seçilmelidir; FineWeb'de bütün taramaları birlikte tekilleştirmek daha kötü sonuç verdi.
:::

## Kaynaklar

- [Lee ve diğerleri (2021): Deduplicating Training Data Makes Language Models Better](https://arxiv.org/abs/2107.06499)
- [Wikipedia: MinHash](https://en.wikipedia.org/wiki/MinHash)
- [Penedo ve diğerleri (2024): The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale](https://arxiv.org/abs/2406.17557)
- [Rae ve diğerleri (2021): Scaling Language Models: Methods, Analysis & Insights from Training Gopher (Ek A)](https://arxiv.org/abs/2112.11446)
- [Python belgeleri: hashlib](https://docs.python.org/3/library/hashlib.html)
