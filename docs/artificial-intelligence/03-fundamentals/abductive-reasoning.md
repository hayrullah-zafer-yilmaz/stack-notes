---
title: Abdüktif akıl yürütme (Abductive Reasoning)
description: Abdüksiyonun tanımı ve Peirce'ün fasulye örneği, mantıksal biçimi ve sonucu doğrulama hatasıyla ilişkisi, en iyi açıklamaya çıkarım ve "en iyi"nin ölçütleri, Python ile aday açıklamaları olasılığa göre sıralamak ve en sade açıklamayı bulmak, teşhis ve hata ayıklamada abdüksiyon, riskleri ve tümdengelim ile tümevarımla karşılaştırma.
---

# Abdüktif akıl yürütme (Abductive Reasoning)

Abdüksiyon (**abduction**), bir gözlemden onu en iyi açıklayan nedene varmaktır: "Sabah çimenler ıslak. Gece yağmur yağmış olmalı." Doktorların teşhis koyarken, tamircilerin arıza ararken, yazılımcıların hata ayıklarken yaptığı budur. Bu sayfada abdüksiyonun mantıksal biçimini, neden kesin olmadığını, "en iyi açıklama"nın nasıl seçildiğini ve yapay zeka sistemlerinin aday açıklamaları nasıl sıraladığını göreceksiniz.

::: info Bu konuda
- Abdüksiyon nedir? Gözlemden açıklamaya
- Peirce ve üç çıkarım türü: fasulye örneği
- Abdüksiyonun mantıksal biçimi ve sonucu doğrulama hatası
- En iyi açıklamaya çıkarım ve "en iyi"nin ölçütleri
- Python ile aday açıklamaları olasılığa göre sıralamak
- Python ile bütün gözlemleri açıklayan en sade neden kümesini bulmak
- Abdüksiyon döngüsü: açıklama öner, sına, güncelle
- Yapay zekada abdüksiyon: tıbbi teşhis, arıza teşhisi, hata ayıklama
- Riskler ve tümdengelim ile tümevarımla karşılaştırma
:::

## Abdüksiyon nedir?

Eve geldiğinizde mutfakta yerde bir su birikintisi gördüğünüzü düşünün. Hemen aklınıza birkaç olası neden gelir: bulaşık makinesi su kaçırmış olabilir, birisi bardak devirmiş olabilir, buzdolabının buzu çözülmüş olabilir. Sonra birikintinin tam bulaşık makinesinin önünde olduğunu ve makinenin az önce çalıştığını fark edersiniz. "Bulaşık makinesi su kaçırıyor" diye düşünürsünüz.

Bu düşünce biçimine **abdüksiyon** (**abduction**) ya da **abdüktif akıl yürütme** (**abductive reasoning**) denir. Türkçede zaman zaman **geriye çıkarım** ya da **varsayımsal çıkarım** olarak da anılır. Abdüksiyonda bir gözlemle başlarsınız ve onu açıklayabilecek bir **neden** ya da **açıklama** (**explanation**) önerirsiniz.

Üç adımı vardır:

1. **Şaşırtıcı ya da açıklama bekleyen bir gözlem:** Mutfakta su var.
2. **Aday açıklamalar:** Makine su kaçırıyor; bardak devrildi; buz çözüldü.
3. **En iyi açıklamanın seçilmesi:** Birikintinin yeri ve makinenin az önce çalışması, ilk açıklamayı en güçlü aday yapıyor.

Bu sonuç kesin değildir. Belki makine sağlamdır ve kediniz bir bardağı makinenin önüne devirmiştir. Abdüksiyon size doğruyu garanti etmez. Size **önce neye bakmanız gerektiğini** söyler. Makinenin altını kontrol ettiğinizde ya haklı çıkarsınız ya da başka bir açıklamaya geçersiniz.

::: tip Akılda tutun
Abdüksiyon, bir gözlemi en iyi açıklayan nedeni önerir. Sonuç kesin değildir; sınanması gereken bir varsayımdır.
:::

## Peirce ve üç çıkarım türü

"Abdüksiyon" terimini mantığa Amerikalı filozof Charles Sanders Peirce (1839–1914) kazandırdı. Peirce bu düşünce türüne yıllar içinde farklı adlar verdi: hipotez (**hypothesis**), abdüksiyon (**abduction**) ve geriye çıkarım (**retroduction**). Onu tümdengelim ve tümevarımdan ayrı, üçüncü bir temel çıkarım türü olarak gördü.

Peirce 1878'de yayımladığı "Deduction, Induction, and Hypothesis" adlı yazısında üç türü bir torba fasulyeyle açıkladı. Üç cümle vardır:

- **Kural:** Bu torbadaki bütün fasulyeler beyazdır.
- **Vaka:** Bu fasulyeler bu torbadan alındı.
- **Sonuç:** Bu fasulyeler beyazdır.

Bu cümlelerden hangi ikisini bildiğinize göre farklı bir çıkarım yaparsınız:

<AiReasoningTypesDiagram />

Abdüksiyonda **kuralı** ve **sonucu** bilirsiniz. Masada bir avuç beyaz fasulye görürsünüz ve yanında, içindekilerin hepsi beyaz olan bir torba durur. "Bu fasulyeler bu torbadan alınmış olmalı" diye düşünürsünüz. Bu bir tahmindir: fasulyeler başka bir yerden de gelmiş olabilir. Ama gözlemi açıklayan makul bir varsayımdır.

Peirce'e göre bilimdeki her yeni fikir abdüksiyonla doğar. Tümevarım bir fikri sınar, tümdengelim onun sonuçlarını hesaplar. Ama ortada sınanacak bir fikrin olması için önce birinin "belki şöyledir" demesi gerekir. Bunu yapan abdüksiyondur.

::: tip Akılda tutun
Tümdengelim kuraldan sonuca, tümevarım örneklerden kurala gider. Abdüksiyon sonuçtan geriye, onu açıklayan vakaya gider.
:::

## Mantıksal biçim: bilinçli bir "hata"

Abdüksiyonu önerme mantığıyla yazalım. `P` "gece yağmur yağdı", `Q` "çimenler ıslak" olsun:

| Adım | Formül | Cümle |
| --- | --- | --- |
| Kural | `P → Q` | Gece yağmur yağarsa çimenler ıslak olur. |
| Gözlem | `Q` | Çimenler ıslak. |
| Abdüktif sonuç | `P` | O halde (büyük olasılıkla) gece yağmur yağdı. |

Bu biçim size tanıdık gelebilir. [Mantıksal akıl yürütme](./logical-reasoning) sayfasında bunun bir mantık hatası olduğunu gördük: **sonucu doğrulama** (**affirming the consequent**). `P → Q` ve `Q`'dan `P` kesin olarak çıkmaz. Çimenler fıskiye yüzünden de ıslanmış olabilir.

O halde abdüksiyon neden bu kadar yaygın ve neden yararlı? Çünkü abdüksiyon, sonucun **kesin** olduğunu iddia etmez. "P doğrudur" demez; "P, Q'yu açıklayan iyi bir adaydır" der. Mantık hatası, bu sonucu kesin bir kanıt gibi sunduğunuzda başlar.

::: warning Abdüksiyonun sonucunu kanıt sanmayın
"Çimenler ıslak, demek ki yağmur yağdı" cümlesi bir **varsayım** olarak makuldür, bir **kanıt** olarak geçersizdir. Bir hekim "bu belirtiler zatürreyi düşündürüyor" diyebilir. Ama "bu belirtiler var, o halde kesinlikle zatürre" dediğinde tümdengelimin kesinliğini, onu hak etmeyen bir sonuca vermiş olur. Abdüksiyonun sonucunu her zaman sınanması gereken bir aday olarak tutun.
:::

::: tip Akılda tutun
Abdüksiyon biçimce sonucu doğrulamaya benzer. Fark, sonucun kesin bir yargı olarak değil, sınanacak bir aday olarak sunulmasıdır.
:::

## En iyi açıklamaya çıkarım

Bir gözlemin genellikle birden çok olası açıklaması vardır. Abdüksiyonun asıl işi bunlar arasından **en iyisini** seçmektir. Bu yüzden abdüksiyona çoğu zaman **en iyi açıklamaya çıkarım** (**inference to the best explanation**, IBE) da denir. Bu ad, felsefeci Gilbert Harman'ın 1965'te yayımladığı "The Inference to the Best Explanation" adlı makalesiyle yaygınlaştı.

Peki bir açıklamayı ötekinden "daha iyi" yapan nedir? Kesin bir formül yoktur ama şu ölçütler sık kullanılır:

| Ölçüt | Soru | Çimen örneği |
| --- | --- | --- |
| **Kapsam** (**coverage**) | Açıklama bütün gözlemleri açıklıyor mu? | Yağmur, hem çimenlerin hem de arabanın ıslak olmasını açıklar. Fıskiye yalnızca çimenleri açıklar. |
| **Sadelik** (**simplicity**) | Gereksiz varsayım içeriyor mu? | "Yağmur yağdı" tek bir neden. "Fıskiye çalıştı ve biri arabayı yıkadı" iki ayrı neden. |
| **Önsel olasılık** (**prior probability**) | Gözlemden önce bu açıklama ne kadar olasıydı? | Kasım ayında yağmur, temmuzda olduğundan daha olası. |
| **Tutarlılık** (**coherence**) | Bildiğimiz öteki şeylerle çelişiyor mu? | Hava durumu "gece açık" dediyse, yağmur açıklaması zayıflar. |
| **Sınanabilirlik** (**testability**) | Doğru olup olmadığını öğrenebilir miyiz? | Komşuya sorulabilir, yağmur ölçere bakılabilir. |

Bu ölçütler bazen birbiriyle çatışır. En sade açıklama her gözlemi açıklamayabilir. Her gözlemi açıklayan açıklama da çok karmaşık olabilir. İyi bir abdüksiyon, bu ölçütleri birlikte tartar.

::: tip Akılda tutun
"En iyi açıklama", gözlemleri en çok kapsayan, en sade, önceden en olası ve bildiklerimizle en tutarlı olan açıklamadır.
:::

## Python ile aday açıklamaları sıralamak

Bir bilgisayar "en iyi açıklama"yı nasıl seçebilir? Yaygın bir yol, ölçütleri olasılıkla ifade etmektir. Her aday için iki şey sorulur:

- **Önsel olasılık:** Hiçbir gözlem yapmadan önce bu neden ne kadar olası?
- **Olabilirlik** (**likelihood**): Bu neden gerçekten varsa, şu gözlemi görme olasılığımız nedir?

Bir adayın puanı, önsel olasılığı ile her gözlemin olabilirliğinin çarpımıdır. Bu yaklaşım, 18. yüzyılda Thomas Bayes'in adıyla anılan Bayes kuralının sadeleştirilmiş bir halidir. Burada gözlemlerin birbirinden bağımsız olduğunu varsayıyoruz.

Bir sabah arabanız çalışmıyor. Üç aday neden düşünüyorsunuz: akü bitmiş, yakıt bitmiş ya da marş motoru arızalı. Aşağıdaki sayılar gerçek istatistik değil, örnek için uydurulmuş tahminlerdir:

```python
adaylar = {
    "akü bitmiş": {
        "onsel": 0.40,                       # önceden ne kadar olası?
        "motor çalışmıyor": 0.95,            # bu neden varsa motor çalışmaz mı?
        "farlar yanmıyor": 0.90,
        "yakıt göstergesi sıfırda": 0.30,
    },
    "yakıt bitmiş": {
        "onsel": 0.30,
        "motor çalışmıyor": 0.95,
        "farlar yanmıyor": 0.02,
        "yakıt göstergesi sıfırda": 0.95,
    },
    "marş motoru arızalı": {
        "onsel": 0.20,
        "motor çalışmıyor": 0.95,
        "farlar yanmıyor": 0.02,
        "yakıt göstergesi sıfırda": 0.05,
    },
}
```

Önsel olasılıkların toplamı 0.90'dır. Geri kalan 0.10'luk pay, listede olmayan başka nedenler içindir. Şimdi puanları hesaplayıp sıralayan fonksiyonu yazalım:

```python
def sirala(adaylar, gozlemler):
    puanlar = {}
    for ad, bilgi in adaylar.items():
        puan = bilgi["onsel"]                 # önceden ne kadar olası?
        for gozlem in gozlemler:
            puan *= bilgi[gozlem]             # bu gözlemi ne kadar iyi açıklıyor?
        puanlar[ad] = puan
    toplam = sum(puanlar.values())
    for ad in sorted(puanlar, key=puanlar.get, reverse=True):
        print(f"{ad:<22} {puanlar[ad] / toplam:.3f}")

sirala(adaylar, ["motor çalışmıyor"])
# → akü bitmiş             0.444
# → yakıt bitmiş           0.333
# → marş motoru arızalı    0.222
```

Fonksiyon her adayın puanını hesaplar, sonra bütün puanları toplama bölerek **normalleştirir** (**normalize**). Böylece puanlar toplamı 1 olan oranlara dönüşür ve adaylar birbiriyle karşılaştırılabilir. `sorted(..., key=puanlar.get, reverse=True)` adayları puana göre büyükten küçüğe sıralar.

Yalnızca "motor çalışmıyor" gözlemi varken sıralama önsel olasılıkları izler. Çünkü bu gözlem üç nedende de aynı olasılıkla görülür, adayları birbirinden ayırmaz. Şimdi bir gözlem daha ekleyelim. Farlara baktınız ve yanmıyorlar:

```python
sirala(adaylar, ["motor çalışmıyor", "farlar yanmıyor"])
# → akü bitmiş             0.973
# → yakıt bitmiş           0.016
# → marş motoru arızalı    0.011
```

Sönük farlar aküyle çok iyi açıklanır, ötekilerle neredeyse hiç açıklanmaz. Akü açıklaması 0.973'e çıktı. Peki farlar yansaydı ama yakıt göstergesi sıfırı gösterseydi?

```python
sirala(adaylar, ["motor çalışmıyor", "yakıt göstergesi sıfırda"])
# → yakıt bitmiş           0.687
# → akü bitmiş             0.289
# → marş motoru arızalı    0.024
```

Bu kez en iyi açıklama yakıt oldu. Akü hala ciddi bir aday, çünkü bazı arabalarda akü bitince gösterge de sıfıra düşebilir. Sistem bunu `0.30` olabilirlik değeriyle hesaba kattı.

Bu örnekte abdüksiyonun iki önemli özelliği görünür:

- **Gözlemler adayları ayırt eder.** Her adayda aynı olasılıkla görülen bir gözlem, en iyi açıklamayı değiştirmez. En faydalı gözlem, adaylar arasında en çok fark yaratandır. Bir tamircinin önce farlara bakması bundandır.
- **Abdüksiyon monoton değildir.** Yeni bir gözlem en iyi açıklamayı tamamen değiştirebilir. [Tümdengelimde](./deductive-reasoning#monotonluk-yeni-bilgi-eski-sonucları-silmez) yeni bilgi eski sonucu silmezdi. Burada ise "en iyi açıklama: akü" sonucu, yeni bir gözlemle "en iyi açıklama: yakıt" sonucuna dönüştü.

::: tip Akılda tutun
Bir açıklamanın puanı, önceden ne kadar olası olduğuyla gözlemleri ne kadar iyi açıkladığının birleşimidir. Yeni gözlem sıralamayı değiştirebilir.
:::

## Python ile en sade açıklamayı bulmak

Bazen gözlemlerin hepsini tek bir neden açıklayamaz. O zaman birkaç nedeni birlikte düşünmek gerekir. Ama çok fazla neden eklemek de kolaycılıktır: her gözleme ayrı bir neden uydurarak her şeyi "açıklayabilirsiniz". Abdüksiyonda sık kullanılan bir ilke şudur: **bütün gözlemleri açıklayan en küçük neden kümesini seçin.** Bu, sadelik ölçütünün bir biçimidir.

Evde birkaç şey aynı anda bozuldu: internet yok, televizyon yayını donuyor ve yazıcı yazmıyor. Her olası nedenin hangi belirtilere yol açtığını biliyorsunuz:

<AiExplanationCoverDiagram />

Aşağıdaki program, gözlemlerin hepsini kapsayan en küçük neden kümelerini arar. Önce tek tek nedenleri dener, sonra ikililer, sonra üçlüler. `itertools.combinations(adaylar, boyut)`, aday listesinden `boyut` tane elemanın bütün farklı seçimlerini üretir. Bir neden, yanlış olduğunu bildiğimiz bir şeye yol açıyorsa baştan elenir:

```python
from itertools import combinations

nedenler = {
    "modem arızalı": {"internet yok", "TV donuyor"},
    "yazıcının kağıdı bitti": {"yazıcı yazmıyor"},
    "elektrik kesik": {"internet yok", "TV donuyor", "yazıcı yazmıyor", "ışıklar sönük"},
    "Wi-Fi şifresi değişti": {"internet yok"},
}

def en_sade_aciklamalar(nedenler, gozlemler, yanlis_bilinenler=frozenset()):
    adaylar = [ad for ad, sonuclar in nedenler.items()
               if not sonuclar & yanlis_bilinenler]       # gözlemle çelişen nedeni ele
    for boyut in range(1, len(adaylar) + 1):              # önce tek nedenli açıklamalar
        bulunanlar = []
        for kume in combinations(adaylar, boyut):
            aciklanan = set().union(*(nedenler[ad] for ad in kume))
            if gozlemler <= aciklanan:                     # bütün gözlemleri kapsıyor mu?
                bulunanlar.append(kume)
        if bulunanlar:
            return bulunanlar                              # en küçük boyutta durulur
    return []

gozlemler = {"internet yok", "TV donuyor", "yazıcı yazmıyor"}

print(en_sade_aciklamalar(nedenler, gozlemler))
# → [('elektrik kesik',)]
```

`sonuclar & yanlis_bilinenler` iki kümenin ortak elemanlarını verir. Ortak eleman varsa neden, bildiğimiz bir gerçekle çelişiyordur. `set().union(*...)` seçilen nedenlerin açıkladığı bütün belirtileri tek bir kümede toplar. `gozlemler <= aciklanan` ise "her gözlem açıklanmış mı?" diye sorar.

İlk çağrıda tek bir neden bütün gözlemleri açıklıyor: elektrik kesintisi. Tek nedenli bir açıklama bulunduğu için program iki nedenli kümelere hiç bakmaz.

Ama elektrik kesikse ışıkların da sönük olması gerekir. Etrafınıza bakıyorsunuz ve ışıkların yandığını görüyorsunuz. Bu bilgiyi programa verelim:

```python
print(en_sade_aciklamalar(nedenler, gozlemler, {"ışıklar sönük"}))
# → [('modem arızalı', 'yazıcının kağıdı bitti')]
```

Elektrik kesintisi, yanlış olduğunu bildiğimiz bir sonuca ("ışıklar sönük") yol açtığı için elendi. Artık hiçbir neden tek başına yetmiyor. Program ikililere geçti ve en sade açıklamayı buldu: modem arızalı **ve** yazıcının kağıdı bitmiş.

Bu örnek, bir açıklamanın yalnızca gözlenenleri açıklamakla kalmayıp **gözlenmesi gerekeni de öngörmesi** gerektiğini gösterir. İyi bir açıklama, "bu doğruysa şunu da görmeliyim" demenizi sağlar. Bu öngörüyü kontrol etmek, açıklamayı sınamanın en etkili yoludur. Burada yapılan, abdüksiyonla önerilen bir açıklamayı tümdengelimle ("elektrik kesikse ışıklar söner") sınamaktır.

::: warning En sade açıklama her zaman doğru açıklama değildir
Sadelik iyi bir başlangıç ölçütüdür ama bir garanti değildir. Gerçek dünyada bazen gerçekten iki ayrı şey aynı anda bozulur. Yukarıdaki ikinci sonuç da tam olarak böyle bir durumdur. Sadelik ilkesi size "önce tek nedeni ara" der; "her zaman tek neden vardır" demez.
:::

::: tip Akılda tutun
Bir açıklama, gözlenenleri açıklamalı ve yanlış olduğu bilinen hiçbir şeyi öngörmemelidir. En sade böyle açıklamayla başlayın.
:::

## Abdüksiyon döngüsü

Gerçek bir teşhis tek adımda bitmez. Abdüksiyon, öteki akıl yürütme türleriyle birlikte bir döngü içinde çalışır:

<AiAbductionCycleDiagram />

1. **Gözlem:** Bir şey beklendiği gibi değil. Araba çalışmıyor.
2. **Açıklama öner (abdüksiyon):** Gözlemi açıklayabilecek adayları listeleyin ve sıralayın.
3. **Sonuçlarını çıkar (tümdengelim):** En iyi aday doğruysa başka neyi görmeniz gerekir? "Akü bitmişse farlar da yanmaz."
4. **Sına:** Bu öngörüyü kontrol edin. Farları yakmayı deneyin.
5. **Güncelle:** Sonuç öngörüye uyuyorsa açıklama güçlenir. Uymuyorsa zayıflar ya da elenir. Yeni gözlemle 2. adıma dönün.

Döngünün her turunda yeni bir gözlem eklenir ve aday listesi daralır. Bilim insanları, doktorlar, tamirciler ve yazılımcılar bu döngüyü bazen farkında bile olmadan uygular.

::: tip Akılda tutun
Abdüksiyon aday üretir, tümdengelim adayın öngörüsünü çıkarır, gözlem öngörüyü sınar. Bu döngü, doğru açıklamaya adım adım yaklaştırır.
:::

## Yapay zekada abdüksiyon

Bir yapay zeka sistemi "bu neden oldu?" sorusunu cevaplaması gerektiğinde abdüksiyon kullanır.

### Tıbbi teşhis

Tıbbi teşhis, abdüksiyonun en bilinen örneğidir. Hekim belirtileri gözlemler ve onları en iyi açıklayan hastalığı arar. Yapay zekanın ilk teşhis sistemleri de bu düşünceyi taklit etmeye çalıştı.

- **INTERNIST-I.** Pittsburgh Üniversitesi'nde Harry Pople ve dahiliye uzmanı Jack D. Myers tarafından geliştirildi. İlk sürümü 1974'te tamamlandı. Sistem, hastalık profillerinden yararlanarak aday teşhisleri sıralar, karar veremediğinde ek soru sorar ya da test önerirdi. 1982'deki bazı raporlara göre dahiliyedeki olası teşhislerin yaklaşık %70–80'ini kapsıyordu.
- **MYCIN.** Kan enfeksiyonlarına neden olan bakterileri tahmin etmeye çalışan, kurallarla çalışan bir sistemdi. [Uzman sistemler](./expert-systems) sayfasında anlatılır.

Bugün tıbbi görüntülerde hastalık arayan sistemler daha çok makine öğrenmesine, yani [tümevarıma](./inductive-reasoning) dayanır. Ama "bu görüntüdeki bulguyu en iyi hangi hastalık açıklar?" sorusu yine abdüktif bir sorudur.

::: danger Teşhis sistemi hekimin yerine geçmemeli
En iyi açıklama yanlış çıkabilir. Teşhis destek sistemi listenin başına yaygın bir hastalığı koyup nadir ama ölümcül bir hastalığı alt sıralara itebilir. Hekim de sistemin önerisine fazla güvenip başka olasılıkları düşünmeyi bırakabilir. İnsanların otomatik sistemlerin önerilerine gereğinden fazla güvenmesine **otomasyon yanlılığı** (**automation bias**) denir. Tıbbi kararlarda sistemin önerisi her zaman bir aday olarak görülmeli, son karar ve sorumluluk bir uzmanda kalmalıdır. Sistem, önerisinin hangi gözlemlere dayandığını gösterebilmelidir. Bu konu [açıklanabilir yapay zeka](./explainable-ai) sayfasında ele alınır.
:::

### Arıza teşhisi

Bir uçak motorunda, bir fabrika hattında ya da bir elektrik şebekesinde bir şey ters gittiğinde, sistem sensörlerden gelen anormal değerleri açıklayan arızayı arar. Bu, yukarıdaki ev arızası örneğinin büyük ölçekli halidir. Yapay zekanın abdüksiyonu en doğrudan kullandığı alan, sistemlerdeki arızaların otomatik olarak teşhis edilmesidir.

### Hata ayıklama

Bir program yanlış sonuç verdiğinde yazılımcı abdüksiyon yapar. "Bu hata nereden gelmiş olabilir?" diye düşünür, birkaç aday belirler ve en olasısını sınar. Yazılımcıların çok kullandığı bir ilke, son değişikliğe bakmaktır: dün çalışan program bugün çalışmıyorsa, en iyi açıklama büyük olasılıkla aradaki değişikliktedir. Yazılım test araçlarındaki otomatik hata yeri bulma (**fault localization**) yöntemleri de başarısız testleri en iyi açıklayan kod satırlarını sıralamaya çalışır.

### Dil anlama ve plan tanıma

"Ali şemsiyesini aldı" cümlesini okuyan biri, Ali'nin yağmur beklediğini düşünür. Cümlede bu yazmaz; okuyucu onu, cümleyi en iyi açıklayan durum olarak çıkarır. Doğal dil anlama sistemleri bu tür boşlukları doldurmak için abdüksiyondan yararlanabilir. Benzer biçimde **plan tanıma** (**plan recognition**) sistemleri, bir kişinin gözlenen eylemlerinden onun amacını tahmin eder: mutfağa gidip su ısıtıcısını açan biri büyük olasılıkla çay ya da kahve yapacaktır. Bu fikir [hedef tabanlı ajanlar](./goal-based-agents) ile de ilişkilidir.

::: tip Akılda tutun
Yapay zekada abdüksiyon, "neden?" sorusunun sorulduğu her yerdedir: teşhis, arıza bulma, hata ayıklama ve başkalarının niyetini anlama.
:::

## Abdüksiyonun sınırları

Abdüksiyon güçlü ama kırılgandır. Üç zayıf noktası vardır.

**1. Doğru açıklama aday listesinde olmayabilir.** Abdüksiyon, yalnızca düşündüğünüz açıklamalar arasından seçim yapar. Gerçek neden aklınıza hiç gelmediyse, en iyi aday bile yanlıştır. Bilgisayar programları için de aynısı geçerlidir: program yalnızca bilgi tabanındaki nedenleri değerlendirebilir.

**2. Olasılıklar yanlış olabilir.** Sıralama, önsel olasılıklara ve olabilirliklere dayanır. Bu sayılar yanlışsa ya da eski verilerden geliyorsa sıralama da yanlış olur. Yukarıdaki araba örneğindeki sayıları değiştirirseniz sonuç da değişir.

**3. İlk açıklamaya erken bağlanmak.** İnsanlar ilk akla gelen açıklamaya bağlanıp ona uymayan gözlemleri görmezden gelme eğilimindedir. İyi bir abdüksiyon, birden çok adayı bir süre açık tutar ve her yeni gözlemle sıralamayı yeniden yapar.

::: warning Sherlock Holmes'un "tümdengelimleri" aslında abdüksiyondur
Sherlock Holmes öykülerinde Holmes, bir adamın bronzluğuna, duruşuna ve yaralı koluna bakıp onun Afganistan'daki savaştan döndüğünü söyler. Holmes bunu "tümdengelim" diye anar. Ama bu çıkarım kesin değildir: aynı belirtilerin başka açıklamaları da olabilir. Gözlemlerden en iyi açıklamaya gittiği için, mantıktaki adıyla bir abdüksiyondur. Öykülerde Holmes hep haklı çıkar; gerçek hayatta en iyi açıklama bile yanlış çıkabilir.
:::

## Tümdengelim ve tümevarımla karşılaştırma

Üç akıl yürütme türünü abdüksiyonun gözünden bir kez daha karşılaştıralım:

| | Tümdengelim | Tümevarım | **Abdüksiyon** |
| --- | --- | --- | --- |
| Bilinenler | Kural ve vaka | Vaka ve sonuç | **Kural ve sonuç** |
| Çıkarılan | Sonuç | Genel kural | **Vaka, yani neden** |
| Yönü | Kuraldan tek tek durumlara | Örneklerden genel kurala | **Gözlemden onu açıklayan nedene** |
| Sonuç | Öncüller doğruysa kesin | Olası; örnek arttıkça güçlenir | **Olası; en iyi aday yanlış çıkabilir** |
| Kaç gözlem? | Gözlem gerekmez | Çok sayıda örnek | **Çoğu zaman tek bir gözlem ya da olay** |
| Monoton mu? | Evet | Hayır | **Hayır** |
| Yapay zekada | Teorem ispatlayıcılar, kural tabanlı sistemler | Makine öğrenmesi | **Teşhis, arıza bulma, hata ayıklama** |

Abdüksiyon ile [tümevarım](./inductive-reasoning) en çok karıştırılan ikilidir. İkisi de kesin değildir, ikisi de yeni bilgi ekler. Fark şuradadır: tümevarım **çok sayıda örnekte tekrar eden bir örüntü** arar ("otobüs genellikle 8.17'de gelir"). Abdüksiyon ise **belirli bir olayın nedenini** arar ("bu sabah otobüs neden gecikti? Büyük olasılıkla yol çalışması yüzünden").

[Tümdengelim](./deductive-reasoning) ise abdüksiyonun ortağıdır. Abdüksiyon bir açıklama önerir. Tümdengelim, o açıklama doğruysa neyin görülmesi gerektiğini hesaplar. Gözlem bu öngörüyü sınar.

::: tip Akılda tutun
Tümevarım "genellikle ne olur?", abdüksiyon "bu neden oldu?", tümdengelim "bu doğruysa ne olmalı?" sorusunu cevaplar.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Abdüksiyon | Abduction | Bir gözlemden onu en iyi açıklayan nedene varan, sonucu olası olan çıkarım. |
| Geriye çıkarım | Retroduction | Peirce'ün abdüksiyon için kullandığı adlardan biri. |
| Açıklama | Explanation | Bir gözlemin neden gerçekleştiğini anlatan varsayım. |
| Kural, vaka, sonuç | Rule, case, result | Peirce'ün fasulye örneğindeki üç cümle. |
| Sonucu doğrulama | Affirming the consequent | `P → Q` ve `Q`'dan `P`'yi kesin sonuç olarak çıkarma hatası. |
| En iyi açıklamaya çıkarım | Inference to the best explanation (IBE) | Aday açıklamalar arasından en iyisini seçme. |
| Kapsam | Coverage | Açıklamanın gözlemlerin ne kadarını açıkladığı. |
| Sadelik | Simplicity, parsimony | Açıklamanın gereksiz varsayım içermemesi. |
| Önsel olasılık | Prior probability | Gözlemden önce bir açıklamanın olasılığı. |
| Olabilirlik | Likelihood | Açıklama doğruysa bir gözlemi görme olasılığı. |
| Normalleştirme | Normalization | Puanları toplamı 1 olan oranlara çevirme. |
| Arıza teşhisi | Fault diagnosis | Bir sistemdeki anormalliği açıklayan arızayı bulma. |
| Hata yeri bulma | Fault localization | Başarısız testleri açıklayan kod satırlarını sıralama. |
| Plan tanıma | Plan recognition | Gözlenen eylemlerden bir kişinin amacını tahmin etme. |
| Otomasyon yanlılığı | Automation bias | Otomatik sistemlerin önerilerine gereğinden fazla güvenme. |

## Özet

::: tip Özet
- Abdüksiyon, bir gözlemden onu en iyi açıklayan nedene varır. Sonuç kesin değildir; sınanacak bir varsayımdır.
- Peirce, 1878'deki fasulye örneğiyle üç türü ayırdı: tümdengelim kural ve vakadan sonucu, tümevarım vaka ve sonuçtan kuralı, abdüksiyon kural ve sonuçtan vakayı çıkarır.
- Biçimce sonucu doğrulamaya benzer. Sonucu kanıt değil, aday olarak sunmak onu meşru kılar.
- "En iyi" açıklama kapsam, sadelik, önsel olasılık, tutarlılık ve sınanabilirlik ölçütleriyle seçilir.
- Bilgisayar adayları önsel olasılık ile olabilirliklerin çarpımıyla puanlayıp sıralayabilir. Yeni gözlem sıralamayı değiştirir: abdüksiyon monoton değildir.
- Bütün gözlemleri açıklayan ve bilinen gerçeklerle çelişmeyen en küçük neden kümesi, sadeliği uygulamanın bir yoludur.
- Abdüksiyon aday üretir, tümdengelim öngörü çıkarır, gözlem sınar; bu döngü teşhisin özüdür.
- Yapay zekada tıbbi teşhis (INTERNIST-I, 1974), arıza teşhisi, hata ayıklama, dil anlama ve plan tanımada kullanılır.
- Doğru açıklama listede olmayabilir; olasılıklar yanlış olabilir; ilk açıklamaya erken bağlanmak tehlikelidir.
:::

## Kaynaklar

- [Stanford Encyclopedia of Philosophy: Abduction](https://plato.stanford.edu/entries/abduction/)
- [Wikipedia: Abductive reasoning](https://en.wikipedia.org/wiki/Abductive_reasoning)
- [Wikipedia: Internist-I](https://en.wikipedia.org/wiki/Internist-I)
- [Wikipedia: Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)
- [Python belgeleri: itertools.combinations](https://docs.python.org/3/library/itertools.html#itertools.combinations)
