---
title: Ajan ortamları (Agent Environments)
description: Görev ortamı kavramı ve ortamları sınıflandıran yedi boyut (tam ya da kısmi gözlemlenebilir, tek ya da çok ajanlı, belirlenimci ya da stokastik, bölümlü ya da sıralı, statik ya da dinamik, ayrık ya da sürekli, bilinen ya da bilinmeyen), Python örnekleri, ortam örnekleri tablosu ve ortam türüne göre ajan seçimi.
---

# Ajan ortamları (Agent Environments)

Bir satranç programı, dünya şampiyonunu yenecek kadar iyi oynayabilir. Aynı programın mantığıyla bir şehirde taksi kullanmaya kalkarsanız, ilk kavşakta çaresiz kalır. Bunun sebebi programın "aptal" olması değil, iki ortamın bambaşka olmasıdır. Satranç tahtasında her şey görünür, kurallar kesindir ve rakip hamlesini yapana kadar hiçbir şey değişmez. Trafikte ise yolun yalnızca bir kısmı görünür, diğer sürücülerin ne yapacağı belirsizdir ve siz düşünürken dünya değişmeye devam eder. Bu sayfada ortamları sınıflandırmanın yedi boyutunu ve her boyutun ajandan neler istediğini göreceksiniz.

::: info Bu konuda
- Görev ortamı nedir ve neden önce ortam tanımlanır?
- Ortamların yedi boyutu, her biri için örnekler
- Kısmi gözlem ve stokastik sonuçların Python'da gösterimi
- Ortam örnekleri tablosu: bulmacadan otonom taksiye
- Ortamın özelliklerinden ajanın ihtiyaçlarını çıkarmak
- Hangi ortama hangi ajan türü uygun?
:::

## Görev ortamı

[Akıllı ajanlar](./intelligent-agents) konusunda ajanı, ortamını algılayıp ona etki eden her şey olarak tanımladık. Bir ajanı tasarlamadan önce, onun çözmesi gereken "problemi" tanımlamamız gerekir. Bu probleme **görev ortamı** (**task environment**) denir.

Görev ortamı dört şeyle tarif edilir: başarının nasıl ölçüleceği (**Performance**), ortamın kendisi (**Environment**), ajanın eyleyicileri (**Actuators**) ve algılayıcıları (**Sensors**). İngilizce baş harflerinden ötürü bu tarife **PEAS** denir. PEAS tablolarının nasıl yazıldığını [Ajanlarda rasyonellik](./agent-rationality) konusunda göreceksiniz. Bu sayfada PEAS'ın "E" harfine, yani ortamın kendi özelliklerine odaklanacağız.

Görev ortamı problemdir, ajan ise çözümdür. Bir problemi iyi anlamadan iyi bir çözüm üretemezsiniz. Ortamın özellikleri, ajanın hangi yetenekleri taşıması gerektiğini doğrudan belirler.

## Ortamların yedi boyutu

AIMA (Russell ve Norvig'in *Artificial Intelligence: A Modern Approach* kitabı) ortamları yedi boyutta karşılaştırır. Her boyutun iki ucu vardır. Bir uç ajan için kolay, öteki zordur.

<AiEnvironmentDimensionsDiagram />

Boyutları tek tek ele alalım.

## 1. Tam ve kısmi gözlemlenebilir

Ajanın algılayıcıları, her an ortamın karar vermek için gereken bütün durumunu görebiliyorsa, ortam **tam gözlemlenebilirdir** (**fully observable**). Satranç tahtasında bütün taşlar görünür. Bir sonraki hamleyi seçmek için gereken her şey önünüzdedir.

Algılayıcılar durumun bir kısmını göremiyorsa ya da ölçtüklerini hatalı ölçüyorsa, ortam **kısmi gözlemlenebilirdir** (**partially observable**). Pokerde rakibin kartlarını göremezsiniz. Bir taksi şoförü, köşenin arkasından gelen aracı ya da öndeki kamyonun önünde ne olduğunu göremez. Ajanın hiç algılayıcısı yoksa, ortam **gözlemlenemez** (**unobservable**) olarak adlandırılır.

Farkı kodda görelim. Üç odalı bir dünyada bazı odalar kirli. Tam gözlemde ajan bütün odaları görür. Kısmi gözlemde ise yalnızca bulunduğu odayı görür:

```python
dunya = {"A": "kirli", "B": "temiz", "C": "kirli"}

def tam_gozlem(dunya):
    return dict(dunya)                  # ajan dünyanın tamamını görür

def kismi_gozlem(dunya, konum):
    return {konum: dunya[konum]}        # ajan yalnızca bulunduğu odayı görür

print(tam_gozlem(dunya))        # → {'A': 'kirli', 'B': 'temiz', 'C': 'kirli'}
print(kismi_gozlem(dunya, "B")) # → {'B': 'temiz'}
```

B odasındaki ajan, kısmi gözlemde yalnızca "burası temiz" bilgisini alır. A ve C'nin kirli olduğunu bilmez. İyi bir karar verebilmesi için ya daha önce gördüklerini hatırlaması ya da "Görmediğim odalar büyük olasılıkla kirli" gibi bir tahminde bulunması gerekir. Ajanın göremediği kısım hakkında tuttuğu bu bilgiye **iç durum** ya da **iç model** (**internal model**) denir. Olasılıklarla tutulan haline **inanç durumu** (**belief state**) adı verilir. İç model tutan ajanlar [Reaktif ajanlar](./reactive-agents) konusundaki model tabanlı refleks ajanlardır.

::: warning Kısmi gözlem yalnızca "görüş alanı" sorunu değildir
Bir ortam, ajan her şeyi görüyor gibi görünse de kısmi gözlemlenebilir olabilir. Algılayıcılar **gürültülü** olabilir: bir termometre her zaman yarım derece sapabilir, bir kamera karanlıkta yanlış görebilir. Ajanın görmesi gereken şey bir nesne değil, bir **niyet** de olabilir: karşıdan gelen sürücünün dönmeyi planlayıp planlamadığı görülemez. Bir ortamı tam gözlemlenebilir saymadan önce algılayıcıların ne kadar güvenilir olduğunu ve karar için gereken her şeyin gerçekten ölçülebildiğini sorun.
:::

::: tip Akılda tutun
Ortam kısmi gözlemlenebilirse ajan göremediğini hatırlamak ya da tahmin etmek zorundadır. Bu yüzden kısmi gözlemlenebilir ortamlardaki ajanlar bir iç model tutar.
:::

## 2. Tek ajanlı ve çok ajanlı

Ortamda kararlarıyla sizinkini etkileyen başka ajanlar yoksa ortam **tek ajanlıdır** (**single-agent**). Bir kişinin tek başına çözdüğü bulmaca böyledir. Başka ajanlar varsa ortam **çok ajanlıdır** (**multi-agent**). Satranç iki ajanlıdır, trafik yüzlerce ajanlıdır.

Çok ajanlı ortamlar da kendi içinde ikiye ayrılır:

- **Rekabetçi** (**competitive**) ortamlarda ajanların amaçları çatışır. Satrançta bir tarafın kazanması ötekinin kaybetmesidir.
- **İş birlikçi** (**cooperative**) ortamlarda ajanlar ortak bir amaca hizmet eder. Bir depodaki robotlar aynı siparişleri hazırlar.

Trafik ikisinin karışımıdır. Bütün sürücüler kaza olmamasını ister (iş birliği), ama aynı park yerine ya da aynı şeride girmek için yarışır (rekabet).

Bir soru akla gelebilir: ortamdaki her hareketli şey bir ajan mıdır? Yoldaki bir yaprak rüzgarla savrulur, ama bir ajan değildir. AIMA'nın verdiği ölçüt şudur: bir varlığın davranışı en iyi, **sizin davranışınıza bağlı bir başarım ölçütünü en iyi hale getirmeye çalışması** olarak açıklanabiliyorsa, onu bir ajan olarak modellemek gerekir. Diğer sürücü, sizin hızlandığınızı görüp kendi kararını değiştirir. Yaprak ise sizin ne yaptığınızla ilgilenmez.

Çok ajanlı ortamların kendine özgü soruları (iş birliği, iletişim, pazarlık, mahkum ikilemi) [Çok ajanlı sistemler](./multi-agent-systems) konusunda anlatılır.

::: tip Akılda tutun
Ortamda sizin ne yaptığınıza göre kendi kararını değiştiren bir varlık varsa, ortam çok ajanlıdır. Böyle bir ortamda ajan, yalnızca dünyanın değil, öteki ajanların ne yapacağını da tahmin etmek zorundadır.
:::

## 3. Belirlenimci ve stokastik

Ortamın bir sonraki durumu, şu anki durum ve ajanın eylemiyle **tamamen belirleniyorsa**, ortam **belirlenimcidir** (**deterministic**). Satrançta "atı f3'e oynat" dediğinizde at her zaman f3'e gider. Eylemin sonucunda hiçbir belirsizlik yoktur.

Aynı eylem farklı sonuçlar doğurabiliyorsa ortam **belirlenimci değildir** (**nondeterministic**). Olası sonuçlar olasılıklarla tanımlanmışsa, örneğin "bu eylem %80 olasılıkla başarılı olur" diyebiliyorsak, ortama **stokastik** (**stochastic**) denir. Tavlada attığınız zar, bir taksinin fren yaptığında kaygan yolda ne kadar kayacağı, bir robotun tekerleğinin bir taşa takılıp takılmayacağı stokastik sonuçlardır.

Farkı bir Python örneğiyle görelim. Bir robot "ileri" eylemiyle bir adım ilerlemeye çalışıyor. Belirlenimci ortamda her seferinde ilerler. Stokastik ortamda ise tekerlekleri kaydığı için %20 olasılıkla yerinde kalır:

```python
import random

def belirlenimci_adim(konum, eylem):
    return konum + 1 if eylem == "ileri" else konum

def stokastik_adim(konum, eylem, zar):
    if eylem == "ileri" and zar.random() < 0.8:   # %80 olasılıkla ilerler
        return konum + 1
    return konum                                   # %20 olasılıkla kayar

zar = random.Random(1)          # tohumlu rastgele sayı üreteci

print([belirlenimci_adim(0, "ileri") for _ in range(5)])  # → [1, 1, 1, 1, 1]
print([stokastik_adim(0, "ileri", zar) for _ in range(5)])  # → [1, 0, 1, 1, 1]

denemeler = [stokastik_adim(0, "ileri", zar) for _ in range(10_000)]
print(sum(denemeler) / len(denemeler))  # → 0.7981
```

`random.Random(1)`, başlangıç değeri (**seed**, tohum) 1 olan bir rastgele sayı üreteci oluşturur. Aynı tohumla her çalıştırmada aynı sayı dizisi üretilir. Bu sayede örneğin çıktısı sizin bilgisayarınızda da aynı olur. `zar.random()` 0 ile 1 arasında bir sayı verir. Bu sayı 0,8'den küçükse robot ilerler.

İlk satırda robot, beş denemenin beşinde de 1 numaralı konuma gelir. İkinci satırda aynı eylem ikinci denemede başarısız olur ve robot 0'da kalır. Üçüncü satır, 10.000 denemede başarı oranını hesaplar: yaklaşık 0,8. Tek bir denemenin sonucunu bilemezsiniz, ama uzun vadede ne olacağını olasılıklarla tahmin edebilirsiniz.

Stokastik bir ortamdaki ajan, "bu eylem işe yarayacak" diye değil, "bu eylem büyük olasılıkla işe yarar, yaramazsa ne yaparım?" diye düşünmek zorundadır. Olasılıklarla karar vermenin yolu [Karar verme](./decision-making) ve [Fayda tabanlı ajanlar](./utility-based-agents) konularında anlatılır.

::: warning Belirsizlik çoğu zaman ortamdan değil, görememekten gelir
Bir ortam aslında belirlenimci olsa bile, kısmi gözlemlenebilirse ajana stokastik görünebilir. Bir bilardo masasındaki topların hareketi fizik yasalarıyla kesin olarak belirlenir. Ama topların tam hızını ve masanın her noktadaki sürtünmesini ölçemeyen bir ajan için sonuç rastgele gibi görünür. Bir ortamı "rastgele" diye etiketlemeden önce, belirsizliğin ortamın kendisinden mi yoksa ajanın eksik bilgisinden mi geldiğini sorun.
:::

::: tip Akılda tutun
Belirlenimci ortamda bir eylemin sonucu kesindir. Stokastik ortamda ise ajan tek bir sonuca değil, olası sonuçların olasılıklarına göre karar vermelidir.
:::

## 4. Bölümlü ve sıralı

Ajanın deneyimi birbirinden bağımsız parçalara, yani **bölümlere** (**episodes**) ayrılıyorsa ortam **bölümlüdür** (**episodic**). Her bölümde ajan bir algı alır ve tek bir eylem yapar. Bir bölümdeki karar, sonraki bölümleri etkilemez. Bir üretim bandında ürünleri tek tek inceleyip kusurluları ayıran bir robot buna örnektir. Bir ürünü kusurlu bulmak, bir sonraki ürünün kusurlu olup olmadığını değiştirmez.

Bugünkü karar gelecekteki durumları etkiliyorsa ortam **sıralıdır** (**sequential**). Satrançta şimdi yaptığınız hamle, on hamle sonraki durumu belirler. Bir taksi şoförünün şimdi sağa dönmesi, sonraki bütün yol seçeneklerini değiştirir.

Bölümlü ortamlar çok daha kolaydır, çünkü ajanın ileriyi düşünmesine gerek yoktur. Her bölümde yalnızca önündeki duruma bakar. Sıralı ortamlarda ise ajan, eylemlerinin uzun vadeli sonuçlarını hesaba katmalıdır. Bu da [Arama algoritmaları](./search-algorithms) ve [Planlama sistemleri](./planning-systems) konularındaki teknikleri gerektirir.

::: tip Akılda tutun
Bölümlü ortamda her karar kendi başınadır. Sıralı ortamda bugünkü karar yarının seçeneklerini değiştirir, bu yüzden ajan ileriyi düşünmek zorundadır.
:::

## 5. Statik ve dinamik

Ajan düşünürken ortam **değişmiyorsa** ortam **statiktir** (**static**). Bir bulmaca, siz cevabı düşünürken yerinde durur. Ne kadar uzun düşünürseniz düşünün, sorunun kendisi değişmez.

Ajan düşünürken ortam **değişiyorsa** ortam **dinamiktir** (**dynamic**). Trafikte bir saniye fazla düşünmek, karşıdaki aracın bir saniye daha yaklaşması demektir. Dinamik bir ortamda **karar vermemek de bir karardır**: ajan karar vermeyi geciktirdiği her an, aslında "hiçbir şey yapma" eylemini seçmiş olur.

İkisinin arasında bir durum da vardır. Ortamın kendisi değişmiyor ama ajanın başarım puanı zamanla değişiyorsa, ortam **yarı dinamiktir** (**semidynamic**). Saatle oynanan satranç böyledir: tahta siz düşünürken değişmez, ama süreniz azalır.

::: tip Akılda tutun
Statik ortamda ajan istediği kadar düşünebilir. Dinamik ortamda düşünmek de zaman alır ve geciken karar, dünyanın ajanı beklemeden değişmesi demektir.
:::

## 6. Ayrık ve sürekli

Ortamın durumları, zaman, algılar ve eylemler sayılabilir ve sınırlı sayıda değer alıyorsa ortam **ayrıktır** (**discrete**). Satrançta tahtanın 64 karesi ve her an sınırlı sayıda yasal hamle vardır. Oyun adım adım ilerler.

Bu değerler sürekli bir aralıkta herhangi bir değeri alabiliyorsa ortam **süreklidir** (**continuous**). Bir taksinin hızı saatte 47,3 ya da 47,31 km olabilir. Direksiyonun açısı sonsuz sayıda değer alabilir. Zaman da sürekli akar.

Bu ayrım dört şeye ayrı ayrı uygulanabilir: ortamın durumu, zamanın akışı, algılar ve eylemler. Bir dijital kamera sürekli dünyayı ayrık piksellere bölerek algılar. Bu yüzden bir ortam bir açıdan ayrık, başka bir açıdan sürekli olabilir.

::: tip Akılda tutun
Ayrık ortamda seçenekler sayılabilir, sürekli ortamda sonsuzdur. Sürekli bir dünyayı bilgisayarda temsil etmek için genellikle onu küçük parçalara bölersiniz, ama bu bölme işlemi her zaman bir miktar bilgi kaybı demektir.
:::

## 7. Bilinen ve bilinmeyen

Son boyut, ortamın kendisiyle değil, **ajanın ortam hakkındaki bilgisiyle** ilgilidir. Ajan ortamın "kurallarını", yani her eylemin hangi sonuçları (ya da stokastik ortamda hangi olasılıklarla hangi sonuçları) doğuracağını biliyorsa ortam **bilinendir** (**known**). Bilmiyorsa ortam **bilinmeyendir** (**unknown**). Bilinmeyen bir ortamda ajan, nasıl çalıştığını deneyerek öğrenmek zorundadır.

Bu boyut, gözlemlenebilirlikle karıştırılmamalıdır:

- **Bilinen ama kısmi gözlemlenebilir:** Bir iskambil oyununda kuralları bilirsiniz, ama kapalı kartları göremezsiniz.
- **Bilinmeyen ama tam gözlemlenebilir:** İlk kez oynadığınız bir video oyununda ekranın tamamını görürsünüz, ama hangi tuşun ne işe yaradığını bilmezsiniz.

Bilinmeyen ortamlar için ajanın bir öğrenme yeteneğine ihtiyacı vardır. Bu yetenek [Öğrenen ajanlar](./learning-agents) konusunda anlatılır.

::: warning "Bilinen" ve "gözlemlenebilir" aynı şey değildir
Gözlemlenebilirlik, ajanın **şu anki durumu** görüp göremediğiyle ilgilidir. Bilinen ya da bilinmeyen olmak ise ajanın **dünyanın nasıl işlediğini**, yani eylemlerin sonuçlarını bilip bilmediğiyle ilgilidir. Kuralları bilmek her şeyi görmek demek değildir, her şeyi görmek de kuralları bilmek demek değildir.
:::

## Ortam örnekleri

Aşağıdaki tablo, farklı görev ortamlarını ilk altı boyutta sınıflandırır. Son boyut (bilinen ya da bilinmeyen) ortamın değil ajanın bilgisinin özelliği olduğu için tabloya alınmamıştır.

| Görev ortamı | Gözlem | Ajanlar | Belirlenim | Bölüm | Değişim | Değerler |
| --- | --- | --- | --- | --- | --- | --- |
| Bulmaca çözmek | Tam | Tek | Belirlenimci | Sıralı | Statik | Ayrık |
| Saatli satranç | Tam | Çok | Belirlenimci | Sıralı | Yarı dinamik | Ayrık |
| Tavla | Tam | Çok | Stokastik | Sıralı | Statik | Ayrık |
| Poker | Kısmi | Çok | Stokastik | Sıralı | Statik | Ayrık |
| Banttaki parçaları ayıklayan robot kol | Kısmi | Tek | Stokastik | Bölümlü | Dinamik | Sürekli |
| Tıbbi teşhis sistemi | Kısmi | Tek | Stokastik | Sıralı | Dinamik | Sürekli |
| Ev temizleyen robot süpürge | Kısmi | Tek | Stokastik | Sıralı | Dinamik | Sürekli |
| Akıllı termostat | Kısmi | Tek | Stokastik | Sıralı | Dinamik | Sürekli |
| Spam filtresi | Kısmi | Çok | Stokastik | Bölümlü | Statik | Ayrık |
| Otonom taksi | Kısmi | Çok | Stokastik | Sıralı | Dinamik | Sürekli |

Birkaç satırın gerekçesini açalım:

- **Tavla** tam gözlemlenebilirdir (bütün pullar görünür) ama zar yüzünden stokastiktir. Satrançtan bu tek farkı, tavlada iyi oynamayı çok farklı bir problem haline getirir.
- **Robot kol** bölümlüdür, çünkü her parçayı ayıklama kararı bir sonrakini etkilemez. Ama parçalar bant üzerinde hareket ettiği için ortam dinamiktir.
- **Tıbbi teşhis** sıralıdır: bugün istenen bir tahlil, yarın hangi testlerin isteneceğini değiştirir. Hasta tek ajan sayılır, çünkü teşhis sistemiyle stratejik bir oyun oynamaz.
- **Spam filtresi** çok ajanlıdır, çünkü spam gönderenler filtreyi aşmak için yöntemlerini sürekli değiştirir. Filtre ile spam gönderen arasında bir rekabet vardır. Her e-postanın değerlendirilmesi ise kabaca ötekilerden bağımsızdır.
- **Otonom taksi** her boyutta zor uçtadır. Bu, sürücüsüz araçların neden bu kadar uzun süredir geliştirilmekte olduğunu da açıklar.

::: warning Sınıflandırma, ortamı nasıl modellediğinize bağlıdır
Tablodaki her hücre tartışmaya açıktır. Termostatın ortamı, sıcaklığı yalnızca "soğuk, normal, sıcak" diye ölçen bir model için ayrık, gerçek sıcaklık değerleriyle çalışan bir model için süreklidir. Spam filtresini tek bir e-postalık bir görev olarak düşünürseniz bölümlü, spam gönderenlerin filtreye uyum sağladığı uzun bir süreç olarak düşünürseniz sıralıdır. Bir ortamın özellikleri, sorunun hangi ayrıntı düzeyinde ele alındığına göre değişir. Bu yüzden tabloyu ezberlemek yerine her hücreyi gerekçesiyle düşünün.
:::

## Ortamdan ajanın ihtiyaçlarına

Ortamın her zor özelliği, ajandan yeni bir yetenek ister. Bu eşlemeyi küçük bir Python programıyla gösterelim. Bir ortamı özelliklerinin listesi olarak tanımlıyoruz. Program, zor uçtaki her özellik için ajanın ne yapabilmesi gerektiğini yazıyor:

```python
GEREKSINIMLER = {
    "kismi": "dünyanın görünmeyen kısmı için bir iç model tutmalı",
    "stokastik": "olasılıklarla düşünmeli, beklenmedik sonuca hazır olmalı",
    "cok_ajanli": "diğer ajanların ne yapacağını hesaba katmalı",
    "sirali": "bugünkü eylemin ileride doğuracağı sonucu düşünmeli",
    "dinamik": "düşünürken dünya değiştiği için hızlı karar vermeli",
    "surekli": "sonsuz sayıda değerle (hız, açı) çalışabilmeli",
    "bilinmeyen": "ortamın kurallarını deneyerek öğrenmeli",
}

def ihtiyaclar(ortam):
    return [GEREKSINIMLER[o] for o in ortam if o in GEREKSINIMLER]

satranc = ["tam", "belirlenimci", "cok_ajanli", "sirali", "statik", "ayrik", "bilinen"]
taksi = ["kismi", "stokastik", "cok_ajanli", "sirali", "dinamik", "surekli", "bilinen"]

print(len(ihtiyaclar(satranc)), "ihtiyaç")  # → 2 ihtiyaç
for madde in ihtiyaclar(taksi):
    print("-", madde)
```

```text
2 ihtiyaç
- dünyanın görünmeyen kısmı için bir iç model tutmalı
- olasılıklarla düşünmeli, beklenmedik sonuca hazır olmalı
- diğer ajanların ne yapacağını hesaba katmalı
- bugünkü eylemin ileride doğuracağı sonucu düşünmeli
- düşünürken dünya değiştiği için hızlı karar vermeli
- sonsuz sayıda değerle (hız, açı) çalışabilmeli
```

`GEREKSINIMLER` sözlüğü yalnızca zor uçtaki özellikleri içerir. `ihtiyaclar` fonksiyonu, ortamın özellikleri arasında sözlükte bulunanları seçer ve karşılıklarını bir listede toplar. Satranç için yalnızca iki ihtiyaç çıkar: rakibi hesaba katmak ve ileriyi düşünmek. Taksi için altı ihtiyaç çıkar. Satranç programlarının 1997'de dünya şampiyonunu yenebilmesine karşın sürücüsüz araçların hala sınırlı bölgelerde çalışmasının bir açıklaması da budur.

### Hangi ortama hangi ajan?

Bu ihtiyaçlar, [Akıllı ajanlar](./intelligent-agents) konusunda kısaca tanıdığınız ajan türleriyle doğrudan eşleşir:

| Ortamın özelliği | Gereken yetenek | Uygun ajan türü |
| --- | --- | --- |
| Tam gözlemlenebilir ve bölümlü | Algıya doğrudan tepki vermek | [Basit refleks ajan](./reactive-agents) |
| Kısmi gözlemlenebilir | Göremediğini hatırlamak | [Model tabanlı refleks ajan](./reactive-agents) |
| Sıralı | İleriyi düşünmek, plan yapmak | [Hedef tabanlı ajan](./goal-based-agents) |
| Stokastik ya da birden çok ölçütlü | Sonuçları olasılık ve faydayla tartmak | [Fayda tabanlı ajan](./utility-based-agents) |
| Bilinmeyen | Deneyimden öğrenmek | [Öğrenen ajan](./learning-agents) |
| Dinamik | Hızlı tepkiyi ve ileriyi düşünmeyi birleştirmek | [Melez mimariler](./agent-architectures) |

::: tip Akılda tutun
Ortamın her zor özelliği ajana yeni bir yetenek ekletir: kısmi gözlem bir iç model, stokastiklik olasılıklarla düşünme, sıralılık plan yapma, bilinmeyenlik öğrenme ister. Bir ajanı tasarlamaya her zaman ortamı sınıflandırarak başlayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Görev ortamı | Task environment | Bir ajanın çözmesi gereken problem: başarım ölçütü, ortam, eyleyiciler ve algılayıcılar. |
| PEAS | Performance, Environment, Actuators, Sensors | Görev ortamını tarif eden dört başlık. |
| Tam gözlemlenebilir | Fully observable | Algılayıcıların karar için gereken bütün durumu görebildiği ortam. |
| Kısmi gözlemlenebilir | Partially observable | Durumun bir kısmının görülemediği ya da hatalı ölçüldüğü ortam. |
| İç model | Internal model | Ajanın göremediği kısım hakkında tuttuğu bilgi. |
| İnanç durumu | Belief state | Olası durumlar üzerinde olasılıklarla tutulan iç model. |
| Tek ajanlı / çok ajanlı | Single-agent / multi-agent | Ortamda kararlarıyla sizinkini etkileyen başka ajanların olup olmaması. |
| Belirlenimci | Deterministic | Bir sonraki durumun şu anki durum ve eylemle kesin olarak belirlendiği ortam. |
| Stokastik | Stochastic | Eylemlerin sonuçlarının olasılıklarla tanımlandığı ortam. |
| Bölümlü | Episodic | Her kararın sonrakilerden bağımsız olduğu ortam. |
| Sıralı | Sequential | Bugünkü kararın gelecekteki durumları etkilediği ortam. |
| Statik / dinamik | Static / dynamic | Ajan düşünürken ortamın değişip değişmemesi. |
| Yarı dinamik | Semidynamic | Ortamın değişmediği ama başarım puanının zamanla değiştiği ortam. |
| Ayrık / sürekli | Discrete / continuous | Durum, zaman, algı ve eylemlerin sayılabilir ya da sürekli değerler alması. |
| Bilinen / bilinmeyen | Known / unknown | Ajanın, eylemlerinin sonuçlarını bilip bilmemesi. |
| Tohum | Seed | Rastgele sayı üretecinin başlangıç değeri; aynı tohum aynı diziyi üretir. |

## Özet

::: tip Özet
- Görev ortamı, ajanın çözmesi gereken problemdir ve PEAS ile tarif edilir. Ajanı tasarlamadan önce ortamı sınıflandırmak gerekir.
- Ortamlar yedi boyutta karşılaştırılır: tam ya da kısmi gözlemlenebilir, tek ya da çok ajanlı, belirlenimci ya da stokastik, bölümlü ya da sıralı, statik ya da dinamik, ayrık ya da sürekli, bilinen ya da bilinmeyen.
- Kısmi gözlem bir iç model, çok ajanlılık öteki ajanları tahmin etmeyi, stokastiklik olasılıklarla düşünmeyi, sıralılık ileriyi planlamayı, dinamiklik hızlı karar vermeyi, bilinmeyenlik öğrenmeyi gerektirir.
- Bilinen ya da bilinmeyen olmak ajanın kurallar hakkındaki bilgisiyle, gözlemlenebilirlik ise şu anki durumu görebilmesiyle ilgilidir.
- En zor ortam kısmi gözlemlenebilir, çok ajanlı, stokastik, sıralı, dinamik, sürekli ve bilinmeyen ortamdır. Gerçek dünya çoğu zaman tam olarak böyledir.
- Bir ortamın sınıflandırılması, problemin hangi ayrıntı düzeyinde modellendiğine bağlıdır.
:::

## Kaynaklar

- [Russell & Norvig: Artificial Intelligence: A Modern Approach, 4. baskı, içindekiler (2.3 The Nature of Environments)](https://aima.cs.berkeley.edu/contents.html)
- [Wikipedia: Intelligent agent](https://en.wikipedia.org/wiki/Intelligent_agent)
- [Wikipedia: Partially observable Markov decision process](https://en.wikipedia.org/wiki/Partially_observable_Markov_decision_process)
- [Python belgeleri: random modülü](https://docs.python.org/3/library/random.html)
