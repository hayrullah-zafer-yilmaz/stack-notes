---
title: Az örnekli prompt (Few-Shot Prompting)
description: Az örnekli prompt'u uygulamada kurmak, örnek havuzu hazırlamak ve denetlemek, kaç örnek kullanılacağı ve çok örnekli prompt, sorguya benzerliğe göre dinamik örnek seçimi ve etiket dengesi, sıra etkisi ve yakınlık yanlılığını test etmek, biçim tutarlılığı, örnekleri sohbet turu ya da etiketli blok olarak vermek, Python örnekleri.
---

# Az örnekli prompt (Few-Shot Prompting)

Az örnekli prompt'ta modele görevi birkaç çözülmüş örnekle gösterirsiniz. Birkaç örneği prompt'a yapıştırmak kolaydır; zor olan, hangi örneklerin, kaç tane, hangi sırayla ve hangi biçimde konacağına karar vermektir. Bu sayfada bu kararları uygulamada nasıl vereceğinizi, örnek havuzunu nasıl kuracağınızı ve örnekleri her sorguya göre nasıl seçeceğinizi göreceksiniz.

::: info Bu konuda
- Bölüm 10'dan kısa bir hatırlatma
- Örnek havuzu: neler girer, nasıl denetlenir?
- Kaç örnek? Az örnekten çok örnekli prompt'a
- Sorguya göre dinamik örnek seçimi ve etiket dengesi
- Sıra etkisini test etmek ve yakınlık yanlılığı
- Biçim tutarlılığı
- Örnekler sohbet turu olarak mı, etiketli blok olarak mı?
- Tuzaklar ve güvenlik
:::

## Bölüm 10'dan hatırlatma

İstem (**prompt**), modele gönderdiğiniz metnin tamamıdır. Az örnekli (**few-shot**) prompt'ta bu metin bir talimat, birkaç girdi-çıktı örneği ve asıl sorgudan oluşur. Kavramın kökeni, bir az örnekli prompt'un parçaları ve standart kütüphaneyle dengeli bir prompt oluşturucu [Az örnekle öğrenme](../10-large-language-models/few-shot-learning) konusunda anlatıldı. Aynı sayfa üç önemli bulguyu da ayrıntılı anlatıyor:

- Sorguya benzeyen örnekler, rastgele seçilmiş örneklerden genellikle daha iyi çalışır (Liu ve arkadaşları, 2021).
- Örneklerin yalnızca sırası değiştirilerek doğruluk çok büyük ölçüde oynayabilir (Zhao ve arkadaşları, 2021; Lu ve arkadaşları, 2021).
- Model, prompt'ta sık geçen etikete (çoğunluk etiketi yanlılığı, **majority label bias**) ve sona yakın görülen etikete (yakınlık yanlılığı, **recency bias**) yönelebilir. Zhao ve arkadaşları bunları ölçüp düzelten bağlamsal kalibrasyonu önerdi.

Bu sayfa o bulguları tekrar etmek yerine, onları bir uygulamanın içinde nasıl kullanacağınıza odaklanıyor. Bağlam içi öğrenmenin genel mekanizması [Bağlam içi öğrenme](../10-large-language-models/in-context-learning) konusundadır.

## Örnek havuzu

Gerçek bir uygulamada örnekleri her seferinde elle yazmazsınız. Bir örnek havuzu (**example pool**) tutarsınız ve prompt'u her istekte bu havuzdan kurarsınız. Havuzun kalitesi, prompt'un kalitesinin üst sınırıdır.

İyi bir havuzda şunlar bulunur:

- **Her etiketten yeterince örnek.** Havuzda hiç örneği olmayan bir etiketi model prompt'ta da göremez. Az görülen etiketler için örnek bulmak zordur, ama en çok onlara ihtiyaç vardır.
- **Gerçek kullanıma benzeyen örnekler.** Anthropic'in rehberi (2026) örneklerin gerçek kullanım durumunu yakından yansıtmasını, uç durumları kapsamasını ve modelin istenmeyen kalıplar çıkarmayacağı kadar çeşitli olmasını önerir. OpenAI'nin prompt rehberi (2026) de olası girdilerin çeşitli bir yelpazesini göstermeyi önerir.
- **Sınır durumları.** "Kargom gelmedi, paramı geri istiyorum" gibi iki kategoriye birden uyan talepler ve bunların sizin iş kuralınıza göre doğru etiketi. Bu örnekler, talimatla anlatması zor olan ayrımları gösterir.
- **Benzer görünen ama farklı etiketli örnekler.** "Kargo ücreti iki kez alınmış" (Fatura) ile "Kargo iki kez yanlış adrese gitti" (Kargo) gibi. Model yalnızca "kargo" sözcüğüne bakarak karar vermemeyi bu tür çiftlerden öğrenir.

Her örneğin bir kimliği (**id**) olmalıdır. Hangi istekte hangi örneklerin kullanıldığını ancak böyle kaydedebilir, kötü bir sonucun hangi örnekten kaynaklandığını bulabilirsiniz.

Havuz büyüdükçe içine hatalar da girer: yanlış yazılmış etiketler, aynı örneğin iki kopyası, test kümesine de konmuş bir örnek. Aşağıdaki fonksiyon bu üç hatayı ve hiç örneği olmayan etiketleri bulur.

```python
from collections import Counter

gecerli_etiketler = {"Kargo", "Fatura", "Teknik", "Diğer"}


def havuzu_denetle(havuz, test_metinleri):
    sorunlar = []
    for kimlik, metin, etiket in havuz:
        if etiket not in gecerli_etiketler:
            sorunlar.append(f"{kimlik}: geçersiz etiket {etiket!r}")
        if metin.strip() in test_metinleri:
            sorunlar.append(f"{kimlik}: test kümesinde de var")
    metinler = Counter(metin.strip().casefold() for _, metin, _ in havuz)
    for metin, adet in metinler.items():
        if adet > 1:
            sorunlar.append(f"aynı metin {adet} kez: {metin!r}")
    dagilim = Counter(etiket for _, _, etiket in havuz)
    eksik = gecerli_etiketler - dagilim.keys()
    if eksik:
        sorunlar.append(f"hiç örneği olmayan etiketler: {sorted(eksik)}")
    return dagilim, sorunlar


havuz = [
    ("o1", "Kargo üç gün gecikti.", "Kargo"),
    ("o2", "Kartımdan iki kez ücret çekildi.", "Fatura"),
    ("o3", "kartımdan iki kez ücret çekildi.", "Fatura"),
    ("o4", "Uygulama açılırken çöküyor.", "teknik"),
    ("o5", "Mağazanız pazar günü açık mı?", "Diğer"),
]
test_metinleri = {"Mağazanız pazar günü açık mı?", "Şifremi unuttum."}

dagilim, sorunlar = havuzu_denetle(havuz, test_metinleri)
print(dict(dagilim))
for sorun in sorunlar:
    print("-", sorun)
```

```text
{'Kargo': 1, 'Fatura': 2, 'teknik': 1, 'Diğer': 1}
- o4: geçersiz etiket 'teknik'
- o5: test kümesinde de var
- aynı metin 2 kez: 'kartımdan iki kez ücret çekildi.'
- hiç örneği olmayan etiketler: ['Teknik']
```

Havuzdaki her örnek bir `(kimlik, metin, etiket)` üçlüsüdür. Denetim dört sorun buldu:

- `o4` etiketini küçük harfle "teknik" diye yazmış. Model bu yazımı kopyalayabilir; kodunuz da "teknik" ile "Teknik"i farklı sayar.
- Aynı yazım hatası yüzünden "Teknik" etiketinin havuzda hiç örneği kalmamış görünüyor. İki sorun aslında tek bir hatadan doğdu.
- `o2` ile `o3` yalnızca ilk harfin büyüklüğünde farklı. `casefold()` ile karşılaştırınca aynı metin oldukları ortaya çıktı. Aynı örneğin iki kopyası prompt'a birlikte girerse, o etiketi gereksiz yere güçlendirir.
- `o5` test kümesinde de var. Bu örnek prompt'a girerse model test sorusunun cevabını doğrudan prompt'tan okur ve ölçtüğünüz başarı gerçekte olduğundan yüksek çıkar.

Bu denetimi havuz her değiştiğinde, örneğin otomatik testlerinizin bir parçası olarak çalıştırın. Prompt testleri [Prompt testleri](./prompt-testing) konusunda anlatılır.

::: tip Akılda tutun
Örnek havuzunu kod gibi ele alın: her örneğe bir kimlik verin, etiketleri ve kopyaları otomatik denetleyin ve havuzu test kümesinden ayrı tutun.
:::

## Kaç örnek?

Tek bir doğru sayı yoktur, ama iyi bir başlangıç noktası vardır. Anthropic'in rehberi (2026) en iyi sonuç için 3 ile 5 örnek önerir. Bu sayı, çoğu sınıflandırma ve dönüştürme işinde her etiketi ve birkaç sınır durumunu göstermeye yeter, prompt'u da çok uzatmaz.

Sayıyı tahminle değil ölçerek seçin. Aynı değerlendirme kümesinde 0, 1, 3, 5 ve 8 örnekle doğruluğu ölçüp bir eğri çizin. Eğri genellikle ilk birkaç örnekte hızla yükselir, sonra yataylaşır. Yataylaştığı noktadan sonra eklenen her örnek prompt'u uzatır, maliyeti artırır ama sonucu pek değiştirmez. Değerlendirmenin nasıl kurulacağı [Prompt değerlendirme](./prompt-evaluation) konusunda anlatılır.

Bağlam pencereleri büyüdükçe çok daha fazla örnek kullanmak da mümkün hale geldi. Rishabh Agarwal ve arkadaşları 2024'te yayımladıkları "Many-Shot In-Context Learning" makalesinde yüzlerce, hatta binlerce örnekle çalışan çok örnekli prompt'u (**many-shot prompting**) inceledi. Az örnekten çok örneğe geçmenin birçok üretim ve sınıflandırma görevinde belirgin kazançlar getirdiğini, çok örnekli prompt'un ön eğitimden gelen yanlılıkları aşabildiğini ve bazı görevlerde ince ayara yakın sonuç verdiğini bildirdiler. Aynı makale bir bedeli de not eder: çıkarım maliyeti örnek sayısıyla doğrusal olarak artar.

Bu bulgu "her zaman çok örnek kullanın" demek değildir. Çok örnekli prompt, elinizde çok sayıda etiketli örnek olduğunda ve ince ayar bir seçenek olmadığında düşünülecek bir yoldur. Her istekte binlerce örnek okutmanın maliyetini, sabit prompt'u önbelleğe alan sağlayıcılarda kısmen azaltabilirsiniz; ama gecikme ve bağlam penceresi sınırı yine de geçerlidir. Bağlam penceresinin sınırları [Bağlam uzunluğu](../10-large-language-models/context-length) konusunda anlatılır.

::: tip Akılda tutun
3 ile 5 örnekle başlayın ve örnek sayısına göre doğruluk eğrisini ölçün. Eğrinin yataylaştığı yerde durun; daha fazla örnek yalnızca ölçülmüş bir kazanç varsa eklenmelidir.
:::

## Sorguya göre dinamik örnek seçimi

Sabit örnekler (her istekte aynı 4 örnek) kurması en kolay yoldur ve her istekte aynı prompt'u ürettiği için hata ayıklaması da kolaydır. Ama girdiler çeşitliyse, sabit örnekler bazı sorgulara hiç benzemez. Dinamik seçimde (**dynamic example selection**) her sorgu için havuzdan o sorguya en çok benzeyen örnekler seçilir.

Benzerliği ölçmenin en basit yolu sözcük örtüşmesidir. Jaccard benzerliği (**Jaccard similarity**) iki metnin sözcük kümelerini karşılaştırır: ortak sözcüklerin sayısını, iki metindeki farklı sözcüklerin toplam sayısına böler. Sonuç 0 (hiç ortak sözcük yok) ile 1 (sözcük kümeleri aynı) arasındadır.

<PeFewShotSelectionDiagram />

Türkçede bu yöntemin bir sorunu var: sözcükler ek alır. "Ücret" ile "ücreti" farklı sözcüklerdir ve basit bir karşılaştırmada eşleşmez. Aşağıdaki kod bunun için kaba bir çözüm kullanıyor: her sözcüğün yalnızca ilk beş harfini alıyor. Bu, gerçek bir kök bulma (**stemming**) yöntemi değildir, ama "ücret", "ücreti" ve "ücretimi" sözcüklerini aynı "ücret" köküne indirir. Ayrıca "ve", "bir", "bu" gibi her metinde geçen sözcükler (**stop words**) karşılaştırmadan çıkarılıyor.

```python
import re


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


bos_sozcukler = {"ve", "bir", "bu", "de", "da", "çok", "ama", "için", "mi", "ile"}


def sozcukler(metin, kok_uzunlugu=5):
    return {s[:kok_uzunlugu] for s in re.findall(r"\w+", tr_kucuk(metin)) if s not in bos_sozcukler}


def jaccard(a, b):
    a, b = sozcukler(a), sozcukler(b)
    return len(a & b) / len(a | b) if a | b else 0.0


havuz = [
    ("o1", "Kargo üç gün gecikti, kutu da ezik geldi.", "Kargo"),
    ("o2", "Kargo takip numarası çalışmıyor.", "Kargo"),
    ("o3", "Kartımdan iki kez ücret çekildi.", "Fatura"),
    ("o4", "İade ettiğim ürünün ücreti hala yatmadı.", "Fatura"),
    ("o5", "Uygulama açılırken çöküyor.", "Teknik"),
    ("o6", "Şifre sıfırlama e-postası gelmiyor.", "Teknik"),
    ("o7", "Kargo ücreti faturama iki kez yansımış.", "Fatura"),
    ("o8", "Mağazanın çalışma saatleri nedir?", "Diğer"),
]


def benzer_sec(sorgu, havuz, k=3, etiket_basina_en_fazla=2):
    puanli = sorted(havuz, key=lambda o: jaccard(sorgu, o[1]), reverse=True)
    secilenler, sayac = [], {}
    for ornek in puanli:
        etiket = ornek[2]
        if sayac.get(etiket, 0) < etiket_basina_en_fazla:
            secilenler.append(ornek)
            sayac[etiket] = sayac.get(etiket, 0) + 1
        if len(secilenler) == k:
            break
    return list(reversed(secilenler))


sorgu = "Kargo ücreti iki kez alınmış, kargo da gecikti."
for kimlik, metin, etiket in sorted(havuz, key=lambda o: jaccard(sorgu, o[1]), reverse=True)[:5]:
    print(f"{kimlik} {jaccard(sorgu, metin):.2f} {etiket:7} {metin}")
print()
for sinir in (2, 1):
    secim = benzer_sec(sorgu, havuz, k=4, etiket_basina_en_fazla=sinir)
    print(f"etiket başına en fazla {sinir}:", [f"{o[0]}/{o[2]}" for o in secim])
```

```text
o7 0.50 Fatura  Kargo ücreti faturama iki kez yansımış.
o3 0.38 Fatura  Kartımdan iki kez ücret çekildi.
o1 0.18 Kargo   Kargo üç gün gecikti, kutu da ezik geldi.
o2 0.11 Kargo   Kargo takip numarası çalışmıyor.
o4 0.09 Fatura  İade ettiğim ürünün ücreti hala yatmadı.

etiket başına en fazla 2: ['o2/Kargo', 'o1/Kargo', 'o3/Fatura', 'o7/Fatura']
etiket başına en fazla 1: ['o8/Diğer', 'o5/Teknik', 'o1/Kargo', 'o7/Fatura']
```

Kodu parça parça okuyalım:

- `sozcukler` metni küçük harfe çevirir, sözcükleri bulur, boş sözcükleri atar ve her sözcüğün ilk beş harfini bir kümeye koyar. `s[:kok_uzunlugu]` beş harften kısa sözcükleri olduğu gibi bırakır.
- `jaccard` iki kümenin kesişimini (`&`) birleşimine (`|`) böler. İki metin de boşsa sıfıra bölmemek için 0 döndürür.
- İlk tablo havuzu sorguya benzerliğe göre sıralıyor. `o7` hem "kargo" hem "ücret" hem "iki kez" içerdiği için en üstte. `o3` "ücret" köküyle eşleşti; kök kırpma olmasaydı "ücreti" ile "ücret" eşleşmez ve `o3` daha aşağıda kalırdı.
- `benzer_sec` puan sırasıyla ilerler, ama her etiketten en fazla `etiket_basina_en_fazla` kadar örnek alır. Sonunda listeyi ters çevirir; böylece en benzer örnek en sonda, yani sorguya en yakın yerde durur.

İki satırlık son çıktı, seçimdeki asıl ödünleşimi gösteriyor. Etiket başına iki örneğe izin verilince seçki çok benzer ama yalnızca iki etiketli: model "Teknik" ve "Diğer" etiketlerini hiç görmüyor. Sınır bire inince dört etiketin hepsi temsil ediliyor, ama `o8` ve `o5` sorguyla hiç ilgisiz örnekler. Hangisinin daha iyi olduğu görevinize bağlıdır ve bunu yine ölçerek bulursunuz.

Sözcük örtüşmesi basit ve hızlıdır, ama anlamı yakalamaz: "Paket hala elime ulaşmadı" ile "Kargo gecikti" ortak sözcük içermez. Anlamca benzerliği ölçmek için metinleri sayı vektörlerine çeviren gömme vektörleri (**embeddings**) kullanılır; bu yöntem [Gömme Vektörleri ve Vektör Veritabanları](../16-embeddings-and-vector-databases/) bölümünde, benzer örnekleri büyük bir havuzdan hızla getirmek ise [RAG bölümünde](../17-retrieval-augmented-generation/) anlatılır.

::: warning Dinamik seçim prompt'u her istekte değiştirir
Sabit örneklerde aynı sorgu her zaman aynı prompt'u üretir. Dinamik seçimde ise havuza eklenen tek bir örnek, birçok sorgunun prompt'unu değiştirebilir. Dün doğru sınıflandırılan bir talep bugün yanlış sınıflandırılırsa, nedenini bulmak için o istekte hangi örneklerin seçildiğini bilmeniz gerekir. Her istekte seçilen örneklerin kimliklerini kaydedin. Ayrıca, değişmeyen bir prompt başlangıcını önbelleğe alan sağlayıcılarda, örnekler her istekte değiştiği için bu önbellekten yararlanma olanağı azalır; değişmeyen talimatı başa, değişen örnekleri sona koymak bunu kısmen korur.
:::

::: tip Akılda tutun
Dinamik seçimde benzerlik ile etiket çeşitliliği arasında bir denge kurmanız gerekir. Etiket başına bir sınır koyun, en benzer örneği sona yerleştirin ve seçilen örneklerin kimliklerini kaydedin.
:::

## Sıra etkisini test etmek

Örneklerin sırası sonucu etkiler. Bölüm 10'daki deneylerde yalnızca sıra değiştirilerek doğruluğun nasıl oynadığını gördünüz. Peki en benzer örneği en sona koymak her zaman doğru mu? Liu ve arkadaşları (2021) bu soruyu da denedi: en benzer örneğin sorguya en yakın durduğu ters sıra, bir veri kümesinde (Natural Questions) en iyi sonucu verdi, ama iki başka veri kümesinde olağan sıra biraz daha iyiydi. Yazarların vardığı sonuç, sıra seçiminin veriye bağlı olduğuydu.

Bu yüzden sırayı da ölçmeniz gerekir. Aşağıdaki kod, yakınlık yanlılığını kaba bir kuralla taklit eden sahte bir model kullanıyor. Kod önceki bloğun devamıdır ve `sozcukler` ile `havuz` tanımlarını kullanır. `sahte_model` gerçek bir model değildir: sorguda bir etiketin ipucu sözcükleri açıkça öndeyse o etiketi seçer; değilse son örneğin etiketini tekrarlar. Gerçek modeller bu kadar mekanik değildir, ama Zhao ve arkadaşlarının gözlediği eğilim bu yöndedir.

`itertools.permutations` bir listenin bütün sıralamalarını üretir; üç örnek için 3 × 2 × 1 = 6 sıra vardır.

```python
from collections import Counter
from itertools import permutations

ipuclari = {
    "Kargo": {"kargo", "gecik", "takip"},
    "Fatura": {"ücret", "fatur", "iade"},
    "Teknik": {"uygul", "şifre", "çöküy"},
}


def sahte_model(ornekler, sorgu):
    kokler = sozcukler(sorgu)
    puanlar = {etiket: len(kokler & ipucu) for etiket, ipucu in ipuclari.items()}
    en_yuksek = max(puanlar.values())
    adaylar = [etiket for etiket, puan in puanlar.items() if puan == en_yuksek]
    if len(adaylar) == 1 and en_yuksek > 0:
        return adaylar[0]
    return ornekler[-1][2]


secilenler = [havuz[0], havuz[2], havuz[7]]
belirsiz = "Kargo ücreti iki kez alınmış."
acik = "Uygulama her açılışta çöküyor."

for sorgu in (belirsiz, acik):
    cevaplar = Counter()
    for sira in permutations(secilenler):
        cevaplar[sahte_model(list(sira), sorgu)] += 1
    print(sorgu, "→", dict(cevaplar))
```

```text
Kargo ücreti iki kez alınmış. → {'Diğer': 2, 'Fatura': 2, 'Kargo': 2}
Uygulama her açılışta çöküyor. → {'Teknik': 6}
```

Seçilen üç örnek Kargo (`o1`), Fatura (`o3`) ve Diğer (`o8`) etiketli. Belirsiz sorguda hem "kargo" hem "ücret" ipucu var ve ikisi berabere kalıyor; sahte model her seferinde son örneğin etiketini seçtiği için altı sıranın her biri, son örneğe göre üç farklı cevaptan birini verdi. Cevap sorgudan değil, sıradan belirlendi. Açık sorguda ise ipuçları tek bir etiketi gösteriyor ve altı sıranın hepsi aynı cevabı verdi.

<PeFewShotOrderBiasDiagram />

Bu deney, gerçek bir modelle de yapılabilecek pratik bir testtir. Değerlendirme kümenizdeki her sorguyu birkaç farklı sırayla gönderin:

- **Cevap sıradan bağımsızsa**, o sorgu için prompt'unuz kararlıdır.
- **Cevap sıraya göre değişiyorsa**, o sorgu model için belirsizdir. Bu sorgular iki işe yarar: talimatınızda hangi ayrımın eksik olduğunu gösterir ve havuza eklenecek yeni sınır durum örneklerini işaret eder.

Canlı kullanımda her sorguyu birkaç sırayla göndermek maliyeti katlar. Yine de yüksek riskli kararlarda, farklı sıralarla alınan cevaplar arasındaki anlaşmazlığı bir belirsizlik işareti olarak kullanıp o talepleri bir insana yönlendirebilirsiniz. Birden çok cevap üretip çoğunluğu alma fikri [Öz tutarlılık](./self-consistency) konusunda ayrıntılı anlatılır.

::: warning En benzer örneği sona koymak yanlılığı da büyütür
En benzer örneği sona koyduğunuzda, yakınlık yanlılığı o örneğin etiketine doğru çalışır. Benzer örnek doğru etiketliyse bu işinize gelir. Ama yüzeyde benzeyip farklı etiket taşıyan bir örnek ("Kargo ücreti" ile başlayan bir Fatura talebi, oysa sorgu aslında bir Kargo talebi) sona düşerse, model yanlış etikete daha güçlü itilir. Sırayı bir kez seçip bırakmayın; değerlendirme kümesinde hem olağan hem ters sırayı ölçün.
:::

::: tip Akılda tutun
Sırayı da bir değişken olarak ölçün. Cevabı sıraya göre değişen sorgular, prompt'unuzun belirsiz kaldığı yerleri gösterir; bu sorguları yeni örnekler ve keskinleştirilmiş kurallar için kullanın.
:::

## Biçim tutarlılığı

Az örnekli prompt'ta model biçimi örneklerden alır, bu yüzden bütün örnekler ve sorgu birebir aynı kalıpla yazılmalıdır: aynı alan adları, aynı ayraçlar, aynı etiket yazımı, örnekler arasında aynı sayıda boş satır. Biçim tutarsızlığının az örnekli prompt'lardaki etkisi [Az örnekle öğrenme](../10-large-language-models/few-shot-learning) konusunda, tutarsız alan adlarını kodla bulmak ise [Prompt biçimlendirme](./prompt-formatting) konusunda gösterildi.

Pratikte en güvenli yol, örnekleri asla elle biçimlendirmemektir. Havuzda yalnızca ham metni ve etiketi tutun; prompt'u her zaman tek bir fonksiyon üretsin. Böylece bir örneğin biçimi bozuksa, hepsi aynı şekilde bozuk olur ve bunu ilk bakışta fark edersiniz.

Örneklerin cevap kısmına bir açıklama eklemek de bir biçim kararıdır. Örneklerde "Kategori: Fatura (çünkü ücretle ilgili)" yazıyorsa, model de cevaplarına gerekçe ekler. Bu bazen istenen bir şeydir: gerekçe, modelin sınırdaki durumlarda daha dikkatli karar vermesine yardım edebilir. Ama cevabı kodla okuyorsanız gerekçeyi ayrı bir alana koyun. Gerekçeli örneklerin akıl yürütme görevlerindeki kullanımı [Düşünce zinciri ile prompt](./chain-of-thought-prompting) konusunda anlatılır.

## Örnekleri nereye koymalı?

Tek örnekli prompt'ta gördüğünüz iki yol burada da geçerlidir: örnekler ya talimatla aynı metnin içinde etiketli bir blok olarak ya da sahte sohbet turları olarak verilir. İki yolun karşılaştırması [Tek örnekli prompt](./one-shot-prompting) konusundadır. Birden çok örnek olduğunda etiketli blok şöyle görünür:

```xml
<ornekler>
<ornek>
Talep: Kargo üç gün gecikti, kutu da ezik geldi.
Kategori: Kargo
</ornek>
<ornek>
Talep: Kartımdan iki kez ücret çekildi.
Kategori: Fatura
</ornek>
<ornek>
Talep: Mağazanın çalışma saatleri nedir?
Kategori: Diğer
</ornek>
</ornekler>

Talep: Kargo ücreti iki kez alınmış.
Kategori:
```

Anthropic'in rehberi (2026) tek örnekleri `<example>`, birden çok örneği de bunları saran `<examples>` etiketleri içinde vermeyi önerir. OpenAI'nin prompt rehberi (2026) az örnekli örnekleri genellikle geliştirici mesajının (**developer message**) içine koyar. Etiket adları bu örnekte Türkçe; model için önemli olan adların tutarlı olmasıdır.

Birden çok sahte sohbet turu kullanmak da mümkündür: her örnek için bir kullanıcı ve bir asistan mesajı. Bu yol biçime bağlılığı artırabilir, ama örnek sayısı arttıkça konuşma geçmişi uzar ve çok turlu bir sohbette gerçek geçmiş ile sahte turları ayırmak zorlaşır. Kısa, tek seferlik sınıflandırma işlerinde iki yolu da kendi değerlendirme kümenizde deneyin; uzun konuşan asistanlarda etiketli bloğu sistem prompt'unda tutun.

::: tip Akılda tutun
Örnekleri bir etiketle sarın ya da sohbet turu olarak verin, ama aynı uygulamada tek bir yolu tutarlı biçimde kullanın. Uzun sohbetlerde etiketli blok, örnekler ile gerçek geçmişi birbirinden ayrı tutar.
:::

## Güvenlik

::: danger Dinamik olarak seçilen örnekler bir saldırı kanalıdır
Havuzunuzu kullanıcıların yazdığı gerçek taleplerden büyütüyorsanız, havuzdaki her örnek bir gün başka bir kullanıcının prompt'una girebilir. Bir saldırgan, içine talimat gizlenmiş bir talep yazıp bunun havuza alınmasını sağlarsa, benzer sorgularda o talimat başka kullanıcıların prompt'larında da görünür. Benzerliğe göre seçim bu riski artırır, çünkü saldırgan hangi sorgularda seçileceğini, metnine o sorgulara benzeyen sözcükler koyarak etkileyebilir. Havuza giren her örneği bir insanın ya da kural tabanlı bir denetimin onaylamasını sağlayın. Havuz zehirlenmesi [Az örnekle öğrenme](../10-large-language-models/few-shot-learning) konusunun güvenlik bölümünde, saldırının genel biçimi [İstem enjeksiyonu](./prompt-injection) konusunda anlatılır.
:::

::: danger Benzer örnekler başka müşterilerin verisini taşıyabilir
Dinamik seçimde, bir müşterinin sorgusuna en çok benzeyen örnek, büyük olasılıkla başka bir müşterinin benzer talebidir. Bu talepte bir ad, bir sipariş numarası ya da bir adres varsa, o bilgi ilk müşterinin prompt'una girer ve model onu cevabında tekrarlayabilir. Havuza almadan önce örneklerdeki kişisel verileri silin ya da uydurma değerlerle değiştirin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Az örnekli prompt | Few-shot prompting | Talimatın yanına birkaç çözülmüş örnek koyarak görev yaptırmak. |
| Örnek havuzu | Example pool | Prompt'a konacak örneklerin seçildiği, etiketli ve kimlikli örnek kümesi. |
| Çok örnekli prompt | Many-shot prompting | Yüzlerce ya da binlerce örnek içeren prompt. |
| Dinamik örnek seçimi | Dynamic example selection | Her sorgu için havuzdan o sorguya uygun örnekleri seçmek. |
| Jaccard benzerliği | Jaccard similarity | İki kümenin kesişiminin birleşimine oranı. |
| Kök bulma | Stemming | Sözcükleri eklerinden arındırıp köke indirmek. |
| Boş sözcükler | Stop words | "Ve", "bir" gibi her metinde geçen ve karşılaştırmada atlanan sözcükler. |
| Yakınlık yanlılığı | Recency bias | Modelin sona yakın görülen örneklerin etiketine yönelmesi. |
| Çoğunluk etiketi yanlılığı | Majority label bias | Modelin prompt'ta sık geçen etikete yönelmesi. |

## Özet

::: tip Özet
- Örnek havuzu prompt'un kalitesinin üst sınırıdır. Her etiketten, gerçek kullanıma benzeyen, sınır durumları ve benzer görünen farklı etiketli çiftleri içeren örnekler toplayın; her örneğe bir kimlik verin.
- Havuzu kodla denetleyin: geçersiz etiketler, kopyalar, test kümesiyle çakışmalar ve hiç örneği olmayan etiketler.
- 3 ile 5 örnekle başlayın ve örnek sayısına göre doğruluk eğrisini ölçün. Çok örnekli prompt (Agarwal ve arkadaşları, 2024) kazanç getirebilir ama maliyeti örnek sayısıyla doğrusal artar.
- Dinamik seçimde benzerlik ile etiket çeşitliliğini dengeleyin; Türkçede sözcük köklerini karşılaştırın ve seçilen örneklerin kimliklerini kaydedin.
- Sıra etkisi veriye bağlıdır (Liu ve arkadaşları, 2021). Değerlendirme sorgularını birkaç sırayla deneyin; cevabı sıraya göre değişen sorgular prompt'un belirsiz kaldığı yerlerdir.
- Örnekleri tek bir fonksiyonla, sorguyla birebir aynı biçimde üretin.
- Örnekleri etiketli bir blokta ya da sohbet turları olarak verin; uzun sohbetlerde etiketli blok daha güvenlidir.
- Kullanıcı verisinden büyüyen havuzlar zehirlenebilir ve kişisel veri taşıyabilir; örnekleri onaydan ve anonimleştirmeden geçirin.
:::

## Kaynaklar

- [Zhao ve arkadaşları (2021): Calibrate Before Use: Improving Few-Shot Performance of Language Models (arXiv)](https://arxiv.org/abs/2102.09690)
- [Liu ve arkadaşları (2021): What Makes Good In-Context Examples for GPT-3? (ar5iv)](https://ar5iv.labs.arxiv.org/html/2101.06804)
- [Agarwal ve arkadaşları (2024): Many-Shot In-Context Learning (arXiv)](https://arxiv.org/abs/2404.11018)
- [Anthropic: Prompting best practices, "Use examples effectively"](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [OpenAI: Prompt engineering rehberi](https://developers.openai.com/api/docs/guides/prompt-engineering)
