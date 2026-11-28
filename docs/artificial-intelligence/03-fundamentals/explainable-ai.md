---
title: Açıklanabilir yapay zeka (Explainable AI)
description: Bir modelin kararını neden verdiğini anlamak; yorumlanabilirlik ve açıklanabilirlik, yapısı gereği ve sonradan açıklama, yerel ve genel açıklama, Python ile küçük bir kredi modelinin kararını açıklama, özellik katkıları, SHAP ve Shapley değerleri, LIME ve yerel vekil model, karşı olgusal açıklama, özellik önemi ve açıklamaların sınırları.
---

# Açıklanabilir yapay zeka (Explainable AI)

Bir banka kredi başvurunuzu reddettiğinde "model öyle dedi" cevabı size yetmez. Neden reddedildiğinizi ve neyi değiştirirseniz sonucun değişeceğini bilmek istersiniz. Açıklanabilir yapay zeka, bir modelin kararını insanların anlayabileceği biçimde açıklamaya çalışan yöntemlerin bütünüdür. Bu sayfada önce temel kavramları, sonra küçük bir kredi modeli üzerinde Python ile en yaygın açıklama yöntemlerini göreceksiniz.

::: info Bu konuda
- Açıklama neden gerekir: güven, hata ayıklama, haklar
- Yorumlanabilirlik ve açıklanabilirlik farkı
- Yapısı gereği ve sonradan açıklama; yerel ve genel açıklama
- Küçük bir kredi modelinin kararını adım adım açıklamak
- SHAP ve Shapley değerleri (2017)
- LIME ve yerel vekil model (2016)
- Karşı olgusal açıklama: "neyi değiştirirsem sonuç değişir?"
- Genel özellik önemi ve ağırlıkların yanıltıcılığı
- Açıklamaların sınırları
:::

## Açıklama neden gerekir?

İçinin nasıl çalıştığını görmeden yalnızca girdisini ve çıktısını gözleyebildiğiniz bir sisteme **kara kutu** (**black box**) denir. Milyonlarca parametreli derin öğrenme modelleri, onları geliştirenler için bile büyük ölçüde kara kutudur: her parametrenin değeri bilinir, ama bir kararın "neden" öyle çıktığı bu sayılardan okunamaz.

Bir kararın açıklanmasına dört nedenle ihtiyaç duyarız:

1. **Güven:** Bir hekim, bir modelin tanı önerisine ancak neye dayandığını görürse güvenebilir.
2. **Hata ayıklama:** Model doğru cevabı yanlış nedenle veriyor olabilir. Açıklama bunu ortaya çıkarır.
3. **Haklar:** Kararlardan etkilenen kişilerin gerekçe öğrenme ve itiraz etme hakları vardır. AB'nin Genel Veri Koruma Tüzüğü (GDPR) yalnızca otomatik işlemeye dayanan önemli kararlara karşı kişiyi korur. AB Yapay Zeka Yasası'nın 86. maddesi de belirli yüksek riskli sistemlerin çıktısına dayanan bir karardan etkilenen kişiye, sistemin karardaki rolü ve kararın ana unsurları hakkında "açık ve anlamlı" açıklama alma hakkı tanır.
4. **Bilgi:** Bir model, insanların fark etmediği bir örüntüyü bulmuş olabilir. Açıklama bu bilgiyi insanlara aktarır.

İkinci maddeyi iyi gösteren bir deney, LIME yönteminin tanıtıldığı 2016 tarihli makalede yer alır. Araştırmacılar bilerek kusurlu bir sınıflandırıcı eğittiler: eğitim fotoğraflarında kurtların arka planında hep kar vardı, Sibirya kurdu (husky) cinsi köpeklerin arka planında ise yoktu. Model test fotoğraflarının çoğunu doğru sınıflandırıyordu. Ama açıklamalar, modelin hayvana değil karlı arka plana baktığını gösterdi. Model aslında bir "kar dedektörüydü".

::: warning Doğru cevap, doğru gerekçe demek değildir
Bir model, test verisinde yüksek doğruluk alırken yanlış bir ipucuna dayanıyor olabilir. Bu ipucu test verisinde de bulunuyorsa doğruluk hiçbir şeyi ele vermez. Ancak ipucu gerçek dünyada ortadan kalktığında (karsız bir ortamda çekilmiş kurt fotoğrafı) model çöker. Açıklama yöntemleri, bu tür gizli kısa yolları yayından önce bulmanın en etkili yollarından biridir.
:::

::: tip Akılda tutun
Açıklama, yalnızca etkilenen kişi için değil, modeli geliştiren için de bir araçtır. "Model neye bakıyor?" sorusunu yayından önce sorun.
:::

## Yorumlanabilirlik ve açıklanabilirlik

Bu iki sözcük günlük dilde çoğu zaman birbirinin yerine kullanılır ve alanda tek bir kabul görmüş tanım yoktur. Yine de aralarında yararlı bir ayrım yapılır:

- **Yorumlanabilirlik** (**interpretability**): Bir modelin yapısının, bir insanın doğrudan anlayabileceği kadar basit olması. Beş kurallı bir karar ağacı yorumlanabilirdir: kuralları okuyup modelin nasıl karar verdiğini görebilirsiniz.
- **Açıklanabilirlik** (**explainability**): Bir modelin kararı hakkında, gerekirse ek araçlarla, insanın anlayabileceği bir açıklama üretilebilmesi. Karmaşık bir sinir ağı yorumlanabilir değildir, ama bir kararı için "en çok şu üç özellik etkiledi" gibi bir açıklama üretilebilir.

NIST'in Yapay Zeka Risk Yönetimi Çerçevesi (AI RMF 1.0, 2023) üç ilgili kavramı sorduğu soruya göre ayırır: **şeffaflık** sistemde "ne oldu?" sorusunu, **açıklanabilirlik** kararın "nasıl" verildiğini, **yorumlanabilirlik** ise kararın "neden" verildiğini ve kullanıcı için ne anlama geldiğini cevaplar.

| Kavram | Cevapladığı soru | Örnek |
| --- | --- | --- |
| Şeffaflık | Ne oldu? Bu sistem hakkında ne biliyoruz? | "Bu karar bir kredi skoru modeliyle verildi; model 2024 verisiyle eğitildi." |
| Açıklanabilirlik | Karar nasıl verildi? | "Skorunuz en çok gecikmiş ödemeleriniz nedeniyle düştü." |
| Yorumlanabilirlik | Bu karar benim için ne anlama geliyor? | "Skorunuz eşiğin 21 puan altında; borç oranınızı düşürmek sonucu değiştirebilir." |

::: tip Akılda tutun
Yorumlanabilir model kendini anlatır; açıklanabilir model için bir anlatıcı gerekir. Mümkün olduğunda kendini anlatan modeli seçmek, anlatıcının hata yapma riskini ortadan kaldırır.
:::

## Açıklamaları sınıflandırmak

Açıklama yöntemleri iki soruyla dört gruba ayrılır:

<AiExplanationMatrixDiagram />

### Yapısı gereği ve sonradan

**Yapısı gereği yorumlanabilir** (**intrinsic**) modellerde açıklama modelin kendisidir. Doğrusal bir modelde her özelliğin ağırlığı, bir karar ağacında her dalın kuralı doğrudan okunabilir. Bölümün başlarında gördüğünüz [kural tabanlı sistemler](./rule-based-systems) ve [uzman sistemler](./expert-systems) de bu gruba girer; uzman sistemlerin "neden bu sonuca vardın?" sorusunu cevaplayan açıklama birimi, açıklanabilirliğin ilk örneklerindendir.

**Sonradan açıklama** (**post-hoc explanation**) ise model eğitildikten sonra, ayrı bir araçla yapılır. Model kara kutu olarak kalır; açıklama aracı onun girdileriyle oynayıp çıktılarının nasıl değiştiğine bakarak bir açıklama üretir. LIME ve SHAP bu gruptandır. Bu araçların çoğu herhangi bir modelle çalışabilir. Bu özelliğe **modelden bağımsız** (**model-agnostic**) olmak denir.

### Yerel ve genel

**Yerel açıklama** (**local explanation**) tek bir kararı açıklar: "Ali'nin başvurusu neden reddedildi?" **Genel açıklama** (**global explanation**) ise modelin genel davranışını anlatır: "Bu model kararlarında genel olarak en çok hangi özelliklere bakıyor?"

İki açıklama farklı soruları cevaplar ve birbirinin yerine geçmez. Bir model genelde en çok gelire bakıyor olabilir, ama Ali'nin başvurusunu reddettiren asıl etken gecikmiş ödemeleri olabilir.

::: tip Akılda tutun
Bir açıklamaya bakarken önce iki soru sorun: Bu açıklama modelin kendisinden mi, ayrı bir araçtan mı geliyor? Tek bir kararı mı, bütün modeli mi anlatıyor?
:::

## Örnek model: küçük bir kredi skoru

Yöntemleri somut görmek için küçük bir kredi skoru modeli kuralım. Model **doğrusal**dır: her özelliği bir ağırlıkla çarpıp toplar, üstüne sabit bir sayı ekler. Skor 60 ve üstüyse başvuru onaylanır.

Özellikler şunlardır:

- `gelir`: aylık gelir, bin TL cinsinden
- `borc_orani`: gelirin yüzde kaçının mevcut borç ödemelerine gittiği
- `gecikme`: son iki yılda geciktirilmiş ödeme sayısı
- `calisma_yili`: şu anki işte geçen yıl sayısı

```python
AGIRLIKLAR = {"gelir": 1.5, "borc_orani": -0.6, "gecikme": -8, "calisma_yili": 2}
SABIT = 20
ESIK = 60

def skor(basvuru):
    toplam = SABIT
    for ozellik, agirlik in AGIRLIKLAR.items():
        toplam += agirlik * basvuru[ozellik]    # her özellik ağırlığıyla çarpılıp eklenir
    return round(toplam, 2)

ali = {"gelir": 36, "borc_orani": 45, "gecikme": 2, "calisma_yili": 4}

print(skor(ali))                                # → 39.0
print("onay" if skor(ali) >= ESIK else "ret")   # → ret
```

Ali'nin skoru: 20 + 1.5 × 36 − 0.6 × 45 − 8 × 2 + 2 × 4 = 20 + 54 − 27 − 16 + 8 = 39. Eşik 60 olduğu için başvuru reddedilir.

Ağırlıkların işaretleri sezgiye uygundur: gelir ve çalışma yılı skoru artırır, borç oranı ve gecikme azaltır. Gerçek kredi modelleri çok daha fazla özellik kullanır ve ağırlıklarını veriden öğrenir. Burada ağırlıkları biz seçtik, çünkü amacımız açıklama yöntemlerini görmek.

Bu model yapısı gereği yorumlanabilir: ağırlıklara bakarak nasıl çalıştığını görebilirsiniz. Ama bu sayfadaki yöntemlerin çoğu modelin içine bakmaz; yalnızca `skor` fonksiyonunu çağırır. Yani aynı yöntemleri bir kara kutu modele de uygulayabilirsiniz. Doğrusal modelle başlamanın avantajı, açıklamaların doğru olup olmadığını elle kontrol edebilmemizdir.

## Yerel açıklama: özellik katkıları

"Ali neden reddedildi?" sorusunun cevabı bir **karşılaştırma** içerir: neye göre? Açıklamalar genellikle bir **referans noktasına** (**baseline**) göre yapılır. Burada referans olarak ortalama bir başvuruyu alalım. Her özelliğin **katkısı**, Ali'nin değerinin ortalamadan farkının ağırlıkla çarpımıdır:

```python
ortalama = {"gelir": 40, "borc_orani": 35, "gecikme": 1, "calisma_yili": 6}

def katkilar(basvuru, referans):
    sonuc = {}
    for ozellik, agirlik in AGIRLIKLAR.items():
        sonuc[ozellik] = round(agirlik * (basvuru[ozellik] - referans[ozellik]), 2)
    return sonuc

k = katkilar(ali, ortalama)
print("Ortalama başvurunun skoru:", skor(ortalama))
for ozellik, deger in sorted(k.items(), key=lambda x: abs(x[1]), reverse=True):
    print(f"{ozellik:>13}: {deger:+.1f}")
print("Toplam:", skor(ortalama) + sum(k.values()), "=", skor(ali))
# → Ortalama başvurunun skoru: 63.0
# →       gecikme: -8.0
# →         gelir: -6.0
# →    borc_orani: -6.0
# →  calisma_yili: -4.0
# → Toplam: 39.0 = 39.0
```

Kod her özellik için `agirlik * (Ali'nin değeri - ortalama değer)` hesaplar ve katkıları büyüklüklerine göre sıralar. Ortalama bir başvuru 63 puan alır ve onaylanır. Ali'nin her özelliği onu ortalamadan biraz aşağı çeker:

- Bir fazla gecikmiş ödemesi var: −8 × 1 = −8
- Geliri 4 bin TL düşük: 1.5 × (−4) = −6
- Borç oranı 10 puan yüksek: −0.6 × 10 = −6
- Çalışma süresi 2 yıl kısa: 2 × (−2) = −4

Son satır önemli bir özelliği doğrular: katkıların toplamı (−24), Ali'nin skoru ile referans skor arasındaki farka tam olarak eşittir. 63 − 24 = 39. Açıklama, kararın tamamını hesaba katar; açıklanmadan kalan bir puan yoktur.

<AiContributionBarsDiagram />

Bu açıklama Ali'ye şunu söyleyebilir: "Başvurunuz en çok son iki yıldaki gecikmiş ödemeleriniz nedeniyle reddedildi. Gelirinizin ve borç oranınızın ortalamadan kötü olması da etkili oldu."

::: warning Referans noktası açıklamayı değiştirir
Aynı karar, farklı bir referansa göre farklı açıklanır. Ali'yi ortalama başvuruyla değil, onaylanan başvuruların ortalamasıyla karşılaştırsaydınız katkılar farklı çıkardı. Referans olarak sıfırı (gelir 0, borç 0) alsaydınız gelirin katkısı +54 olurdu ve "geliriniz skorunuzu artırdı" gibi, Ali'nin sorusuyla ilgisiz bir açıklama çıkardı. Bir katkı açıklaması okurken her zaman "neye göre?" diye sorun ve referansı açıklamanın yanına yazın.
:::

::: tip Akılda tutun
Yerel bir açıklama her zaman bir karşılaştırmadır: "bu kişi, şu referansa göre, şu özellikler yüzünden farklı sonuç aldı." Referansı belirtilmemiş bir açıklama eksiktir.
:::

## SHAP: katkıları adil paylaştırmak

Doğrusal bir modelde katkıları hesaplamak kolaydı. Ama özellikler birbiriyle etkileşiyorsa (örneğin gecikme yalnızca gelir düşükse önemliyse) bir özelliğin "payını" nasıl ayıracaksınız?

Bu soru, oyun kuramında çok daha önce sorulmuştu: bir grup oyuncu birlikte bir kazanç elde ettiğinde, kazancı her oyuncunun katkısına göre adil biçimde nasıl paylaştırırsınız? Lloyd Shapley'nin 1953'te önerdiği cevaba **Shapley değeri** (**Shapley value**) denir. Fikir şudur: oyuncuları olası her sırayla gruba tek tek ekleyin, her eklemede kazancın ne kadar arttığına bakın ve bu artışların ortalamasını o oyuncunun payı sayın.

2017'de Scott Lundberg ve Su-In Lee, bu fikri model açıklamalarına uygulayan **SHAP** (**SHapley Additive exPlanations**) çerçevesini yayımladı. Burada "oyuncular" özellikler, "kazanç" da skorun referanstan farkıdır. Aşağıdaki kod, Shapley değerini tanımına uygun olarak hesaplar: dört özelliğin bütün sıralamalarını dener, her sırada özellikleri referans değerden Ali'nin değerine tek tek çevirir ve skordaki artışı o özelliğe yazar:

```python
from itertools import permutations

def shapley(basvuru, referans):
    ozellikler = list(AGIRLIKLAR)
    degerler = {o: 0.0 for o in ozellikler}
    siralar = list(permutations(ozellikler))        # dört özelliğin bütün sıralamaları
    for sira in siralar:
        ara = dict(referans)                        # referans başvurudan başla
        onceki = skor(ara)
        for ozellik in sira:
            ara[ozellik] = basvuru[ozellik]         # bir özelliği Ali'nin değerine çevir
            simdiki = skor(ara)
            degerler[ozellik] += simdiki - onceki   # skordaki değişimi o özelliğe yaz
            onceki = simdiki
    return {o: round(d / len(siralar), 2) for o, d in degerler.items()}

print(len(list(permutations(AGIRLIKLAR))))   # → 24
print(shapley(ali, ortalama))
# → {'gelir': -6.0, 'borc_orani': -6.0, 'gecikme': -8.0, 'calisma_yili': -4.0}
```

Dört özelliğin 4 × 3 × 2 × 1 = 24 farklı sıralaması vardır. Kod her sıralamada özellikleri tek tek değiştirir ve her değişikliğin skoru ne kadar oynattığını kaydeder. Sonunda her özelliğin ortalama katkısını döndürür.

Sonuç, bir önceki bölümde elle hesapladığımız katkılarla aynıdır. Bu bir tesadüf değildir: Lundberg ve Lee'nin makalesi, özellikleri birbirinden bağımsız varsayılan doğrusal bir modelde SHAP değerinin tam olarak `ağırlık × (değer − ortalama)` olduğunu gösterir. Shapley yönteminin gücü, aynı tanımın doğrusal olmayan, özelliklerin birbiriyle etkileştiği modellerde de çalışmasıdır. O durumda bir özelliğin etkisi diğerlerinin değerine bağlıdır ve ancak bütün sıralamaların ortalaması adil bir pay verir.

SHAP değerlerinin en önemli özelliği, yukarıda gördüğünüz toplam kuralıdır: bütün özelliklerin SHAP değerlerinin toplamı, modelin çıktısıyla referans çıktısı arasındaki farka eşittir.

::: warning Tam hesap hızla imkansızlaşır
Dört özellik için 24 sıralama denemek kolaydır. Ama sıralama sayısı özellik sayısının faktöriyeli kadardır: 10 özellik için 3.628.800, 20 özellik için yaklaşık 2,4 × 10¹⁸ sıralama vardır. Gerçek SHAP araçları bu yüzden bütün sıralamaları denemez. Rastgele örnekleme ya da belirli model türleri için geliştirilmiş hızlı yöntemlerle **yaklaşık** değerler hesaplar. Bu yaklaşık değerler örneklemeye bağlı olarak çalıştırmadan çalıştırmaya biraz değişebilir.
:::

::: tip Akılda tutun
SHAP, bir kararın referanstan farkını özellikler arasında oyun kuramının adillik ölçütüne göre paylaştırır. Payların toplamı her zaman farkın tamamını verir.
:::

## LIME: yerel vekil model

2016'da Marco Tulio Ribeiro, Sameer Singh ve Carlos Guestrin, "Why Should I Trust You?" başlıklı makaleleriyle **LIME** (**Local Interpretable Model-agnostic Explanations**) yöntemini tanıttı. Makale aynı yıl KDD konferansında yayımlandı.

LIME'ın fikri şudur: karmaşık bir modelin bütün davranışı basit bir kuralla anlatılamaz. Ama tek bir örneğin **yakın çevresinde**, en karmaşık model bile kabaca basit görünür; tıpkı Dünya'nın yuvarlak olmasına rağmen bulunduğunuz sokağın düz görünmesi gibi.

<AiLocalSurrogateDiagram />

LIME bir kararı şu adımlarla açıklar:

1. Açıklanacak örneğin etrafında, özelliklerini biraz değiştirerek çok sayıda yapay **komşu örnek** üretir.
2. Kara kutu modeli bu komşuların her biri için çalıştırır ve çıktılarını kaydeder.
3. Komşuları açıklanan örneğe ne kadar yakın olduklarına göre ağırlıklandırır; yakın olanlar daha önemlidir.
4. Bu ağırlıklı komşulara, kara kutunun davranışını taklit eden basit, yorumlanabilir bir model (çoğu zaman doğrusal bir model) uydurur. Buna **vekil model** (**surrogate model**) denir.
5. Vekil modelin ağırlıklarını açıklama olarak sunar.

LIME'ın tam halini uygulamak bu sayfanın kapsamını aşar. Ama arkasındaki "yerelde doğrusal" fikrini en basit haliyle görebiliriz. Aşağıdaki kara kutu model doğrusal değildir: gelirin etkisi 50 bin TL'de durur ve iki ya da daha fazla gecikme sabit bir 20 puanlık ceza getirir. `yerel_egim` fonksiyonu, bir özelliği örneğin etrafında biraz artırıp azaltarak modelin o noktadaki eğimini, yani "bu özellik bir birim artarsa skor ne kadar değişir?" sorusunun cevabını ölçer:

```python
def kara_kutu(b):
    puan = 20 + 1.5 * min(b["gelir"], 50) - 0.6 * b["borc_orani"]   # gelir 50'den sonra etkisiz
    if b["gecikme"] >= 2:
        puan -= 20                                                    # eşik etkisi: 2 ve üstü ceza
    return puan

def yerel_egim(model, basvuru, ozellik, adim=1):
    arti = dict(basvuru, **{ozellik: basvuru[ozellik] + adim})
    eksi = dict(basvuru, **{ozellik: basvuru[ozellik] - adim})
    return round((model(arti) - model(eksi)) / (2 * adim), 2)

ali = {"gelir": 36, "borc_orani": 45, "gecikme": 2, "calisma_yili": 4}
ece = {"gelir": 62, "borc_orani": 20, "gecikme": 0, "calisma_yili": 12}

print(yerel_egim(kara_kutu, ali, "gelir"))     # → 1.5
print(yerel_egim(kara_kutu, ece, "gelir"))     # → 0.0
print(yerel_egim(kara_kutu, ali, "gecikme"))   # → -10.0
```

İlk iki satır, yerel açıklamanın neden "yerel" olduğunu gösterir. Ali'nin geliri 36 bin TL'dir; bu bölgede her bin TL skoru 1.5 puan artırır. Ece'nin geliri 62 bin TL'dir; 50'nin üstünde gelir artık skoru etkilemez ve yerel eğim 0'dır. Aynı modelde aynı özellik, iki kişi için tamamen farklı açıklanır. İkisi de kendi bölgesi için doğrudur.

Üçüncü satır ise yöntemin bir zayıflığını gösterir. Gecikme 2'den 3'e çıkınca skor hiç değişmez, 2'den 1'e inince 20 puan artar. Simetrik ölçüm bu ikisinin ortalamasını alıp −10 bulur. Oysa modelde "bir gecikme 10 puan" diye bir kural yoktur; gerçekte bir eşik vardır.

::: warning Doğrusal açıklama eşikleri ve etkileşimleri düzleştirir
Yerel doğrusal açıklamalar, modelin o noktadaki davranışını düz bir çizgiyle özetler. Model ani bir eşik ya da özellikler arası etkileşim içeriyorsa, açıklama bu yapıyı ortalamalarla gizleyebilir. Ayrıca LIME rastgele komşular ürettiği için, aynı kararın açıklaması iki çalıştırmada biraz farklı çıkabilir. Önemli bir kararın LIME açıklamasını birkaç kez üretip tutarlı olup olmadığına bakın.
:::

::: tip Akılda tutun
LIME, kara kutunun davranışını tek bir örneğin çevresinde basit bir modelle taklit eder. Açıklama o çevrede geçerlidir; uzaktaki örnekler için bir şey söylemez.
:::

## Karşı olgusal açıklama

Ali için en yararlı soru belki de "neden?" değil, "ne yapmalıyım?" sorusudur. **Karşı olgusal açıklama** (**counterfactual explanation**) tam olarak bunu cevaplar: "Şu özellik şu değerde olsaydı, karar farklı olurdu."

Sandra Wachter, Brent Mittelstadt ve Chris Russell, 2017'de çevrimiçi yayımlanıp 2018'de Harvard Journal of Law & Technology'de basılan makalelerinde bu yaklaşımı GDPR bağlamında önerdiler. Makaleye göre karşı olgusal açıklama, istenen sonuca ulaşmak için dünyada yapılabilecek **en küçük değişikliği** tarif eder. Bunun için modelin içini açmaya gerek yoktur. Bu yüzden yazarlar, karşı olgusal açıklamanın hem kişiye yararlı bir bilgi verdiğini hem de şirketin modelini ifşa etmesini gerektirmediğini vurgular.

Aşağıdaki kod, Ali'nin eşiğe ulaşması için her özellikte tek başına ne kadar değişiklik gerektiğini hesaplar. Ama yalnızca Ali'nin **değiştirebileceği** özellikleri dikkate alır: geçmişteki gecikmeler geri alınamaz, çalışma yılı da bir anda artırılamaz.

```python
DEGISTIRILEBILIR = {"gelir": True, "borc_orani": True, "gecikme": False, "calisma_yili": False}

def karsi_olgusal(basvuru):
    eksik = ESIK - skor(basvuru)                 # eşiğe kaç puan kaldı?
    oneriler = []
    for ozellik, agirlik in AGIRLIKLAR.items():
        if not DEGISTIRILEBILIR[ozellik]:
            continue                             # geçmiş değiştirilemez, öneri yapma
        gereken = round(eksik / agirlik, 2)      # bu özellik tek başına ne kadar değişmeli?
        yeni = round(basvuru[ozellik] + gereken, 2)
        oneriler.append(f"{ozellik}: {basvuru[ozellik]} yerine {yeni}")
    return eksik, oneriler

eksik, oneriler = karsi_olgusal(ali)
print("Eşiğe kalan puan:", eksik)
for o in oneriler:
    print("-", o)
# → Eşiğe kalan puan: 21.0
# → - gelir: 36 yerine 50.0
# → - borc_orani: 45 yerine 10.0
```

Ali'nin eşiğe ulaşması için 21 puana ihtiyacı var. Gelirin ağırlığı 1.5 olduğu için gelirin 21 / 1.5 = 14 bin TL artması, yani 50 bin TL olması gerekir. Borç oranının ağırlığı −0.6 olduğu için borç oranının 21 / 0.6 = 35 puan düşmesi, yani %10'a inmesi gerekir. Gecikme ve çalışma yılı değiştirilemez sayıldığı için listede yer almaz.

Gerçek karşı olgusal yöntemler bundan daha akıllıdır: birden çok özelliği birlikte değiştiren, gerçekçi ve en az zahmetli değişikliği arar. Ama temel soru aynıdır: "Sonucu değiştirmek için en az neyi değiştirmeliyim?"

::: warning Değiştirilemeyen özellik önermeyin
Bir karşı olgusal açıklama "yaşınız 10 yaş küçük olsaydı onaylanırdınız" diyorsa, teknik olarak doğrudur ama kişiye yapabileceği hiçbir şey söylemez. Daha kötüsü, yaş ya da cinsiyet gibi değiştirilemeyen ve korunan bir özelliğin kararı belirlediğini ortaya çıkarır; bu da bir adillik sorunu olabilir. Karşı olgusal açıklamalar, kişinin gerçekten değiştirebileceği özelliklerle sınırlandırılmalıdır. Kişiye kararı değiştirmek için uygulanabilir bir yol sunmaya **başvuru imkanı** (**algorithmic recourse**) denir.
:::

::: tip Akılda tutun
Karşı olgusal açıklama "neden?" yerine "ne yapmalıyım?" sorusunu cevaplar. Etkilenen kişi için çoğu zaman en anlaşılır ve en yararlı açıklama türüdür.
:::

## Genel açıklama: özellik önemi

Şimdi tek bir karardan bütün modele geçelim. "Bu model genelde en çok neye bakıyor?" sorusuna cevap veren ölçülere **özellik önemi** (**feature importance**) denir.

İlk akla gelen yol ağırlıklara bakmaktır. Modelimizde en büyük ağırlık gecikmeninkidir (−8), gelirin ağırlığı ise yalnızca 1.5'tir. O halde model en çok gecikmeye mi bakıyor? Beş başvuru üzerinde her özelliğin ortalama **mutlak** katkısını hesaplayarak kontrol edelim:

```python
basvurular = [
    {"gelir": 36, "borc_orani": 45, "gecikme": 2, "calisma_yili": 4},
    {"gelir": 62, "borc_orani": 20, "gecikme": 0, "calisma_yili": 12},
    {"gelir": 25, "borc_orani": 55, "gecikme": 1, "calisma_yili": 2},
    {"gelir": 48, "borc_orani": 30, "gecikme": 1, "calisma_yili": 7},
    {"gelir": 29, "borc_orani": 25, "gecikme": 1, "calisma_yili": 5},
]

def genel_onem(basvurular, referans):
    toplamlar = {o: 0.0 for o in AGIRLIKLAR}
    for b in basvurular:
        for ozellik, katki in katkilar(b, referans).items():
            toplamlar[ozellik] += abs(katki)     # yönü değil, büyüklüğü topluyoruz
    return {o: round(t / len(basvurular), 2) for o, t in toplamlar.items()}

print(genel_onem(basvurular, ortalama))
# → {'gelir': 18.0, 'borc_orani': 7.2, 'gecikme': 3.2, 'calisma_yili': 5.6}
```

Bu beş başvurunun ortalaması tam olarak `ortalama` sözlüğündeki değerlerdir (gelir 40, borç oranı 35, gecikme 1, çalışma yılı 6). Fonksiyon her başvurunun katkılarını hesaplar, işaretlerini atıp büyüklüklerini toplar ve ortalamasını alır.

Sonuç ağırlıkların söylediğinin tersidir: modelin kararlarını en çok etkileyen özellik gelirdir (ortalama 18 puan), gecikme ise en az etkileyendir (3.2 puan). Nedeni birimlerdir. Gelir 25 ile 62 arasında geniş bir aralıkta değişir; ağırlığı küçük olsa da kişiden kişiye büyük farklar yaratır. Gecikme ise çoğu başvuruda 1'dir ve nadiren değişir; ağırlığı büyük olsa da kararları ayırmada az rol oynar.

::: warning Ağırlığın büyüklüğü önemin büyüklüğü değildir
Doğrusal bir modelde bir ağırlık, özelliğin **bir birimlik** değişiminin etkisini gösterir. Birimler farklıysa (bin TL, yüzde puanı, adet) ağırlıklar birbiriyle karşılaştırılamaz. Geliri bin TL yerine TL cinsinden yazsaydınız, gelirin ağırlığı 1000 kat küçülürdü ama model aynı kararları verirdi. Önem karşılaştırması için ya özellikleri ortak bir ölçeğe getirin ya da yukarıdaki gibi gerçek verideki katkılara bakın.
:::

Gerçek araçlarda sık kullanılan bir başka genel ölçü **permütasyon önemi**dir (**permutation importance**): bir özelliğin değerlerini başvurular arasında rastgele karıştırırsınız ve modelin başarısının ne kadar düştüğüne bakarsınız. Başarı çok düşüyorsa model o özelliğe çok dayanıyordur.

::: tip Akılda tutun
Genel önem "model genelde neye dayanıyor?" sorusunu cevaplar ve gerçek veriye bakılarak ölçülmelidir. Ham ağırlıkları önem sıralaması diye okumayın.
:::

## Açıklamaların sınırları

Açıklama yöntemleri güçlü araçlardır, ama her açıklamaya körü körüne güvenilmemelidir.

**Sadakat sorunu.** Sonradan üretilen bir açıklama, modelin gerçekte ne yaptığının bir **yaklaşımıdır**. LIME'ın vekil modeli kara kutuyu taklit eder, ama birebir aynısı değildir. Bir açıklamanın modelin gerçek davranışını ne kadar iyi yansıttığına **sadakat** (**faithfulness**) denir. Sadakati düşük bir açıklama, ikna edici görünse bile yanlış olabilir.

**Yorumlanabilir model mi, açıklanan kara kutu mu?** Cynthia Rudin, 2019'da Nature Machine Intelligence'ta yayımlanan makalesinde, sağlık ve ceza adaleti gibi yüksek riskli kararlarda kara kutuları sonradan açıklamaya çalışmak yerine baştan yorumlanabilir modeller kullanılması gerektiğini savundu. Ona göre pek çok problemde yorumlanabilir modeller kara kutularla benzer doğruluğa ulaşabilir. Başka araştırmacılar ise görüntü ve dil gibi alanlarda en iyi sonuçların karmaşık modellerden geldiğini ve sonradan açıklamanın bu yüzden vazgeçilmez olduğunu savunur. Bu tartışma alanda hala sürüyor ve cevap büyük ölçüde probleme bağlıdır.

::: warning Açıklama nedensellik değildir
"Gelir bu kararı en çok etkiledi" açıklaması, **modelin** gelire çok baktığını söyler. Gerçek dünyada gelirin geri ödemeyi neden belirlediğini ya da gelirinizi artırırsanız gerçekten krediyi geri ödeyebileceğinizi söylemez. Açıklamalar modelin davranışını anlatır; dünyanın nasıl işlediğini değil. Bir açıklamadan "şunu değiştirirsek sonuç gerçekte değişir" sonucunu çıkarmadan önce bu ayrımı hatırlayın.
:::

::: danger Açıklama bir aldatma aracı olabilir
İkna edici bir açıklama, insanların bir modele hak ettiğinden fazla güvenmesine yol açabilir. Kötü niyetli biri, gerçek karar mekanizmasını gizleyip masum görünen bir açıklama sunabilir. Örneğin model gizlice posta koduna dayanırken açıklamada yalnızca gelir ve borç görünebilir. Yüksek riskli kararlarda bir açıklamayı kanıt olarak kabul etmeden önce, modelin grup bazındaki sonuçlarının bağımsız olarak denetlenmesi gerekir. Denetimin nasıl yapıldığı [Sorumlu yapay zeka](./responsible-ai) konusundadır.
:::

## Hangi yöntemi ne zaman kullanmalı?

| Sorunuz | Yöntem | Not |
| --- | --- | --- |
| Model baştan anlaşılır olabilir mi? | Yorumlanabilir model (doğrusal model, küçük karar ağacı, kural listesi) | Yüksek riskli kararlarda önce bunu deneyin. |
| Bu karar neden böyle çıktı? | Özellik katkıları, SHAP | Referans noktasını açıkça belirtin. |
| Kara kutu bu örneğin çevresinde nasıl davranıyor? | LIME | Birkaç kez çalıştırıp tutarlılığını kontrol edin. |
| Sonucu değiştirmek için ne yapmalıyım? | Karşı olgusal açıklama | Yalnızca değiştirilebilir özellikleri kullanın. |
| Model genelde neye dayanıyor? | Ortalama mutlak katkı, permütasyon önemi | Ham ağırlıkları önem sanmayın. |

::: tip Akılda tutun
Tek bir açıklama yöntemi her soruyu cevaplamaz. Önce sorunuzu netleştirin ("neden?", "ne yapmalıyım?", "model genelde neye bakıyor?"), sonra o soruya uygun yöntemi seçin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Açıklanabilir yapay zeka | Explainable AI (XAI) | Model kararlarını insanların anlayabileceği biçimde açıklayan yöntemler. |
| Kara kutu | Black box | İç işleyişi görülemeyen, yalnızca girdi ve çıktısı gözlenebilen sistem. |
| Yorumlanabilirlik | Interpretability | Modelin yapısının bir insanın doğrudan anlayabileceği kadar basit olması. |
| Açıklanabilirlik | Explainability | Model kararları hakkında, gerekirse ek araçlarla, anlaşılır açıklama üretilebilmesi. |
| Yapısı gereği yorumlanabilir | Intrinsic | Açıklaması modelin kendi yapısından okunan model. |
| Sonradan açıklama | Post-hoc explanation | Eğitilmiş bir modelin ayrı bir araçla açıklanması. |
| Modelden bağımsız | Model-agnostic | Herhangi bir modele uygulanabilen açıklama yöntemi. |
| Yerel açıklama | Local explanation | Tek bir kararın açıklaması. |
| Genel açıklama | Global explanation | Modelin genel davranışının açıklaması. |
| Referans noktası | Baseline | Bir kararın karşılaştırıldığı başlangıç örneği. |
| Shapley değeri | Shapley value | Oyun kuramından gelen, ortak kazancı katkılara göre adil paylaştıran değer. |
| Vekil model | Surrogate model | Karmaşık bir modelin davranışını taklit eden basit model. |
| Karşı olgusal açıklama | Counterfactual explanation | Sonucu değiştirecek en küçük değişikliği tarif eden açıklama. |
| Başvuru imkanı | Algorithmic recourse | Kişiye kararı değiştirmek için uygulanabilir bir yol sunulması. |
| Özellik önemi | Feature importance | Bir özelliğin modelin kararlarını genel olarak ne kadar etkilediği. |
| Sadakat | Faithfulness | Bir açıklamanın modelin gerçek davranışını ne kadar doğru yansıttığı. |

## Özet

::: tip Özet
- Açıklama güven, hata ayıklama, hakların korunması ve bilgi edinme için gerekir. Doğru cevap veren bir model yanlış bir ipucuna dayanıyor olabilir.
- Yorumlanabilir model kendini anlatır; açıklanabilir bir kara kutu için ayrı bir açıklama aracı gerekir.
- Açıklamalar yapısı gereği ya da sonradan, yerel ya da genel olabilir.
- Yerel katkı açıklamaları her zaman bir referans noktasına göredir; katkıların toplamı karar ile referans arasındaki farkı verir.
- SHAP (2017), Shapley değerini kullanarak katkıları adil paylaştırır. Doğrusal ve bağımsız özellikli bir modelde SHAP, ağırlık × (değer − ortalama) ile aynıdır. Tam hesap özellik sayısıyla hızla büyür.
- LIME (2016), kara kutuyu tek bir örneğin çevresinde basit bir vekil modelle taklit eder. Açıklama yalnızca o çevrede geçerlidir ve eşikleri düzleştirebilir.
- Karşı olgusal açıklama "sonucu değiştirmek için en az neyi değiştirmeliyim?" sorusunu cevaplar ve yalnızca değiştirilebilir özellikleri kullanmalıdır.
- Ham ağırlıklar önem sıralaması değildir; önem, gerçek verideki katkılara bakılarak ölçülür.
- Açıklamalar modelin davranışını anlatır, dünyanın nedenselliğini değil. Sadakati düşük ya da kasıtlı olarak yanıltıcı açıklamalar olabilir.
:::

## Kaynaklar

- [Ribeiro, Singh ve Guestrin (2016): "Why Should I Trust You?": Explaining the Predictions of Any Classifier](https://arxiv.org/abs/1602.04938)
- [Lundberg ve Lee (2017): A Unified Approach to Interpreting Model Predictions](https://arxiv.org/abs/1705.07874)
- [Wachter, Mittelstadt ve Russell (2017): Counterfactual Explanations without Opening the Black Box](https://arxiv.org/abs/1711.00399)
- [Rudin (2019): Stop Explaining Black Box Machine Learning Models for High Stakes Decisions](https://arxiv.org/abs/1811.10154)
- [NIST AIRC: AI RMF, Trustworthy AI characteristics](https://airc.nist.gov/airmf-resources/airmf/3-sec-characteristics/)
- [AI Act Explorer: Article 86, Right to Explanation of Individual Decision-Making](https://artificialintelligenceact.eu/article/86/)
