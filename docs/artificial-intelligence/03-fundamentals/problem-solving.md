---
title: Yapay zeka ile problem çözme (AI Problem Solving)
description: Yapay zekada problem çözmenin dört adımı (tanımlama, temsil, teknik seçimi, değerlendirme), başarım ölçütü ve katı ile esnek koşullar, aynı problemin farklı temsilleri, arama, kısıt sağlama, planlama, kurallar, karar verme ve öğrenme arasında seçim, Python ile bir sınav takvimini baştan sona çözmek, değerlendirmenin problemi yeniden tanımlatması, GPS ve araç–amaç analizi.
---

# Yapay zeka ile problem çözme (AI Problem Solving)

Bu bölümde arama algoritmalarını, kısıt sağlamayı, planlamayı, kuralları ve karar vermeyi ayrı ayrı gördünüz. Gerçek bir problemle karşılaştığınızda ise ilk soru "hangi algoritmayı kullanayım?" değil, "problemim tam olarak ne?" olmalıdır. Bu sayfa, bölümdeki teknikleri tek bir yöntemde birleştirir. Bir problemi tanımlamaktan çözümü değerlendirmeye kadar dört adımı tek bir örnek üzerinden yürüyecek ve yapay zekanın ilk "genel problem çözücüsü" GPS'i tanıyacaksınız.

::: info Bu konuda
- Problem nedir ve yapay zeka ile çözmek ne demektir?
- Dört adım: tanımla, temsil et, teknik seç, değerlendir
- Başarım ölçütü, katı ve esnek koşullar
- Aynı problemin farklı temsilleri ve temsilin önemi
- Arama, kısıt sağlama, planlama, kurallar, karar verme ve öğrenme arasında seçim yapmak
- Python ile bir sınav takvimini baştan sona çözmek
- Değerlendirme sonucunda problemi yeniden tanımlamak
- GPS (Newell, Shaw ve Simon) ve araç–amaç analizi
:::

## Problem nedir?

Gündelik dilde "problem" kötü bir şeydir. Problem çözme kuramında ise problem çok yalın bir tanıma sahiptir: elinizde bir **şu anki durum** vardır, bir de **istediğiniz durum**. İkisi arasında bir fark vardır ve bu farkı nasıl kapatacağınız hemen belli değildir. Belli olsaydı problem değil, sıradan bir iş olurdu.

Mutfakta yumurta haşlamak, nasıl yapılacağını bildiğiniz için bir problem değildir. Ama malzemesi eksik bir yemeği misafirler gelmeden yetiştirmek bir problemdir: ne yapacağınızı düşünmeniz, seçenekleri tartmanız gerekir.

Yapay zeka ile problem çözmek, bu düşünme işini bir programa yaptırmaktır. Bunun için problemi bir programın anlayacağı biçimde yazmanız ve uygun bir yöntem seçmeniz gerekir. Bu bölümdeki konuların neredeyse hepsi, bu iki işin farklı yanlarını anlatır.

### Pólya'nın dört adımı

Matematikçi George Pólya, 1945'te yayımlanan *How to Solve It* kitabında, insanların matematik problemlerini nasıl çözdüğünü dört adımda özetledi:

1. **Problemi anlayın:** Bilinmeyen ne? Veriler neler? Koşullar neler?
2. **Bir plan yapın:** Daha önce benzer bir problem çözdünüz mü? Problemi basitleştirebilir misiniz?
3. **Planı uygulayın:** Her adımı denetleyin.
4. **Geriye bakın:** Sonucu sınayın. Başka bir yoldan da varılabilir mi?

Yapay zekadaki problem çözme yöntemi şaşırtıcı derecede benzerdir. Fark, "plan yapın" adımının iki parçaya ayrılmasıdır: önce problemi bir programın işleyebileceği biçimde **temsil edersiniz**, sonra o temsile uyan bir **teknik seçersiniz**.

## Dört adım

<AiProblemSolvingCycleDiagram />

| Adım | Soru | Çıktısı |
| --- | --- | --- |
| 1. Tanımla | Ne istiyorum? Neler kesin kural, neler tercih? Başarıyı nasıl ölçeceğim? | Hedef, koşullar ve başarım ölçütü |
| 2. Temsil et | Problemi hangi yapılarla yazacağım? | Durumlar ve eylemler, değişkenler ve kısıtlar, olgular ve kurallar... |
| 3. Teknik seç | Bu temsil için hangi algoritma uygun? | Bir algoritma ve onun çalışan kodu |
| 4. Değerlendir | Çözüm doğru mu, yeterince iyi mi, yeterince hızlı mı? | Ya kabul edilen bir çözüm ya da 1. adıma dönüş |

Bu adımlar bir kez yapılıp bitmez. Değerlendirme çoğu zaman problemin eksik ya da yanlış tanımlandığını ortaya çıkarır ve başa dönülür. Bu sayfada bunu gerçek kodla göreceksiniz.

Dört adımı soyut anlatmak yerine tek bir problem üzerinden yürüyeceğiz:

> Küçük bir okulda beş sınav var: Matematik, Fizik, Kimya, Biyoloji ve Tarih. Sınavlar için pazartesi sabah, pazartesi öğleden sonra ve salı sabah olmak üzere üç oturum ayrıldı. Hiçbir öğrencinin iki sınavı aynı oturuma denk gelmemeli. Tarih öğretmeni pazartesi okulda değil. Mümkünse hiçbir öğrencinin aynı gün iki sınavı olmasın.

::: tip Akılda tutun
Yapay zeka ile problem çözmek dört adımdır: tanımla, temsil et, teknik seç, değerlendir. Değerlendirme kötü çıkarsa çoğu zaman algoritmayı değil, tanımı düzeltmek gerekir.
:::

## Adım 1: Problemi tanımlamak

İlk adım kod yazmak değil, problemi kelimelerle ama kesin olarak yazmaktır. Üç şeyi açıkça ayırın.

**Hedef:** Ne üretilecek? Burada her sınava bir oturum veren bir takvim.

**Koşullar:** Hangi kurallar asla çiğnenemez, hangileri tercihtir? [Kısıt sağlama problemleri](./constraint-satisfaction) konusundaki ayrımı kullanırsak:

| Koşul | Tür | Neden? |
| --- | --- | --- |
| Bir öğrencinin iki sınavı aynı oturumda olamaz | Katı | Öğrenci fiziksel olarak iki salonda birden bulunamaz |
| Tarih sınavı pazartesi yapılamaz | Katı | Öğretmen okulda değil |
| Bir öğrencinin aynı gün iki sınavı olmasın | Esnek | İstenir, ama takvimi imkansız kılacaksa vazgeçilebilir |

**Başarım ölçütü** (**performance measure**): İki çözümden hangisinin daha iyi olduğuna nasıl karar verilecek? Burada ölçüt basit: katı koşulları sağlayan takvimler arasında, aynı gün iki sınavı olan öğrenci sayısı en az olan en iyisidir. Başarım ölçütü kavramı, [Ajanlarda rasyonellik](./agent-rationality) konusunda ajanların neye göre "iyi" sayıldığını anlatırken de karşınıza çıkar.

Bu adımda ortamın özelliklerine de bakılır. Bilgi tam mı? Öğrencilerin hangi sınavlara gireceği önceden kesin olarak biliniyor. Sonuçlar kesin mi? Evet, bir sınavı bir oturuma koymanın sonucu bellidir. Bir rakip var mı? Yok. Bu sorular, [Ajan ortamları](./agent-environments) konusundaki ortam özelliklerinin ta kendisidir ve 3. adımda teknik seçimini doğrudan etkiler.

::: warning Tanımı atlayıp koda geçmek
"Sınav takvimi yapacağım" deyip doğrudan kod yazmaya başlarsanız, esnek bir tercihi katı kural gibi kodlayabilir ya da bir kuralı tamamen unutabilirsiniz. İlk durumda program "çözüm yok" der, ikincisinde yanlış bir takvim üretir ve hiç hata vermez. Kod yazmadan önce koşulları bir tabloya yazın ve her birinin katı mı, esnek mi olduğunu işaretleyin.
:::

::: danger Yanlış başarım ölçütü, doğru çalışan ama zararlı bir sistem üretir
Program, ona verdiğiniz ölçütü en iyi hale getirir ve başka hiçbir şeyi önemsemez. Bir teslimat rotası sistemine yalnızca "toplam süreyi en aza indir" ölçütünü verirseniz, araçları okul önlerinden ve dar mahalle sokaklarından geçiren rotalar seçebilir. Bir içerik öneri sistemine yalnızca "izlenme süresini artır" ölçütünü verirseniz, insanları ekrana en çok bağlayan içeriği öne çıkarır, o içerik zararlı olsa bile. Başarım ölçütünü yazarken, sistemin kararlarından etkilenecek herkesi düşünün ve ölçütün dışarıda bıraktığı şeyleri ayrı kısıtlar olarak ekleyin.
:::

## Adım 2: Problemi temsil etmek

Tanım insanlar içindir. Temsil (**representation**) ise program içindir: problemi bir programın işleyebileceği veri yapılarıyla yazmaktır. Aynı problem farklı biçimlerde temsil edilebilir ve bu seçim, sonraki her şeyi etkiler.

Sınav problemini üç farklı biçimde yazabiliriz:

| Temsil | Problemin yazılışı | Uygun teknik |
| --- | --- | --- |
| Durum uzayı | Durum: kısmi bir takvim. Eylem: sıradaki sınava bir oturum vermek. Hedef: bütün sınavlar yerleşmiş ve kurallar çiğnenmemiş. | [Durum uzayı araması](./state-space-search) |
| Kısıt sağlama | Değişkenler: sınavlar. Alanlar: oturumlar. Kısıtlar: ortak öğrencisi olan sınavlar farklı oturumda, Tarih salıda. | [Kısıt sağlama](./constraint-satisfaction) |
| Kurallar | "Eğer iki sınavın ortak öğrencisi varsa, bunları aynı oturuma koyma" gibi eğer–ise kuralları. | [Kural tabanlı sistemler](./rule-based-systems) |

İlk iki temsil aslında yakın akrabadır. Fark, kısıt sağlama temsilinin problemin yapısını algoritmaya açmasıdır. Algoritma hangi sınavın hangi sınavla çakıştığını görür ve umutsuz dalları erken keser. Kural temsili ise bir takvim üretmekten çok, var olan bir takvimi denetlemeye ya da adım adım düzeltmeye uygundur.

### Temsil neden bu kadar önemli?

İyi bir temsil, zor bir problemi kolaylaştırabilir. Yapay zekada sık anılan bir örnek **kırpılmış satranç tahtası** (**mutilated chessboard**) problemidir. 8×8'lik bir satranç tahtasının birbirine çapraz iki köşe karesini kesip atın. Geriye 62 kare kalır. Her biri iki komşu kareyi kaplayan 31 domino taşıyla bu tahtayı tamamen kaplayabilir misiniz?

Bu problemi "her taşı her yere koymayı dene" diye bir arama problemi olarak yazarsanız, program çok sayıda yerleşimi denemek zorunda kalır. Ama karelerin renklerini temsile katarsanız, cevap tek satırda çıkar. Çapraz iki köşe aynı renktedir. Bu yüzden tahtada 32 kare bir renkten, 30 kare diğer renktendir. Her domino taşı bir beyaz ve bir siyah kare kaplar. 31 taş 31 beyaz ve 31 siyah kare kaplar. Ama tahtada bir renkten yalnızca 30 kare var. Kaplamak imkansızdır.

Problem aynı kaldı. Değişen yalnızca temsildi. Temsilin hangi bilgileri açıkça gösterdiği, hangilerini gizlediği, [Bilgi temsili](./knowledge-representation) konusunun temel sorusudur.

::: tip Akılda tutun
Temsil, problemin hangi yanlarının görüneceğine karar verir. Bir problem çok zor görünüyorsa, algoritmayı değiştirmeden önce temsili değiştirmeyi deneyin.
:::

## Adım 3: Teknik seçmek

Temsil seçildiğinde, teknik çoğu zaman kendiliğinden belirginleşir. Yine de birkaç soru sormak işe yarar. Aşağıdaki akış, bu bölümdeki teknikler arasında ilk seçimi yapmanıza yardım eder:

<AiTechniqueChooserDiagram />

| Problemin işareti | Teknik | Bu bölümdeki konular |
| --- | --- | --- |
| Çözüm bir yol, yani bir eylem dizisi | Arama | [Arama algoritmaları](./search-algorithms), [Genişlik öncelikli arama](./breadth-first-search), [Derinlik öncelikli arama](./depth-first-search), [A* araması](./a-star-search), [Sezgisel arama](./heuristic-search) |
| Eylemler ön koşul ve etkileriyle tarif ediliyor, alan bağımsız bir çözücü isteniyor | Planlama | [Planlama sistemleri](./planning-systems) |
| Sıra önemsiz, kurallara uyan bir değer ataması aranıyor | Kısıt sağlama | [Kısıt sağlama problemleri](./constraint-satisfaction) |
| Sonuçlar belirsiz ya da bir rakip var | Karar verme | [Karar verme](./decision-making) |
| Uzmanların bilgisi "eğer ... ise ..." kalıbında | Kurallar ve mantık | [Kural tabanlı sistemler](./rule-based-systems), [Uzman sistemler](./expert-systems), [Çıkarım motorları](./inference-engines), [Mantıksal akıl yürütme](./logical-reasoning) |
| Kural yazılamıyor, ama çok sayıda örnek var | Öğrenme | [İstatistiksel yapay zeka](./statistical-ai), [Bağlantıcı yapay zeka](./connectionist-ai), [Öğrenen ajanlar](./learning-agents) |

Gerçek sistemler bu teknikleri çoğu zaman birlikte kullanır. Bir depo robotu, hangi paketi önce alacağını planlamayla, koridorlarda yolunu A* aramasıyla, bir insanın önüne çıkıp çıkmayacağını öğrenilmiş bir modelle tahmin eder. Teknik seçmek, problemin her parçasına uygun aracı bulmaktır.

Sınav problemimiz açıkça bir kısıt sağlama problemidir: sıra önemsiz, kurallara uyan bir atama aranıyor ve belirsizlik yok. Şimdi bu temsili koda dökelim. Önce veriler:

```python
from itertools import combinations

ogrenciler = {                       # her öğrencinin gireceği sınavlar
    "Ayşe": ["Matematik", "Fizik"],
    "Burak": ["Matematik", "Kimya"],
    "Can": ["Fizik", "Kimya"],
    "Deniz": ["Kimya", "Biyoloji"],
    "Ece": ["Biyoloji", "Tarih"],
    "Fatih": ["Fizik", "Tarih"],
}
sinavlar = ["Matematik", "Fizik", "Kimya", "Biyoloji", "Tarih"]   # değişkenler
oturumlar = ["Pzt-09", "Pzt-14", "Sal-09"]

alanlar = {s: list(oturumlar) for s in sinavlar}   # her sınav her oturuma konabilir...
alanlar["Tarih"] = ["Sal-09"]                       # ...Tarih hariç: tekli kısıt

cakisanlar = set()                    # ortak öğrencisi olan sınav çiftleri
for dersler in ogrenciler.values():
    for a, b in combinations(dersler, 2):
        cakisanlar.add(frozenset((a, b)))

print(len(cakisanlar))   # → 6
```

Kısıtları elle yazmadık. Öğrenci listesinden türettik. `combinations(dersler, 2)`, bir öğrencinin sınavlarından oluşturulabilecek bütün ikilileri üretir. Her ikili, `frozenset` olarak saklanır. Böylece ("Matematik", "Fizik") ile ("Fizik", "Matematik") aynı çift sayılır. Altı öğrenci altı farklı çakışma çifti üretti. Tarih'in pazartesi yapılamaması ise bir tekli kısıttır ve alanı küçülterek yazıldı.

Şimdi çözücü. Bu, [Kısıt sağlama problemleri](./constraint-satisfaction) konusundaki geri izleme aramasıdır. Tek bir farkı var: bir çözüm bulunca durmuyor, bütün çözümleri sırayla üretebiliyor. Bunu `yield` sözcüğüyle yapıyor. `yield` kullanan bir fonksiyona **üreteç** (**generator**) denir. Üreteç, her çağrıldığında bir sonraki sonucu verir ve kaldığı yerden devam eder.

```python
def cozumler(atama, kalan):
    if not kalan:                     # yerleşmemiş sınav kalmadı
        yield dict(atama)             # bulunan takvimin bir kopyasını ver
        return
    sinav, *geri_kalan = kalan        # ilk sınavı al, gerisini ayır
    for oturum in alanlar[sinav]:
        uygun = all(atama.get(diger) != oturum
                    for diger in sinavlar
                    if frozenset((sinav, diger)) in cakisanlar)
        if uygun:                     # çakıştığı hiçbir sınav bu oturumda değil
            atama[sinav] = oturum
            yield from cozumler(atama, geri_kalan)
            del atama[sinav]          # geri al ve sıradaki oturumu dene

ilk = next(cozumler({}, sinavlar))    # ilk çözümü iste
print(ilk)
# → {'Matematik': 'Pzt-09', 'Fizik': 'Pzt-14', 'Kimya': 'Sal-09', 'Biyoloji': 'Pzt-09', 'Tarih': 'Sal-09'}
```

Çözücü ilk takvimi buldu. Matematik, Fizik ve Kimya üç ayrı oturuma yerleşti, çünkü üçü birbiriyle çakışıyor (Ayşe, Burak ve Can yüzünden). Biyoloji ile Matematik'in ortak öğrencisi olmadığı için ikisi aynı oturumda olabildi. Tarih tek seçeneği olan salıya kondu.

`sinav, *geri_kalan = kalan` satırı, listenin ilk öğesini `sinav`'a, kalanını yeni bir liste olarak `geri_kalan`'a verir. `all(...)` ise içindeki koşulların hepsi doğruysa `True` döndürür.

::: tip Akılda tutun
Teknik seçerken önce problemin işaretlerine bakın: çözüm bir yol mu, bir atama mı, bir seçim mi? Kural mı var, örnek mi? Gerçek sistemler çoğu zaman birden çok tekniği birlikte kullanır.
:::

::: warning Her probleme aynı çekiçle vurmak
Bugün en çok konuşulan teknik makine öğrenmesi ve büyük dil modelleri (**LLM**). Ama bu sınav takvimi için bir model eğitmek hem gereksiz hem de risklidir. Öğrenilmiş bir model çoğu zaman iyi bir takvim önerir, ama bir öğrencinin iki sınavını aynı saate koymayacağını garanti etmez. Kısıt sağlama ise bu garantiyi verir ve çözüm yoksa bunu kesin olarak söyler. Kurallar açıkça yazılabiliyorsa, önce kurallara dayalı teknikleri düşünün. Öğrenmeyi, kuralların yazılamadığı yerlere saklayın.
:::

## Adım 4: Değerlendirmek

Bir çözüm bulmak işin sonu değildir. Değerlendirme dört soruyla yapılır:

| Soru | Anlamı | Sınav örneğinde |
| --- | --- | --- |
| Doğru mu? | Çözüm bütün katı koşulları sağlıyor mu? | Hiçbir öğrencinin iki sınavı aynı oturumda değil mi? |
| Ne kadar iyi? | Başarım ölçütüne göre puanı ne? | Aynı gün iki sınavı olan kaç öğrenci var? |
| Tam mı, en iyi mi? | Algoritma çözüm varsa bulur mu? Bulduğu en iyisi mi? | Geri izleme tamdır. Ama ilk çözüm en iyi olmayabilir |
| Ne kadar maliyetli? | Zaman ve bellek, problem büyüdükçe nasıl artıyor? | 5 sınav kolay. 500 sınav ve 50 oturum için ne olur? |

Tamlık, en iyilik, zaman ve bellek ölçütleri [Arama algoritmaları](./search-algorithms) konusunda algoritmaları karşılaştırırken kullanılan ölçütlerle aynıdır. Burada ikinci soruyu, yani başarım ölçütünü koda dökelim. Bir takvimde, aynı gün iki sınavı olan öğrencileri sayan bir fonksiyon yazalım ve bütün çözümleri bununla puanlayalım:

```python
def ayni_gun_sayisi(takvim):
    sayac = 0
    for dersler in ogrenciler.values():
        gunler = [takvim[d][:3] for d in dersler]   # "Pzt-09" → "Pzt"
        if len(gunler) != len(set(gunler)):         # aynı gün iki kez geçiyor mu?
            sayac += 1
    return sayac

hepsi = list(cozumler({}, sinavlar))                 # bütün çözümler
print(len(hepsi))                                    # → 6
print([ayni_gun_sayisi(t) for t in hepsi])           # → [1, 1, 1, 1, 2, 2]
```

Katı koşulları sağlayan altı takvim var. En iyileri bile bir öğrenciye aynı gün iki sınav veriyor. Hiçbir çözüm sıfıra inmiyor. Neden?

Cevap, 1. adımdaki tanımda gizli. Matematik, Fizik ve Kimya birbiriyle çakışıyor. Bu üç sınav üç farklı oturuma konmak zorunda. Ama elimizde yalnızca iki gün var. Üç oturumdan ikisi aynı gündedir. O gündeki iki sınavın ortak bir öğrencisi mutlaka vardır, çünkü üçü de birbiriyle çakışıyor. Bu yüzden esnek koşul bu tanımla asla tam sağlanamaz.

Algoritmada bir sorun yok. Sorun problemin tanımında. Değerlendirme bizi 1. adıma geri gönderdi.

### Başa dönmek: problemi yeniden tanımlamak

Okul yönetimiyle konuştuğunuzu ve çarşamba sabahı için bir oturum daha alabildiğinizi düşünün. Tanımı değiştirip aynı kodu yeniden çalıştıralım:

```python
oturumlar.append("Çar-09")           # yeni oturum
for s in sinavlar:
    if s != "Tarih":                  # Tarih yine yalnızca salıda olabilir
        alanlar[s] = list(oturumlar)

hepsi = list(cozumler({}, sinavlar))
en_iyi = min(hepsi, key=ayni_gun_sayisi)       # ölçüte göre en iyi takvim
print(len(hepsi), ayni_gun_sayisi(en_iyi))     # → 42 0
print(en_iyi)
# → {'Matematik': 'Pzt-09', 'Fizik': 'Çar-09', 'Kimya': 'Sal-09', 'Biyoloji': 'Pzt-09', 'Tarih': 'Sal-09'}
```

Artık 42 geçerli takvim var ve en iyisinde hiçbir öğrencinin aynı gün iki sınavı yok. Çözücüde tek satır değişmedi. Değişen yalnızca problemin tanımıydı.

Bu örnek küçük ama dersi büyük: dört adım bir döngüdür. Değerlendirme, çoğu zaman yeni bir algoritmaya değil, daha iyi bir tanıma götürür.

::: tip Akılda tutun
Değerlendirmede dört soru sorun: Doğru mu? Ne kadar iyi? Tam ve en iyi mi? Ne kadar maliyetli? Ölçüt hiçbir çözümde tutmuyorsa, nedeni algoritmada değil, tanımda olabilir.
:::

::: warning Çözümü yalnızca çözücüye sordurmak
Yukarıdaki çözücü yalnızca `cakisanlar` kümesine bakıyor. Öğrenci listesi eksik girildiyse, örneğin bir öğrencinin Kimya'ya da girdiği unutulduysa, çözücü o çakışmayı bilmez ve "geçerli" bir takvim üretir. Doğruluğu denetlerken, çözücüden bağımsız bir sınama kullanın: takvimi gerçek kayıt listesiyle karşılaştıran ayrı bir fonksiyon yazın ya da takvimi ilgili kişilere onaylatın.
:::

## GPS ve araç–amaç analizi

"Her problemi aynı yöntemle çözen bir program yazılabilir mi?" sorusu, yapay zekanın ilk yıllarından beri sorulur. Bu sorunun ilk ciddi cevabı **Genel Problem Çözücü** (**General Problem Solver**, **GPS**) adlı programdır.

GPS, 1957'de Allen Newell, J. C. Shaw ve Herbert A. Simon tarafından RAND Corporation ile bağlantılı bir çalışmada geliştirildi. Üçlünün program hakkındaki "Report on a general problem-solving program" başlıklı bildirisi 1959'da yayımlandı. Program, o dönemin IPL (**Information Processing Language**) adlı alt düzey dilinde yazılmıştı.

GPS'in tarihi önemi bir tasarım fikrindedir. GPS, problemin bilgisini problem çözme stratejisinden ayıran ilk programdır. Belli bir problemin bilgisi (hangi işlemler var, ne işe yarıyorlar) girdi olarak verilir. Strateji ise her problem için aynıdır. Bu sayfada sınav takvimi için yazdığımız `cozumler` fonksiyonu da, [Planlama sistemleri](./planning-systems) konusundaki `planla` fonksiyonu da aynı fikri taşır.

Newell ve Simon 1975'te ACM Turing Ödülü'nü birlikte aldılar. Simon 1978'de ekonomi alanında Nobel ödülüne de layık görüldü. Yapay zekanın bu ilk dönemi [Yapay zekanın tarihçesi](./history) ve [Sembolik yapay zeka](./symbolic-ai) konularında ayrıntılı anlatılır.

### Araç–amaç analizi

GPS'in stratejisinin adı **araç–amaç analizi** (**means–ends analysis**) dir. Fikir şudur:

1. Şu anki durum ile hedef arasındaki **farkı** bulun.
2. Bu farkı azaltan bir **araç**, yani bir işlem (**operator**) seçin.
3. İşlem hemen uygulanamıyorsa, onun ön koşullarını yeni **alt hedefler** yapın ve aynı yöntemi onlara uygulayın.
4. Alt hedefler sağlanınca işlemi uygulayın ve kalan farka geçin.

Newell ve Simon, 1972'de yayımlanan *Human Problem Solving* kitabında bu düşünme biçimini şöyle bir gündelik örnekle anlatır (serbest çeviri):

> Oğlumu anaokuluna götürmek istiyorum. Elimdeki ile istediğim arasındaki fark ne? Mesafe. Mesafeyi ne değiştirir? Arabam. Arabam çalışmıyor. Çalışması için ne gerekir? Yeni bir akü. Yeni aküler nerede bulunur? Bir oto tamircisinde. Tamircinin yeni akü takmasını istiyorum, ama tamirci akü gerektiğini bilmiyor. Zorluk ne? İletişim. İletişimi ne sağlar? Telefon... ve bu böyle sürer.

Bu örneği Python'a çevirelim. Her işlem, [Planlama sistemleri](./planning-systems) konusundaki STRIPS eylemleri gibi bir ad, ön koşullar, eklenenler ve silinenlerden oluşur. Bu kez işlemleri kısa tutmak için birer demet (**tuple**) olarak yazıyoruz:

```python
operatorler = [   # (ad, ön koşullar, eklenenler, silinenler)
    ("cocugu_okula_gotur", {"cocuk_evde", "araba_calisiyor"},
     {"cocuk_okulda"}, {"cocuk_evde"}),
    ("tamirci_aku_taksin", {"araba_aku_istiyor", "tamirci_sorunu_biliyor",
                            "tamirci_odendi"},
     {"araba_calisiyor"}, set()),
    ("sorunu_anlat", {"tamirciyle_konusuluyor"},
     {"tamirci_sorunu_biliyor"}, set()),
    ("tamirciyi_ara", {"numara_biliniyor"},
     {"tamirciyle_konusuluyor"}, set()),
    ("rehbere_bak", {"rehber_var"}, {"numara_biliniyor"}, set()),
    ("parayi_ode", {"para_var"}, {"tamirci_odendi"}, {"para_var"}),
]
```

Şimdi araç–amaç analizinin kendisi. `ulas` fonksiyonu bir hedefe ulaşmaya çalışır. Hedef zaten durumdaysa fark yoktur. Değilse, hedefi ekleyen bir işlem (araç) arar ve onun ön koşullarını alt hedef olarak kendine sorar. `yigin`, o anda peşinde olunan hedefleri tutar. Bir hedef kendi alt hedefi olarak yeniden karşısına çıkarsa, sonsuz döngüye girmemek için o yoldan vazgeçer.

```python
def ulas(durum, hedef, yigin, girinti=0):
    bosluk = "  " * girinti
    if hedef in durum:                # fark yok
        return durum
    if hedef in yigin:                # bu hedefin peşindeyiz zaten: döngü
        return None
    for ad, on, ekle, sil in operatorler:
        if hedef not in ekle:         # bu işlem farkı azaltmıyor
            continue
        print(f"{bosluk}fark: {hedef} -> arac: {ad}")
        ara_durum = durum
        for alt_hedef in sorted(on):  # ön koşullar alt hedef olur
            ara_durum = ulas(ara_durum, alt_hedef, yigin | {hedef}, girinti + 1)
            if ara_durum is None:
                break
        if ara_durum is not None and on <= ara_durum:   # ön koşullar hala doğru mu?
            plan.append(ad)
            return (ara_durum - sil) | ekle             # işlemi uygula
    return None

plan = []
baslangic = {"cocuk_evde", "araba_aku_istiyor", "rehber_var", "para_var"}
son = ulas(baslangic, "cocuk_okulda", set())
print(plan)
# → fark: cocuk_okulda -> arac: cocugu_okula_gotur
# →   fark: araba_calisiyor -> arac: tamirci_aku_taksin
# →     fark: tamirci_odendi -> arac: parayi_ode
# →     fark: tamirci_sorunu_biliyor -> arac: sorunu_anlat
# →       fark: tamirciyle_konusuluyor -> arac: tamirciyi_ara
# →         fark: numara_biliniyor -> arac: rehbere_bak
# → ['parayi_ode', 'rehbere_bak', 'tamirciyi_ara', 'sorunu_anlat', 'tamirci_aku_taksin', 'cocugu_okula_gotur']
```

Çıktının girintileri, araç–amaç analizinin nasıl derinleştiğini gösterir. Çocuğu okula götürmek için araba çalışmalı. Araba için tamircinin akü takması gerek. Bunun için tamircinin parasını almış ve sorunu biliyor olması gerek. Sorunu bilmesi için onunla konuşulmalı, bunun için telefon numarası gerek. Numarayı rehberden bulursunuz.

Planın sırası ise tersinedir: en derindeki alt hedeflerin işlemleri önce uygulanır. Önce para ödenir, rehbere bakılır, tamirci aranır, sorun anlatılır, akü takılır ve en son çocuk okula götürülür. Araç–amaç analizi hedeften geriye doğru düşünür, ama planı ileriye doğru kurar.

<AiMeansEndsDiagram />

Para olmasaydı ne olurdu?

```python
plan = []
print(ulas({"cocuk_evde", "araba_aku_istiyor", "rehber_var"}, "cocuk_okulda", set()))
print(plan)
# → fark: cocuk_okulda -> arac: cocugu_okula_gotur
# →   fark: araba_calisiyor -> arac: tamirci_aku_taksin
# →     fark: tamirci_odendi -> arac: parayi_ode
# → None
# → []
```

`parayi_ode` işleminin ön koşulu "para_var" ve bu olguyu ekleyen hiçbir işlem yok. Alt hedef sağlanamayınca bütün zincir çöker ve fonksiyon `None` döndürür. Program, başka bir yol olmadığını da bu sayede söyleyebilir.

::: tip Akılda tutun
Araç–amaç analizi şu döngüdür: farkı bul, farkı azaltan aracı seç, aracın ön koşullarını yeni hedef yap. Hedeften geriye doğru düşünür, planı ileriye doğru kurar.
:::

### GPS'in sınırları

GPS, Hanoi Kuleleri gibi küçük bulmacaları ve basit mantık problemlerini çözebildi. Ama gerçek dünyadaki problemlerde başarısız oldu. Bunun iki temel nedeni vardı.

Birincisi **kombinatoryal patlamaydı** (**combinatorial explosion**). Problemin boyutu biraz büyüdüğünde, denenecek alt hedef ve işlem birleşimlerinin sayısı hızla büyür. GPS bu büyüklük içinde kolayca yolunu kaybediyordu. Bu, [Durum uzayı araması](./state-space-search) konusunda göreceğiniz durum uzayı patlamasının aynısıdır.

İkincisi, alt hedeflerin birbirini bozabilmesiydi. Yukarıdaki kodda `on <= ara_durum` denetimi bunun için var: bir ön koşul sağlandıktan sonra, başka bir alt hedefin işlemi onu silmiş olabilir. Bu durum, [Planlama sistemleri](./planning-systems) konusundaki Sussman anomalisinin ta kendisidir. Peter Norvig, GPS'i yeniden kurduğu *Paradigms of Artificial Intelligence Programming* kitabında, basit bir GPS'in Sussman anomalisini hedefleri hangi sırayla verirseniz verin çözemediğini gösterir.

Norvig'in kitabındaki değerlendirme, GPS'in adının vaat ettiği ile yapabildiği arasındaki farkı özetler: GPS, alana bağlı olmaması anlamında geneldir, ama ilginç problemlerin çoğunu çözemediği için genel bir problem çözücü değildir. Yine de GPS'in fikirleri kaybolmadı. Problem uzayı, alt hedefler ve üretim kuralları gibi kavramlar, daha sonra Newell ve arkadaşlarının geliştirdiği Soar bilişsel mimarisine taşındı. Planlama alanındaki STRIPS de araç–amaç analizinden doğrudan etkilendi.

::: warning "Genel" adını taşıyan bir sistem, gerçekten genel olmayabilir
GPS adını bir hedeften aldı, bir başarıdan değil. Simon o dönemde, düşünen ve öğrenen makinelerin yakında insan zihninin uğraştığı bütün problemlere el atacağı yönünde iddialı sözler söyledi. GPS bu beklentileri karşılayamadı. Bir yapay zeka sisteminin "genel" olduğu söylendiğinde, hangi problem ailesinde sınandığını ve problem büyüdükçe nasıl davrandığını sorun. Genel zeka iddiaları ve bunların nasıl ölçüldüğü [Genel yapay zeka](./general-ai) ve [Yapay genel zeka (AGI)](./agi) konularında ele alınır.
:::

## Bölümü bir araya getirmek

Bu sayfadaki dört adım, bölümdeki konuların her birini bir yere yerleştirir:

| Adım | İlgili konular |
| --- | --- |
| Tanımla | [Akıllı ajanlar](./intelligent-agents), [Ajan ortamları](./agent-environments), [Ajanlarda rasyonellik](./agent-rationality) |
| Temsil et | [Bilgi temsili](./knowledge-representation), [Durum uzayı araması](./state-space-search), [Ontolojiler](./ontologies), [Bilgi grafları](./knowledge-graphs) |
| Teknik seç | [Arama algoritmaları](./search-algorithms), [Kısıt sağlama problemleri](./constraint-satisfaction), [Planlama sistemleri](./planning-systems), [Karar verme](./decision-making), [Kural tabanlı sistemler](./rule-based-systems), [Öğrenen ajanlar](./learning-agents) |
| Değerlendir | [Arama algoritmaları](./search-algorithms) (tamlık, en iyilik, karmaşıklık), [Açıklanabilir yapay zeka](./explainable-ai), [Sorumlu yapay zeka](./responsible-ai) |

Bir problemle karşılaştığınızda bu tabloyu bir kontrol listesi gibi kullanabilirsiniz. Her satır, "bu adımda neyi unutmuş olabilirim?" sorusunun cevabının nerede olduğunu gösterir.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Problem çözme | Problem solving | Şu anki durum ile istenen durum arasındaki farkı kapatma |
| Başarım ölçütü | Performance measure | Bir çözümün ne kadar iyi olduğunu gösteren ölçüt |
| Katı / esnek koşul | Hard / soft constraint | Mutlaka sağlanması gereken / tercih niteliğindeki koşul |
| Temsil | Representation | Problemin programın işleyebileceği yapılarla yazılması |
| Kırpılmış satranç tahtası | Mutilated chessboard | Temsilin önemini gösteren klasik domino problemi |
| Üreteç | Generator | `yield` ile sonuçları birer birer veren Python fonksiyonu |
| Tamlık | Completeness | Çözüm varsa algoritmanın onu mutlaka bulması |
| Genel Problem Çözücü | General Problem Solver (GPS) | Newell, Shaw ve Simon'ın 1957'de geliştirdiği program |
| Araç–amaç analizi | Means–ends analysis | Farkı bulup onu azaltan aracı seçen problem çözme yöntemi |
| İşlem | Operator | Durumu değiştiren, ön koşulları ve etkileri olan adım |
| Alt hedef | Subgoal | Bir işlemin ön koşulunu sağlamak için kurulan hedef |
| Kombinatoryal patlama | Combinatorial explosion | Olasılık sayısının problem büyüdükçe hızla artması |

## Özet

::: tip Özet
- Bir problem, şu anki durum ile istenen durum arasındaki, nasıl kapatılacağı hemen belli olmayan bir farktır.
- Yapay zeka ile problem çözme dört adımdır: tanımla, temsil et, teknik seç, değerlendir. Adımlar bir döngü oluşturur.
- Tanımlarken hedefi, katı ve esnek koşulları ve başarım ölçütünü ayrı ayrı yazın.
- Aynı problem farklı biçimlerde temsil edilebilir. İyi bir temsil, zor bir problemi kolaylaştırır.
- Teknik, problemin işaretlerine göre seçilir: yol için arama ya da planlama, atama için kısıt sağlama, belirsizlik için karar verme, açık kurallar için mantık, örnekler için öğrenme.
- Değerlendirme doğruluk, kalite, tamlık ve maliyeti sorar. Sınav örneğinde değerlendirme, problemin tanımını değiştirmeyi gerektirdi.
- GPS (Newell, Shaw ve Simon, 1957), problem bilgisini stratejiden ayıran ilk programdı. Stratejisi araç–amaç analiziydi. Kombinatoryal patlama ve birbirini bozan alt hedefler yüzünden küçük problemlerin ötesine geçemedi.
:::

## Kaynaklar

- [Wikipedia: General Problem Solver](https://en.wikipedia.org/wiki/General_Problem_Solver)
- [Wikipedia: Means–ends analysis](https://en.wikipedia.org/wiki/Means%E2%80%93ends_analysis)
- [Peter Norvig, Paradigms of Artificial Intelligence Programming, Bölüm 4: GPS](https://github.com/norvig/paip-lisp/blob/main/docs/chapter4.md)
- [Wikipedia: How to Solve It](https://en.wikipedia.org/wiki/How_to_Solve_It)
- [Russell ve Norvig, Artificial Intelligence: A Modern Approach, kitap sitesi](https://aima.cs.berkeley.edu/)
- [Python belgeleri: itertools.combinations](https://docs.python.org/3/library/itertools.html#itertools.combinations)
