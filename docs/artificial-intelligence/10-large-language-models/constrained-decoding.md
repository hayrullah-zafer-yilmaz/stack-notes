---
title: Kısıtlı kod çözme (Constrained Decoding)
description: Kısıtlı kod çözmenin fikri, logit maskeleme ile geçersiz token'ların olasılığını sıfırlamak, küçük bir sözlük ve durum makinesiyle Python'da adım adım örnek, token'ların karakterlere denk gelmemesi sorunu ve önceden hesaplanan indeks, maliyet, dağılımı bozma etkisi, çıkmazlar ve kısıtlı kod çözmenin hangi sistemlerde kullanılabildiği.
---

# Kısıtlı kod çözme (Constrained Decoding)

Bir LLM her adımda sözlüğündeki bütün token'lara bir puan verir ve bunlardan birini seçer. Kısıtlı kod çözme (**constrained decoding**), bu seçimden hemen önce araya girip kurallara uymayan token'ları listeden silmektir. Silinen token seçilemez, bu yüzden model kurala aykırı bir çıktıyı üretemez hale gelir. Bu sayfada bu "silme" işleminin nasıl yapıldığını, küçük bir sözlük ve bir durum makinesiyle Python'da adım adım göreceksiniz.

::: info Bu konuda
- Hatırlatma: logit, softmax ve token seçimi
- Fikir: geçersiz token'ları maskelemek
- Kuralları bir durum makinesiyle ifade etmek
- Python ile adım adım kısıtlı kod çözme
- Token'lar karakterlere denk gelmez: önceden hesaplanan indeks
- Maliyet: her adımda binlerce token'ı kontrol etmek
- Kısıtlamanın bedeli: dağılımın bozulması ve çıkmazlar
- Kısıtlı kod çözmeyi nerede kullanabilirsiniz?
:::

## Hatırlatma: model bir sonraki token'ı nasıl seçer?

Bir LLM metni parça parça üretir. Bu parçalara token (Türkçede "belirteç" de denir) denir. Modelin tanıdığı bütün token'ların listesine sözlük (**vocabulary**) adı verilir. Günümüz modellerinin sözlükleri on binlerce token içerir; ayrıntılar [Sözlük boyutu](./vocabulary-size) konusunda.

Her adımda olanlar kısaca şöyledir:

1. Model, o ana kadarki metne bakarak sözlükteki **her** token için bir puan hesaplar. Bu ham puanlara logit denir ([Logit değerleri](./logits)). Logit ne kadar büyükse, model o token'ı o kadar uygun bulur.
2. Logitler softmax adlı bir fonksiyonla olasılıklara çevrilir ([Softmax olasılıkları](./softmax)). Softmax her logitin üstelini, yani e üzeri logiti alır ve hepsinin toplamına böler. Sonuçta her token 0 ile 1 arasında bir olasılık alır ve olasılıkların toplamı 1 olur.
3. Bu olasılıklardan bir token seçilir. En olasıyı seçmeye [açgözlü kod çözme](./greedy-decoding), olasılıklara göre rastgele seçmeye [örnekleme](./sampling) denir.
4. Seçilen token metnin sonuna eklenir ve 1. adıma dönülür.

Kısıtlı kod çözme, 1. adım ile 2. adımın arasına girer. Modelin kendisine, yani ağırlıklarına dokunmaz. Yalnızca modelin ürettiği puan listesini, seçim yapılmadan önce düzenler.

## Fikir: geçersiz token'ları maskelemek

Diyelim ki çıktının `{"durum": "acik"}` ya da `{"durum": "kapali"}` biçiminde olmasını istiyoruz. Çıktının başında `{"durum": ` yazılmış olsun. Bu noktada yalnızca iki token kurala uyar: `"acik"` ve `"kapali"`. Model ise belki `"mavi"` demek istiyor, belki `Tabii` diye bir sohbete başlamak.

Çözüm basittir: kurala uymayan her token'ın logitini **eksi sonsuz** (−∞) yaparız. Softmax her logitin üstelini alır ve e üzeri eksi sonsuz sıfırdır. Böylece bu token'ların olasılığı tam olarak 0 olur, kalan token'ların olasılıkları ise toplamları yeniden 1 olacak şekilde büyür. Bu işleme maskeleme (**masking**), "hangi token izinli, hangisi değil" listesine de maske (**mask**) denir.

<LlmConstrainedMaskDiagram />

Şekildeki örnekte model maskesiz halde en çok `"mavi"` demek istiyor (0,46). Maske uygulandıktan sonra `"mavi"` ve kurala uymayan diğer dokuz token'ın olasılığı 0'dır. Kalan iki token arasındaki oran korunur: model `"kapali"`yı `"acik"`a göre her zaman tercih ediyordu ve hala ediyor. Yalnızca ikisinin toplamı artık 1'dir.

Maskeleme, seçim yönteminden bağımsızdır. Açgözlü kod çözme maskeli listeden en olasıyı seçer. Örnekleme maskeli listeden rastgele seçer. [Sıcaklık](./temperature) logitleri bir sayıya böler ve eksi sonsuzun herhangi bir pozitif sayıya bölümü yine eksi sonsuzdur. [Top-k](./top-k-sampling) ve [top-p](./top-p-sampling) gibi yöntemler de olasılığı 0 olan token'ları zaten seçmez. Bu yüzden kısıtlı kod çözme bütün bu ayarlarla birlikte çalışır.

Bu fikir size Bölüm 3'teki [kısıt sağlama problemlerini](../03-fundamentals/constraint-satisfaction) hatırlatabilir. Orada da bir değişkenin alabileceği değerlerden, kısıtları ihlal edenler baştan elenir ve arama yalnızca kalanlar arasında yapılır. Kısıtlı kod çözmede "değişken" sıradaki token, "değer kümesi" sözlük, "kısıt" da çıktının biçimidir.

::: tip Akılda tutun
Kısıtlı kod çözme modeli değiştirmez, modelin seçeneklerini değiştirir. Kurala aykırı token'ın logiti −∞ yapılır, olasılığı 0 olur ve seçilemez.
:::

## Kuralları bir durum makinesiyle yazmak

Maske her adımda farklıdır. İlk adımda yalnızca `{` izinlidir, ondan sonra yalnızca `"durum"`, sonra yalnızca `:` ve böyle devam eder. Hangi adımda hangi token'ların izinli olduğunu takip etmenin en basit yolu bir **durum makinesidir** (**state machine**). Resmi adıyla sonlu durumlu otomat (**finite-state automaton**, kısaca FSM).

Durum makinesi, sınırlı sayıda durumdan ve durumlar arasındaki geçişlerden oluşur. Makine her an tek bir durumdadır. Her geçiş bir token'la etiketlidir: "bu durumdayken şu token gelirse şu duruma geç". Bulunulan durumdan çıkan okların etiketleri, o adımda izinli token'ların listesidir. Maske de bu listeden oluşturulur.

<LlmConstrainedStateMachineDiagram />

## Python ile adım adım

Şimdi bu makineyi Python'da yazalım ve uydurma bir modelle birlikte çalıştıralım. Gerçek bir model yerine, her adım için elle yazılmış logitler kullanıyoruz. Sayılar tamamen uydurmadır. Bu sahte model, gerçek sohbet modelleri gibi önce "Tabii, işte..." diye bir sohbete başlamaya meyillidir. Sözlükte 12 token var; adımın logit listesinde adı geçmeyen her token'ın logiti -1,0 kabul ediliyor:

```python
import math

sozluk = ["{", "}", ":", ",", '"durum"', '"renk"', '"acik"', '"kapali"', '"mavi"', "Tabii", " işte", "<son>"]

sahte_logitler = [
    {"Tabii": 3.1, "{": 2.2, '"durum"': 0.3},
    {" işte": 2.5, '"durum"': 2.0, '"renk"': 1.4},
    {":": 2.8, ",": 0.9},
    {'"mavi"': 2.4, '"kapali"': 1.9, '"acik"': 1.1},
    {",": 2.6, "}": 2.0},
    {"<son>": 3.0, ",": 1.0},
]

gecisler = {
    0: {"{": 1},
    1: {'"durum"': 2},
    2: {":": 3},
    3: {'"acik"': 4, '"kapali"': 4},
    4: {"}": 5},
    5: {"<son>": "bitti"},
}

def softmax(logitler):
    en_buyuk = max(logitler.values())
    usler = {t: math.exp(l - en_buyuk) for t, l in logitler.items() if l != -math.inf}
    toplam = sum(usler.values())
    return {t: u / toplam for t, u in usler.items()}

durum = 0
cikti = []
for adim, kismi in enumerate(sahte_logitler):
    logitler = {t: kismi.get(t, -1.0) for t in sozluk}
    serbest = max(logitler, key=logitler.get)
    izinli = gecisler[durum]
    maskeli = {t: (l if t in izinli else -math.inf) for t, l in logitler.items()}
    olasiliklar = softmax(maskeli)
    secilen = max(olasiliklar, key=olasiliklar.get)
    print(f"{adim}. adım | maskesiz: {serbest:8} | izinli: {len(izinli)} | seçilen: {secilen:8} ({olasiliklar[secilen]:.2f})")
    cikti.append(secilen)
    durum = izinli[secilen]
    if durum == "bitti":
        break

print("".join(t for t in cikti if t != "<son>"))
```

```text
0. adım | maskesiz: Tabii    | izinli: 1 | seçilen: {        (1.00)
1. adım | maskesiz:  işte    | izinli: 1 | seçilen: "durum"  (1.00)
2. adım | maskesiz: :        | izinli: 1 | seçilen: :        (1.00)
3. adım | maskesiz: "mavi"   | izinli: 2 | seçilen: "kapali" (0.69)
4. adım | maskesiz: ,        | izinli: 1 | seçilen: }        (1.00)
5. adım | maskesiz: <son>    | izinli: 1 | seçilen: <son>    (1.00)
{"durum":"kapali"}
```

Kodun parçaları şunlar:

- `gecisler` sözlüğü durum makinesinin kendisidir. Her durum, izinli token'ları bir sonraki duruma bağlayan küçük bir sözlüktür. `"bitti"` makinenin son durumudur. `<son>` ise modelin "metin bitti" demek için ürettiği özel token'ı temsil eder.
- `softmax` fonksiyonu logitleri olasılıklara çevirir. Üstel almadan önce en büyük logiti çıkarmak, çok büyük sayıların taşmasını önleyen yaygın bir hiledir; sonucu değiştirmez. Eksi sonsuz logitleri doğrudan atlıyoruz, çünkü üstelleri zaten 0'dır.
- Döngü her adımda önce maskesiz en olası token'ı (`serbest`) not eder, sonra bulunulan durumun izin listesine göre maskeyi uygular, maskeli listeden en olası token'ı seçer ve makineyi bir sonraki duruma geçirir. Yani bu örnek açgözlü kod çözme kullanıyor.

Çıktıyı okuyalım. Maske olmasaydı model `Tabii işte` diye başlayacak, 3. adımda `"mavi"` ve 4. adımda `,` yazacaktı. Bu, programınızın okuyamayacağı bir metin olurdu. Maskeyle birlikte 0, 1, 2, 4 ve 5. adımlarda tek bir token izinliydi; model ne isterse istesin o token seçildi ve olasılığı 1,00 oldu. Asıl ilginç olan 3. adım: iki seçenek vardı ve model kendi tercihine göre seçti. `"kapali"`nın logiti 1,9, `"acik"`ın 1,1'di. Maskeden sonra olasılıkları 0,69 ve 0,31 oldu. Şema "hangi seçenekler mümkün" sorusunu cevapladı, "hangisi doğru" sorusunu ise yine model cevapladı.

Bu örnekte bir basitleştirme var: sahte logitler yalnızca adım numarasına bağlı. Gerçek bir modelde her adımın logitleri, o ana kadar üretilmiş metne bağlıdır. Maske `{` token'ını zorla seçtirdiğinde, model bir sonraki adımı artık `{` ile başlamış bir metne bakarak hesaplar ve büyük olasılıkla JSON'a uygun devam etmeye kendisi de yönelir.

::: tip Akılda tutun
Kurallar yalnızca bir seçenek bırakıyorsa model hiçbir şeye karar vermez. Birden fazla seçenek bırakıyorsa model bunlar arasında kendi olasılıklarıyla seçer. Biçimi kurallar, içeriği model belirler.
:::

## Token'lar karakterlere denk gelmez

Yukarıdaki örnekte işimizi kolaylaştırdık: `"durum"` ve `"kapali"` birer token'dı ve durum makinesinin geçişleri doğrudan token'larla etiketliydi. Gerçek sözlüklerde böyle değildir. Bir token birkaç karakterden oluşur ve bu karakterler kuralın sınırlarına denk gelmez. `{"` tek bir token olabilir, `durum` iki token'a bölünebilir, `":` başka bir token olabilir. Aynı metin farklı token dizileriyle yazılabilir. Token'ların nasıl oluştuğu [Tokenizasyon hattı](./tokenization-pipeline) konusunda anlatılıyor.

Bu yüzden gerçek sistemler kuralları **karakter** düzeyinde tanımlar ve her token için şu soruyu sorar: "Bulunduğum durumdan başlayıp bu token'ın karakterlerini sırayla makineye verirsem, kurala uygun bir yerde kalır mıyım?" Kalıyorsa token izinlidir.

Bir örnekle görelim. Çıktının `SS:DD` biçiminde bir saat olmasını istiyoruz: iki rakam, iki nokta, iki rakam. Bu kalıp beş karakterlik bir durum makinesidir; durum, şimdiye kadar kaç karakter yazıldığıdır. Sözlükte ise tek karakterlik token'ların yanında `12:`, `:3`, `9:45` gibi birden fazla karaktere yayılan token'lar da var:

```python
kalip = ["rakam", "rakam", ":", "rakam", "rakam"]

def karakter_uyar_mi(karakter, sinif):
    if sinif == "rakam":
        return karakter.isdigit()
    return karakter == sinif

def token_izinli_mi(token, durum):
    if durum + len(token) > len(kalip):
        return False
    return all(karakter_uyar_mi(k, kalip[durum + i]) for i, k in enumerate(token))

sozluk = ["1", "12", "12:", ":3", "30", "3", ":", "a", "1234", "45", "saat", "9:45"]

indeks = {durum: [t for t in sozluk if token_izinli_mi(t, durum)] for durum in range(len(kalip))}
for durum, tokenlar in indeks.items():
    print(durum, tokenlar)
```

```text
0 ['1', '12', '12:', '30', '3', '45']
1 ['1', '3', '9:45']
2 [':3', ':']
3 ['1', '12', '30', '3', '45']
4 ['1', '3']
```

`token_izinli_mi`, token'ın her karakterini kalıbın sıradaki konumuyla karşılaştırır ve token kalıbın sonunu aşıyorsa onu reddeder. Sonuçta her durum için izinli token'ların listesi çıkar:

- **0. durumda** (hiçbir şey yazılmamışken) `12:` izinlidir: üç karakterini birden yazar ve makineyi 3. duruma taşır. `1234` ise hiçbir durumda izinli değildir, çünkü kalıpta yan yana dört rakam yoktur.
- **1. durumda** (bir rakam yazılmışken) `9:45` izinlidir. Bu token kalıbın iki nokta işaretini de içine alarak tek seferde dört karakter yazar ve saati tamamlar.
- **2. durumda** yalnızca `:` ile başlayan token'lar izinlidir.
- `a` ve `saat` hiçbir durumda izinli değildir.

Bu tabloya **indeks** denir ve önemli bir özelliği vardır: modele, istemlere ya da üretilen metne bağlı değildir, yalnızca kurala ve sözlüğe bağlıdır. Bu yüzden üretim başlamadan **bir kez** hesaplanabilir. Üretim sırasında her adımda yapılan iş, makinenin bulunduğu durumu bilip indeksten o durumun listesine bakmaktan ibaret kalır. Willard ve Louf'un 2023'te yayımladığı "Efficient Guided Generation for Large Language Models" makalesi bu fikri düzenli ifadeler ve dilbilgileri için genel olarak kurar ve açık kaynak Outlines kütüphanesinin temelini oluşturur.

Bu örnekteki kalıp gerçek hayat için fazla gevşektir: `99:99`'u da kabul eder. Gerçek bir saat kalıbı, ilk rakamın 0, 1 ya da 2 olmasını, 2 ise ikincinin 0 ile 3 arasında olmasını ister. Kalıp ne kadar ayrıntılıysa durum makinesi o kadar büyür, ama fikir aynı kalır. Böyle kalıpları yazmanın pratik yolu düzenli ifadelerdir (**regular expression**, kısaca regex). İç içe yapılar için ise dilbilgileri gerekir. Bu ikisi [Dilbilgisi tabanlı kod çözme](./grammar-based-decoding) konusunda anlatılıyor.

::: warning Aynı metin, farklı token'lar
Bir metin birden fazla token dizisiyle yazılabildiği için, maske "bu metni yazmanın" bütün yollarını hesaba katmalıdır. Örneğin `12:30` saati `12:` ve `30` ile de, `1`, `2`, `:3` ve `0` ile de yazılabilir. Token düzeyinde yazılmış basit bir kural listesi bu yollardan bazılarını yanlışlıkla yasaklayabilir. Bu da modeli, kendi doğal token'larını değil, eğitimde pek görmediği garip bölünmeleri kullanmaya zorlar. Karakter düzeyinde tanımlanan kurallar ve sözlüğün tamamı üzerinden hesaplanan indeks bu sorunu çözer.
:::

## Maliyet: her adımda binlerce token

Kısıtlı kod çözmenin bir bedeli vardır. Her adımda sözlükteki her token için "izinli mi?" sorusunun cevabı gerekir. Sözlük on binlerce token içerdiğinde ve çıktı yüzlerce token sürdüğünde, bu kontrol dikkatsizce yapılırsa modelin kendisinden daha yavaş hale gelebilir.

Pratikte bu maliyet birkaç yolla düşürülür:

- **Önceden hesaplama.** Yukarıdaki gibi bir indeks, kural değişmedikçe yeniden kullanılır. API sağlayıcıları da aynı yolu izler. OpenAI, 2024'teki duyurusunda yeni bir şemanın ilk isteğinde ek gecikme olduğunu, sonraki isteklerin hızlı olduğunu söyler. Anthropic belgelerine göre şemadan derlenen dilbilgisi son kullanımdan itibaren 24 saat önbellekte tutulur.
- **Token'ları ikiye ayırmak.** 2024'te yayımlanan XGrammar makalesi, sözlüğü önceden kontrol edilebilen token'lar ve ancak üretim anındaki bağlama bakarak kontrol edilebilen token'lar olarak ikiye ayırır. Önceden kontrol edilebilenler için iş baştan yapılır. Yazarlar mevcut çözümlere göre 100 kata varan hızlanma bildirir.
- **Paralel çalışmak.** Maske, model bir sonraki logitleri hesaplarken işlemcide paralel olarak hazırlanabilir. Böylece kullanıcı ek bir bekleme hissetmez.

::: tip Akılda tutun
İyi yapılmış kısıtlı kod çözme, maliyetinin büyük kısmını üretim başlamadan öder. İlk istekteki gecikme normaldir; her istekte yavaşlık varsa kural ya da şema gereğinden karmaşıktır.
:::

## Kısıtlamanın bedeli: dağılımı bozmak

Maskeleme modelin olasılık dağılımını değiştirir. Çoğu durumda bu tam istediğimiz şeydir: modelin "Tabii" deme isteğini bastırıyoruz. Ama bunun iki yan etkisi vardır.

Birincisi, model **istemediği yollara** zorlanabilir. Yukarıdaki 3. adımda model en çok `"mavi"` demek istiyordu. Belki de soru gerçekten bir rengi soruyordu ve şema yanlış kurulmuştu. Maske modeli `"kapali"` demeye zorladı ve ortaya biçimce kusursuz ama anlamca saçma bir cevap çıktı. Maske, modelin en olası bulduğu bütün seçenekleri silerse, kalan seçenekler modelin çok düşük olasılık verdiği token'lardır. O noktadan sonra üretilen metin, modelin "inanmadığı" bir metindir.

İkincisi, kurallar modelin önüne bir **çıkmaz** koyabilir. Örneğin kural "bir metin alanı, kapanış tırnağı gelene kadar her karakteri içerebilir" diyorsa ve model kapanış tırnağına çok düşük olasılık veriyorsa, model alanı hiç kapatmadan yazmaya devam edebilir. Üretim, token sınırı dolana kadar sürer ve sonunda yarım bir çıktı elde edersiniz. Benzer şekilde, sınırsız boşluk karakterine izin veren bir kural modelin sonsuza kadar boşluk üretmesine yol açabilir. OpenAI belgeleri, JSON modunda modele JSON üretmesi açıkça söylenmezse bunun yaşanabileceği konusunda uyarır.

::: warning Kısıtlama içeriği düzeltmez
Kısıtlı kod çözme biçimi garanti eder, içeriği garanti etmez. Model bir alanı doldurmak zorunda kaldığında ve doğru bilgiye sahip olmadığında, kurallara uyan bir değer uydurur. Bilginin bulunmayabileceği alanlarda kurallarınıza `null` ya da "bilinmiyor" gibi açık bir çıkış yolu ekleyin.
:::

::: warning İstemi de yazın
Maske, modelin ne üretebileceğini sınırlar ama modele neyin istendiğini söylemez. Şemayı ya da biçimi istemde de anlatın ve mümkünse bir örnek verin. Model biçimi baştan "isterse", maske nadiren devreye girer ve dağılım çok az bozulur. Örneğin llama.cpp belgeleri, JSON şemasının yalnızca çıktıyı kısıtlamak için kullanıldığını ve isteme eklenmediğini, modelin yapıyı anlaması için onu isteminizde açıkça tarif etmeniz gerektiğini söyler.
:::

## Kısıtlı kod çözmeyi nerede kullanabilirsiniz?

Kısıtlı kod çözme için her adımda modelin logitlerine erişmek ve onları değiştirebilmek gerekir. Bu yüzden kullanabileceğiniz yerler ikiye ayrılır:

- **API üzerinden kullanılan modeller.** Ağırlıkları paylaşılmayan [kapalı ağırlıklı modellerde](./closed-weight-models) logitlere erişemezsiniz. Kısıtlı kod çözmeyi ancak sağlayıcı bir özellik olarak sunuyorsa kullanabilirsiniz. Kasım 2026 itibarıyla OpenAI, Google Gemini ve Anthropic Claude API'leri, şema verildiğinde kısıtlı kod çözme uygulayan yapılandırılmış çıktı özellikleri sunuyor. Ayrıntılar [Yapılandırılmış çıktı](./structured-output) konusunda.
- **Kendi çalıştırdığınız modeller.** [Açık ağırlıklı bir modeli](./open-weight-models) kendi makinenizde çalıştırıyorsanız logitler elinizdedir. llama.cpp gibi çalıştırıcılar ve Outlines gibi kütüphaneler kısıtlı kod çözmeyi hazır sunar. Kuralları düzenli ifade, JSON şeması ya da bir dilbilgisi olarak verirsiniz.

Kısıtlı kod çözmenin en bilinen kullanımı JSON'dur, ama tek kullanımı değildir. Bir sınıflandırma görevinde çıktıyı birkaç etiketten biriyle sınırlamak, bir tarih ya da telefon numarası biçimini zorlamak, belirli bir programlama dilinin sözdizimine uyan kod üretmek de aynı mekanizmayla yapılır.

::: tip Akılda tutun
Logitlere erişiminiz varsa kısıtlı kod çözmeyi kendiniz uygulayabilirsiniz. Yoksa ancak sağlayıcının sunduğu kadarını kullanabilirsiniz.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kısıtlı kod çözme | constrained decoding | Üretim sırasında kurallara aykırı token'ların seçilmesini engelleme. |
| Kılavuzlu üretim | guided generation | Kısıtlı kod çözmenin bazı kaynaklarda kullanılan diğer adı. |
| Logit | logit | Modelin her token için hesapladığı, olasılığa çevrilmemiş ham puan. |
| Maske | mask | Bir adımda hangi token'ların izinli olduğunu gösteren liste; izinsizlerin logiti −∞ yapılır. |
| Maskeleme | masking | İzinsiz token'ların logitlerini −∞ yaparak olasılıklarını 0'a indirme. |
| Durum makinesi | state machine, finite-state automaton (FSM) | Sınırlı sayıda durum ve token ya da karakterle etiketli geçişlerden oluşan model. |
| İndeks | index | Her durum için izinli token'ların önceden hesaplanmış listesi. |
| Düzenli ifade | regular expression (regex) | Metin kalıplarını tarif etmek için kullanılan kısa gösterim. |
| Çıkmaz | dead end | Kuralların modeli bitiremeyeceği ya da yalnızca anlamsız devam edebileceği bir yola sokması. |

## Özet

::: tip Özet
- Model her adımda sözlükteki her token için bir logit hesaplar; kısıtlı kod çözme, seçimden önce kurala aykırı token'ların logitini −∞ yapar.
- e üzeri eksi sonsuz 0 olduğu için maskelenen token'ın olasılığı 0'dır. Kalan token'lar arasındaki oran korunur.
- Hangi adımda hangi token'ların izinli olduğunu bir durum makinesi belirler. Tek seçenek kalırsa kural, birden fazla kalırsa model karar verir.
- Token'lar karakterlere denk gelmediği için kurallar karakter düzeyinde tanımlanır. Her durum için izinli token'lar önceden bir indekste hesaplanır (Willard ve Louf 2023, Outlines).
- Maliyetin büyük kısmı ön hesaplamadadır; API'lerde yeni bir şemanın ilk isteği bu yüzden daha yavaştır.
- Maskeleme dağılımı bozar: modeli istemediği seçeneklere ya da bitmeyen çıkmazlara itebilir. Biçimi istemde de anlatın ve kurallarda "bilinmiyor" gibi çıkış yolları bırakın.
:::

## Kaynaklar

- [Willard ve Louf (2023): Efficient Guided Generation for Large Language Models, arXiv:2307.09702](https://arxiv.org/abs/2307.09702)
- [OpenAI: Introducing Structured Outputs in the API (6 Ağustos 2024)](https://openai.com/index/introducing-structured-outputs-in-the-api/)
- [Dong ve diğerleri (2024): XGrammar: Flexible and Efficient Structured Generation Engine for Large Language Models, arXiv:2411.15100](https://arxiv.org/abs/2411.15100)
- [Claude belgeleri: Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [llama.cpp: GBNF Guide](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md)
