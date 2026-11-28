---
title: Tepkisel ajanlar (Reactive Agents)
description: Tepkisel ajanın tanımı, koşul-eylem kuralları, iki kareli süpürge dünyası, basit refleks ajan ve Python'da benzetimi, kısmi gözlemlenebilirlik tuzağı, model tabanlı refleks ajan, iç durum ve geçiş modeli, değişen dünyada bilginin eskimesi, tepkisel ajanların güçlü ve zayıf yanları.
---

# Tepkisel ajanlar (Reactive Agents)

Tepkisel ajan (**reactive agent**), ne yapacağına o anda gördüğüne bakarak karar veren ajandır. İleriyi düşünmez, plan yapmaz. Bir algı gelir, bir kural çalışır, bir eylem çıkar. Bu sayfada en basit iki ajan türünü, basit refleks ajanı ve model tabanlı refleks ajanı tanıyacak ve ikisini de küçük bir süpürge robotu üzerinde Python ile çalıştıracaksınız. Aynı robot sonraki üç konuda adım adım daha akıllı hale gelecek.

::: info Bu konuda
- Tepkisel ajan nedir, koşul-eylem kuralı ne demektir?
- İki kareli süpürge dünyası: algılar, eylemler ve başarım ölçütü
- Basit refleks ajan: yapısı, Python kodu ve adım adım çalışması
- Ajanın yalnızca şimdiki algıya bakmasının bedeli: gidip gelme ve sonsuz döngü
- Model tabanlı refleks ajan: iç durum, "dünya nasıl değişir?" ve "eylemlerim ne yapar?" bilgisi
- Dünya kendi kendine değiştiğinde bilginin eskimesi
- Tepkisel ajanların nerede işe yaradığı ve nerede yetmediği
:::

## Tepkisel ajan nedir?

Elinizi sıcak bir sobaya değdirdiğinizde, "bu soba sıcak, yanabilirim, elimi çekmeliyim" diye düşünmezsiniz. Elinizi çekersiniz, düşünme sonra gelir. Bu davranışa refleks (**reflex**) denir. Refleksin üç özelliği vardır: hızlıdır, o anki uyarıya bağlıdır ve geçmişi ya da geleceği hesaba katmaz.

Yapay zekada bu fikre dayanan ajanlara tepkisel ajan ya da refleks ajan (**reflex agent**) denir. Bir ajanın ne olduğunu hatırlayalım. [Akıllı ajan](./intelligent-agents) konusunda gördüğünüz gibi ajan, ortamını algılayıcılarla (sensörlerle) algılayan ve eyleyicilerle ortamı etkileyen bir sistemdir. Ajanın her an aldığı girdiye algı (**percept**) denir. Ajan programı, algıyı alıp bir eylem (**action**) döndüren programdır.

Tepkisel ajanın programı, koşul-eylem kurallarından (**condition-action rules**) oluşur. Bir koşul-eylem kuralı şöyle okunur:

> Eğer *koşul* doğruysa, *eylemi* yap.

Örneğin bir oda termostatı için: "Eğer sıcaklık 20 derecenin altındaysa, kaloriferi aç." Bir oyun karakteri için: "Eğer oyuncu görüş alanındaysa, ona doğru koş." Bu kurallar, [Kural tabanlı sistemler](./rule-based-systems) konusunda gördüğünüz "eğer ... ise ..." kurallarının en sade halidir. Farkı şudur: kural tabanlı bir sistem kurallardan yeni olgular çıkarabilir, tepkisel ajan ise kuralı doğrudan bir eyleme bağlar.

::: tip Akılda tutun
Tepkisel ajan "Şu an ne görüyorum ve buna hangi kural uyuyor?" sorusunu sorar. "Bundan sonra ne olacak?" sorusunu sormaz.
:::

## Örnek dünya: iki kareli süpürge dünyası

Bu sayfadan başlayıp dört konu boyunca aynı robotu geliştireceğiz. Robotun ilk dünyası, yapay zeka ders kitaplarında sık kullanılan, olabildiğince küçük bir dünyadır: süpürge dünyası (**vacuum world**).

- Dünyada yan yana iki kare vardır: solda **A**, sağda **B**.
- Her kare **Kirli** ya da **Temiz** olabilir.
- Robot her an bu iki kareden birinde durur.

Robotun iki algılayıcısı vardır. Biri robotun hangi karede olduğunu, öteki bulunduğu karenin kirli olup olmadığını söyler. Bu yüzden her algı iki parçalıdır: `("A", "Kirli")` gibi. Robotun dört eylemi vardır:

| Eylem | Ne yapar? |
| --- | --- |
| `Em` | Bulunduğu kareyi temizler. |
| `Sağ` | B karesine geçer. B'deyse duvara dayanır ve yerinde kalır. |
| `Sol` | A karesine geçer. A'daysa yerinde kalır. |
| `Bekle` | Hiçbir şey yapmaz. |

Robotun ne kadar iyi çalıştığını ölçmek için bir başarım ölçütü (**performance measure**) gerekir. Başarım ölçütü, ajanın davranışını dışarıdan puanlayan kuraldır ve [Ajanlarda rasyonellik](./agent-rationality) konusunun merkezindedir. Bizim ölçütümüz şöyle olsun:

- Her adımın sonunda, temiz olan her kare için **+1** puan.
- Her `Sağ` ya da `Sol` hareketi için **−1** puan (hareket pil harcar).

Bu ölçüt iki şeyi birlikte ödüllendirir: kareleri çabuk temizlemeyi ve gereksiz yere dolaşmamayı.

## Basit refleks ajan

Basit refleks ajan (**simple reflex agent**), yalnızca **şimdiki algıya** bakar. Daha önce ne gördüğünü hatırlamaz. Kuralların koşulları da yalnızca şimdiki algıdan söz eder.

<AiSimpleReflexDiagram />

Şekli yukarıdan aşağı okuyun. Algılayıcılardan gelen algı, "dünya şu an nasıl?" sorusunun cevabı olur. Ajan bu cevaba uyan ilk kuralı bulur ve kuralın söylediği eylemi eyleyicilere gönderir. Kutu sayısı azdır, çünkü ajanın yaptığı iş de azdır.

### Kuralları yazmak

Süpürge robotu için üç kural yeterlidir:

1. Bulunduğun kare kirliyse, em.
2. A'daysan (ve kare temizse), sağa git.
3. B'deysen (ve kare temizse), sola git.

Bu kuralları Python'da bir fonksiyon olarak yazalım. Fonksiyon bir algı alır ve bir eylem döndürür. Bu, [akıllı ajan](./intelligent-agents) konusundaki ajan programı kavramının ta kendisidir.

```python
def basit_refleks_ajan(algi):
    konum, durum = algi          # algıyı iki parçaya ayır
    if durum == "Kirli":         # kural 1: kare kirliyse
        return "Em"
    elif konum == "A":           # kural 2: A'daysan ve temizse
        return "Sağ"
    else:                        # kural 3: B'deysen ve temizse
        return "Sol"

print(basit_refleks_ajan(("A", "Kirli")))  # → Em
print(basit_refleks_ajan(("A", "Temiz")))  # → Sağ
print(basit_refleks_ajan(("B", "Temiz")))  # → Sol
```

`konum, durum = algi` satırı, iki parçalı algıyı iki ayrı değişkene açar. Sonra kurallar yukarıdan aşağı denenir. Kural sırası önemlidir. `("A", "Kirli")` algısında robot hem kirli bir karededir (kural 1) hem de A'dadır (kural 2). Kural 1 önce denendiği için robot önce emer. Kirli bir karenin üzerinden geçip gitmek, bu dünyada açıkça kötü bir davranış olurdu.

### Kuralları veri olarak tutmak

Kuralları `if` zinciri yerine bir listeye koymak, ajanın programını kurallardan ayırır. Böylece kural eklemek ya da sırasını değiştirmek, fonksiyonun gövdesine dokunmadan yapılabilir:

```python
kurallar = [
    (lambda konum, durum: durum == "Kirli", "Em"),
    (lambda konum, durum: konum == "A",     "Sağ"),
    (lambda konum, durum: konum == "B",     "Sol"),
]

def kural_tabanli_ajan(algi):
    konum, durum = algi
    for kosul, eylem in kurallar:        # kuralları yukarıdan aşağı dene
        if kosul(konum, durum):          # koşulu ilk tutan kural kazanır
            return eylem

print(kural_tabanli_ajan(("B", "Kirli")))  # → Em
print(kural_tabanli_ajan(("B", "Temiz")))  # → Sol
```

Listedeki her öğe bir `(koşul, eylem)` çiftidir. `lambda`, Python'da tek satırlık, adsız bir fonksiyon yazmanın yoludur: `lambda konum, durum: durum == "Kirli"`, iki girdi alıp `True` ya da `False` döndüren küçük bir fonksiyondur. Ajan listeyi baştan sona gezer ve koşulu tutan ilk kuralın eylemini döndürür.

Birden çok kuralın aynı anda tutması durumuna çatışma (**conflict**) denir. Burada çatışmayı "ilk yazılan kazanır" diye çözdük. [Kural tabanlı sistemler](./rule-based-systems) konusunda bu sorunun başka çözüm yollarını, örneğin en özel kuralı seçmeyi görebilirsiniz.

::: tip Akılda tutun
Basit refleks ajanın bütün zekası kural listesindedir. Kurallar iyiyse ajan iyi çalışır. Kurallar bir durumu öngörmemişse ajanın o durumda yapabileceği hiçbir şey yoktur.
:::

### Ajanı dünyada çalıştırmak

Bir ajanın gerçekten ne yaptığını görmek için onu bir ortamda çalıştırmak gerekir. Aşağıdaki `calistir` fonksiyonu küçük bir benzetimdir (**simulation**). Her adımda ortamdan algıyı okur, ajana verir, ajanın döndürdüğü eylemi ortama uygular ve başarım ölçütüne göre puanı günceller.

```python
def calistir(ajan, ortam, konum, adim_sayisi):
    puan = 0
    for adim in range(1, adim_sayisi + 1):
        algi = (konum, ortam[konum])           # algılayıcılar: neredeyim, kare nasıl?
        eylem = ajan(algi)                     # ajan programı karar verir
        if eylem == "Em":                      # eyleyiciler ortamı değiştirir
            ortam[konum] = "Temiz"
        elif eylem == "Sağ":
            konum = "B"
        elif eylem == "Sol":
            konum = "A"
        temiz = sum(1 for d in ortam.values() if d == "Temiz")
        hareket = 1 if eylem in ("Sağ", "Sol") else 0
        puan += temiz - hareket                # başarım ölçütü
        print(adim, algi, eylem, puan)
    return puan

calistir(basit_refleks_ajan, {"A": "Kirli", "B": "Kirli"}, "A", 8)
```

`ortam` bir sözlüktür (**dictionary**): her kare adını o karenin durumuna bağlar. `konum` robotun nerede olduğunu tutar. Ajan bu ikisini doğrudan göremez; yalnızca `algi` demetini (**tuple**) alır. Ajan ile ortam arasındaki bu ayrım önemlidir: ortam dünyanın gerçeğini bilir, ajan ise yalnızca algılayıcılarının söylediğini bilir.

Çıktı:

```text
1 ('A', 'Kirli') Em 1
2 ('A', 'Temiz') Sağ 1
3 ('B', 'Kirli') Em 3
4 ('B', 'Temiz') Sol 4
5 ('A', 'Temiz') Sağ 5
6 ('B', 'Temiz') Sol 6
7 ('A', 'Temiz') Sağ 7
8 ('B', 'Temiz') Sol 8
```

Adım adım ne olduğunu tabloda izleyelim:

| Adım | Algı | Kural | Eylem | Temiz kare | Hareket cezası | Puan |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | A, Kirli | 1 | Em | 1 | 0 | 1 |
| 2 | A, Temiz | 2 | Sağ | 1 | −1 | 1 |
| 3 | B, Kirli | 1 | Em | 2 | 0 | 3 |
| 4 | B, Temiz | 3 | Sol | 2 | −1 | 4 |
| 5 | A, Temiz | 2 | Sağ | 2 | −1 | 5 |
| 6 | B, Temiz | 3 | Sol | 2 | −1 | 6 |

<AiVacuumTraceDiagram />

İlk üç adımda ajan tam istediğimizi yapar: A'yı temizler, B'ye geçer, B'yi temizler. Dördüncü adımdan sonra iki kare de temizdir ve yapacak bir iş kalmamıştır. Ama ajan bunu bilemez. B'de temiz bir kare görür ve kural 3'ü uygular: sola git. A'da temiz bir kare görür ve kural 2'yi uygular: sağa git. Böylece sonsuza dek iki kare arasında gidip gelir ve her harekette bir puan kaybeder. İki kare de temizken beklemek her adımda 2 puan getirirdi; gidip gelmek yalnızca 1 puan getirir.

::: warning "Kurallar doğru, o halde ajan da doğru davranır" yanılgısı
Üç kuralın her biri tek başına mantıklıdır. Sorun kurallarda değil, ajanın bilgisindedir. "İki kare de temiz" bilgisi hiçbir anda tek bir algının içinde yer almaz; ancak iki ayrı algı birleştirilerek elde edilebilir. Basit refleks ajan algıları birleştiremediği için, ne kadar kural eklerseniz ekleyin bu durumu tanıyamaz.
:::

### Kısmen gözlemlenebilir ortam: sonsuz döngü

Basit refleks ajan, doğru kararın şimdiki algıdan çıkarılabildiği ortamlarda iyi çalışır. Bu tür ortamlara tamamen gözlemlenebilir (**fully observable**) ortam denir. Algılar dünyanın kararla ilgili bir kısmını göstermiyorsa ortam kısmen gözlemlenebilirdir (**partially observable**). Bu ayrım [Ajan ortamları](./agent-environments) konusunda ayrıntılı anlatılır.

Robotun konum algılayıcısının bozulduğunu düşünün. Artık algı yalnızca `"Kirli"` ya da `"Temiz"` sözcüğünden ibarettir. Robot hangi karede olduğunu bilmediği için temiz bir karede "sağa mı gitmeliyim, sola mı?" sorusunu cevaplayamaz. Ona sabit bir yön seçmekten başka çare kalmaz:

```python
def konumsuz_ajan(durum):          # algı yalnızca "Kirli" ya da "Temiz"
    if durum == "Kirli":
        return "Em"
    return "Sağ"                   # nerede olduğunu bilmediği için hep aynı yöne gider

ortam, konum = {"A": "Kirli", "B": "Temiz"}, "B"
for adim in range(1, 5):
    eylem = konumsuz_ajan(ortam[konum])
    if eylem == "Em":
        ortam[konum] = "Temiz"
    elif eylem == "Sağ":
        konum = "B"                # B'nin sağında duvar var: robot yerinde kalır
    print(adim, konum, eylem, ortam)
```

Çıktı:

```text
1 B Sağ {'A': 'Kirli', 'B': 'Temiz'}
2 B Sağ {'A': 'Kirli', 'B': 'Temiz'}
3 B Sağ {'A': 'Kirli', 'B': 'Temiz'}
4 B Sağ {'A': 'Kirli', 'B': 'Temiz'}
```

Robot B'de başlar ve B temizdir. Kural "sağa git" der, ama B'nin sağında duvar vardır. Robot yerinde kalır, aynı algıyı yine alır, aynı kuralı yine uygular. A karesi sonsuza dek kirli kalır. Döngüyü 4 adımda biz kestik; kesmeseydik program hiç durmayacaktı.

::: warning Aynı algı, aynı eylem: sonsuz döngü
Basit refleks ajan aynı algıya her zaman aynı eylemle cevap verir. Eylem ortamı değiştirmiyorsa algı da değişmez ve ajan bir döngüye kilitlenir. Ders kitaplarında önerilen bir kaçış yolu, eylemi bazen rastgele seçmektir: robot yazı tura atarak sağa ya da sola giderse er geç A'ya ulaşır. Rastgelelik döngüyü kırar, ama ajanı akıllı yapmaz. Asıl çözüm ajana hafıza vermektir.
:::

::: tip Akılda tutun
Basit refleks ajan ancak doğru kararın o anki algıdan okunabildiği yerde iyi çalışır. Kararın gerektirdiği bilgi algının dışındaysa, ajanın bir hafızaya ihtiyacı vardır.
:::

## Model tabanlı refleks ajan

Model tabanlı refleks ajan (**model-based reflex agent**), basit refleks ajana bir iç durum (**internal state**) ekler. İç durum, ajanın şu an göremediği şeyler hakkında hatırladığı ya da tahmin ettiği bilgidir. Süpürge robotu için iç durum "en son gördüğümde A ve B nasıldı?" sorusunun cevabıdır.

İç durumu güncel tutmak için ajanın iki tür bilgiye ihtiyacı vardır:

1. **Dünya kendi kendine nasıl değişir?** Robot bir kareden ayrıldığında o kare kendiliğinden kirlenebilir mi? Bir kedi odaya girip tüy dökebilir mi?
2. **Eylemlerim dünyayı nasıl değiştirir?** `Em` dersem bulunduğum kare temizlenir. `Sağ` dersem B'ye geçerim.

Bu iki bilgiye birlikte dünya modeli (**model of the world**) denir. İkinci türden bilgi, [Durum uzayı araması](./state-space-search) konusunda göreceğiniz geçiş modelinin (**transition model**) ta kendisidir: "Bu durumda bu eylemi yaparsam hangi duruma geçerim?"

<AiModelReflexDiagram />

Şekilde iç durum ile "dünya şu an nasıl?" kutusu arasındaki ok iki yönlüdür. Ajan her turda iç durumunu okur, şimdiki algıyla birleştirir ve sonucu yeni iç durum olarak geri yazar. Kurallar artık yalnızca algıya değil, bu birleşik tahmine bakar.

### Süpürge robotuna hafıza vermek

Ajanın iç durumu tutabilmesi için bir fonksiyon yetmez; çağrılar arasında bilgiyi saklayan bir yapı gerekir. Python'da bunun en düz yolu bir sınıftır (**class**). Aşağıdaki sınıfın `__init__` metodu, ajan oluşturulurken bir kez çalışır ve iç durumu kurar. `__call__` metodu ise ajanı bir fonksiyon gibi çağırabilmemizi sağlar: `ajan(algi)` yazınca `__call__` çalışır. Böylece bu ajanı, basit refleks ajanı çalıştıran `calistir` fonksiyonuna hiçbir değişiklik yapmadan verebiliriz.

```python
class ModelTabanliAjan:
    def __init__(self):
        self.bilinen = {"A": None, "B": None}    # iç durum: henüz hiçbir kareyi bilmiyor

    def __call__(self, algi):
        konum, durum = algi
        self.bilinen[konum] = durum              # 1. algıyla iç durumu güncelle
        diger = "B" if konum == "A" else "A"
        if durum == "Kirli":
            self.bilinen[konum] = "Temiz"        # 2. eylemin etkisini önceden işle
            return "Em"
        if self.bilinen[diger] == "Temiz":       # 3. iki kare de temiz biliniyorsa
            return "Bekle"
        return "Sağ" if konum == "A" else "Sol"

calistir(ModelTabanliAjan(), {"A": "Kirli", "B": "Kirli"}, "A", 8)
```

Kodun üç önemli satırı, dünya modelinin üç parçasına karşılık gelir:

1. `self.bilinen[konum] = durum`: Ajan gördüğünü hafızasına yazar. Algı, iç durumu düzeltir.
2. `self.bilinen[konum] = "Temiz"`: Ajan emmeden önce, emmenin sonucunu hafızasına işler. Bu, "eylemlerim ne yapar?" bilgisidir: `Em` kareyi temizler.
3. `if self.bilinen[diger] == "Temiz"`: Ajan göremediği kare hakkında karar verir. Bu kuralın koşulu tek bir algıdan değil, iç durumdan okunur.

`None`, Python'da "değer yok" anlamına gelir. Başlangıçta ajan iki kare hakkında da bir şey bilmez; bu yüzden ilk kez B'yi görmeden "iki kare de temiz" sonucuna varmaz.

Çıktı:

```text
1 ('A', 'Kirli') Em 1
2 ('A', 'Temiz') Sağ 1
3 ('B', 'Kirli') Em 3
4 ('B', 'Temiz') Bekle 5
5 ('B', 'Temiz') Bekle 7
6 ('B', 'Temiz') Bekle 9
7 ('B', 'Temiz') Bekle 11
8 ('B', 'Temiz') Bekle 13
```

İlk üç adım basit refleks ajanla aynıdır. Fark dördüncü adımda başlar. Ajan B'de temiz bir kare görür; hafızasında A da "Temiz" olarak durmaktadır. Kural 3 tutar ve ajan `Bekle` der. Artık her adımda iki temiz kare için 2 puan alır ve hiç hareket cezası ödemez.

| Ajan | 8 adım sonunda puan | İş bitince ne yapar? |
| --- | --- | --- |
| Basit refleks | 8 | İki kare arasında gidip gelir. |
| Model tabanlı refleks | 13 | Bekler. |

::: tip Akılda tutun
İç durum, ajanın tek bir algıda bulunmayan bilgiyi birleştirmesini sağlar. Model tabanlı ajan "şimdi ne görüyorum?" ile "daha önce ne gördüm, o zamandan beri ne değişmiş olabilir?" sorularını birlikte cevaplar.
:::

### Dünya değişince: bilginin eskimesi

Model tabanlı ajan, modeli doğru olduğu sürece iyi çalışır. Yukarıdaki ajanın modelinde gizli bir varsayım vardır: "Temizlediğim kare temiz kalır." Gerçek bir evde bu doğru değildir. Biri ayakkabısıyla içeri girer, kedi tüy döker, A karesi yeniden kirlenir.

Bunu görmek için `calistir` fonksiyonunu biraz değiştirelim. Yeni fonksiyon, `kirlenme` sözlüğünde verilen adımlarda bir kareyi kendiliğinden kirletir ve her satırda eylemden sonraki ortamı yazar:

```python
def calistir_kirlenen(ajan, ortam, konum, adim_sayisi, kirlenme):
    for adim in range(1, adim_sayisi + 1):
        if adim in kirlenme:                    # ortam kendi kendine değişir
            ortam[kirlenme[adim]] = "Kirli"
        algi = (konum, ortam[konum])
        eylem = ajan(algi)
        if eylem == "Em":
            ortam[konum] = "Temiz"
        elif eylem == "Sağ":
            konum = "B"
        elif eylem == "Sol":
            konum = "A"
        print(adim, algi, eylem, ortam)

calistir_kirlenen(ModelTabanliAjan(), {"A": "Kirli", "B": "Kirli"}, "A", 9, {5: "A"})
```

Çıktı:

```text
1 ('A', 'Kirli') Em {'A': 'Temiz', 'B': 'Kirli'}
2 ('A', 'Temiz') Sağ {'A': 'Temiz', 'B': 'Kirli'}
3 ('B', 'Kirli') Em {'A': 'Temiz', 'B': 'Temiz'}
4 ('B', 'Temiz') Bekle {'A': 'Temiz', 'B': 'Temiz'}
5 ('B', 'Temiz') Bekle {'A': 'Kirli', 'B': 'Temiz'}
6 ('B', 'Temiz') Bekle {'A': 'Kirli', 'B': 'Temiz'}
7 ('B', 'Temiz') Bekle {'A': 'Kirli', 'B': 'Temiz'}
8 ('B', 'Temiz') Bekle {'A': 'Kirli', 'B': 'Temiz'}
9 ('B', 'Temiz') Bekle {'A': 'Kirli', 'B': 'Temiz'}
```

Beşinci adımda A yeniden kirlenir. Ajan B'de beklediği için bunu göremez. Hafızasında A hala "Temiz" yazar ve ajan bu eski bilgiye güvenerek beklemeyi sürdürür. A sonsuza dek kirli kalır.

Ajanın modeline "dünya nasıl değişir?" bilgisini eklememiz gerekir. En basit hali şudur: bir kare hakkındaki bilgi, o kare uzun süre görülmezse eskir. Aşağıdaki ajan her karenin bilgisinin kaç adım önce alındığını sayar. Bilgi `sabir` adımdan daha eskiyse ona güvenmeyi bırakır ve gidip bakar:

```python
class UnutanAjan:
    def __init__(self, sabir=3):
        self.bilinen = {"A": None, "B": None}
        self.yas = {"A": 0, "B": 0}             # her bilgi kaç adım önce alındı?
        self.sabir = sabir                      # kaç adım sonra bilgiye güvenmeyi bırakır?

    def __call__(self, algi):
        konum, durum = algi
        diger = "B" if konum == "A" else "A"
        self.yas[diger] += 1                    # görmediğim karenin bilgisi eskiyor
        self.bilinen[konum], self.yas[konum] = durum, 0
        if self.yas[diger] > self.sabir:        # dünya değişmiş olabilir: bilgiyi sil
            self.bilinen[diger] = None
        if durum == "Kirli":
            self.bilinen[konum] = "Temiz"
            return "Em"
        if self.bilinen[diger] == "Temiz":
            return "Bekle"
        return "Sağ" if konum == "A" else "Sol"

calistir_kirlenen(UnutanAjan(), {"A": "Kirli", "B": "Kirli"}, "A", 9, {5: "A"})
```

Çıktı:

```text
1 ('A', 'Kirli') Em {'A': 'Temiz', 'B': 'Kirli'}
2 ('A', 'Temiz') Sağ {'A': 'Temiz', 'B': 'Kirli'}
3 ('B', 'Kirli') Em {'A': 'Temiz', 'B': 'Temiz'}
4 ('B', 'Temiz') Bekle {'A': 'Temiz', 'B': 'Temiz'}
5 ('B', 'Temiz') Bekle {'A': 'Kirli', 'B': 'Temiz'}
6 ('B', 'Temiz') Sol {'A': 'Kirli', 'B': 'Temiz'}
7 ('A', 'Kirli') Em {'A': 'Temiz', 'B': 'Temiz'}
8 ('A', 'Temiz') Bekle {'A': 'Temiz', 'B': 'Temiz'}
9 ('A', 'Temiz') Bekle {'A': 'Temiz', 'B': 'Temiz'}
```

A'nın bilgisinin yaşını izleyelim. Ajan A'yı en son 2. adımda görmüştür. 3., 4. ve 5. adımlarda yaş birer artar ve 3 olur. 6. adımda yaş 4 olur, yani `sabir` değeri olan 3'ü geçer. Ajan "A hakkındaki bilgim artık güvenilir değil" der, bilgiyi siler ve kontrol için sola gider. 7. adımda A'yı kirli bulur ve temizler. Sonra yeniden bekler.

`sabir` değeri bir tasarım kararıdır. Küçük seçerseniz robot sık sık boşuna gidip bakar ve hareket cezası öder. Büyük seçerseniz kir uzun süre fark edilmez. En iyi değer, kirin ne sıklıkla oluştuğuna bağlıdır. Ajan bu sıklığı kendisi öğrenebilseydi değeri de kendisi ayarlayabilirdi; bunu [Öğrenen ajanlar](./learning-agents) konusunda yapacağız.

::: warning Model, gerçeğin kendisi değildir
İç durum ajanın dünya hakkındaki **inancıdır**, dünyanın kendisi değil. Ortam ajanın görmediği yerde değişebilir. Modeli, gözlemlerle düzeltilmeyecek kadar kendinden emin bir ajan, eski ve yanlış bilgiyle kararlı biçimde yanlış davranır. İyi bir model, ne zaman yanılabileceğini de hesaba katar.
:::

::: tip Akılda tutun
Model tabanlı ajanın modeli iki soruyu cevaplar: "Eylemlerim ne yapar?" ve "Ben bakmazken dünya nasıl değişir?" İkinci soruyu atlayan ajan, değişen bir dünyada eski bilgiye takılır.
:::

## Tepkisel ajanlar ne zaman yeter?

Tepkisel ajanlar küçümsenecek bir şey değildir. Çok sayıda gerçek sistem, özünde bir refleks ajandır:

- **Termostat**: Sıcaklık eşiğin altındaysa ısıtıcıyı açar, üstündeyse kapatır.
- **Çarpma algılayıcılı robot süpürge davranışı**: Tampon bir şeye değince geri çekil ve dön. Bu davranışın plan yapmaya ihtiyacı yoktur, hızlı olması yeter.
- **Oyunlardaki basit karakterler**: Oyuncu yakındaysa saldır, canın azsa kaç.
- **Basit e-posta filtreleri**: Konu satırında belirli bir sözcük varsa iletiyi bir klasöre taşı.

Bu örneklerin ortak yanı şudur: doğru eylem şimdiki algıdan (ya da kısa bir hafızadan) okunabilir ve hızlı tepki vermek, uzun düşünmekten daha değerlidir.

| | Basit refleks ajan | Model tabanlı refleks ajan |
| --- | --- | --- |
| Neye bakar? | Yalnızca şimdiki algıya | Şimdiki algıya ve iç duruma |
| Hafıza | Yok | Var |
| Bilmesi gereken | Kurallar | Kurallar, eylemlerin etkisi, dünyanın değişimi |
| Uygun ortam | Tamamen gözlemlenebilir | Kısmen gözlemlenebilir de olabilir |
| Tipik hata | Gidip gelme, sonsuz döngü | Eskimiş ya da yanlış modele güvenme |
| Hız | Çok hızlı | Hızlı |

### Tepkisel ajanın yetmediği yer

Her iki ajan da bir şeyi yapamaz: **ileriye bakmak**. Kurallar "şu an ne yapmalıyım?" sorusunu cevaplar, ama "bu eylemi yaparsam iki adım sonra nerede olurum?" sorusunu sormaz. İki kareli dünyada bu bir sorun değildir, çünkü her eylemin sonucu hemen görülür.

Robotu duvarları olan büyük bir eve taşıdığınızı düşünün. Şarj istasyonu bir duvarın arkasındadır. "Şarj istasyonuna yaklaştıran yöne git" kuralı robotu duvarın önüne getirir ve orada bırakır, çünkü duvarı dolaşmak için bir süre istasyondan **uzaklaşmak** gerekir. Hiçbir koşul-eylem kuralı, bu "önce uzaklaş, sonra yaklaş" kararını tek bir algıdan çıkaramaz. Bunun için ajanın bir hedefi olmalı ve eylem dizilerini kafasında deneyebilmelidir. Bir sonraki konu [Hedef tabanlı ajanlar](./goal-based-agents) tam olarak bu adımı atar.

Tepkisel ajanların bir mimari olarak tarihine ve Rodney Brooks'un plan yapmayan robotlarına [Ajan mimarileri](./agent-architectures) konusunda değineceğiz. Orada tepkisel katmanların, plan yapan katmanlarla nasıl birleştirildiğini de göreceksiniz.

::: tip Akılda tutun
Tepkisel ajan hızlı ve basittir, ama ileriye bakamaz. Doğru eylem birkaç adım sonrasını hesaplamayı gerektiriyorsa tepkisel ajan yetmez.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tepkisel ajan | Reactive agent | Eylemini o anki algıya (ve en fazla kısa bir iç duruma) bakarak seçen ajan. |
| Refleks ajan | Reflex agent | Tepkisel ajanın ders kitaplarındaki adı. |
| Koşul-eylem kuralı | Condition-action rule | "Koşul doğruysa şu eylemi yap" biçimindeki kural. |
| Basit refleks ajan | Simple reflex agent | Yalnızca şimdiki algıya bakan, hafızası olmayan ajan. |
| Model tabanlı refleks ajan | Model-based reflex agent | İç durum tutan ve onu bir dünya modeliyle güncelleyen refleks ajan. |
| İç durum | Internal state | Ajanın göremediği şeyler hakkında hatırladığı ya da tahmin ettiği bilgi. |
| Dünya modeli | Model of the world | Dünyanın kendi kendine ve ajanın eylemleriyle nasıl değiştiğine dair bilgi. |
| Geçiş modeli | Transition model | Bir durumda bir eylem yapılınca hangi duruma geçileceğini söyleyen bilgi. |
| Süpürge dünyası | Vacuum world | İki kare ve bir süpürge robotundan oluşan küçük örnek ortam. |
| Tamamen gözlemlenebilir | Fully observable | Algıların, karar için gereken her şeyi gösterdiği ortam. |
| Kısmen gözlemlenebilir | Partially observable | Kararla ilgili bilginin bir kısmının algıda bulunmadığı ortam. |
| Çatışma | Conflict | Birden çok kuralın koşulunun aynı anda tutması. |
| Benzetim | Simulation | Ajanı gerçek dünya yerine bir program içinde çalıştırma. |

## Özet

::: tip Özet
- Tepkisel ajan, eylemini koşul-eylem kurallarıyla o anki algıdan seçer. Plan yapmaz, ileriye bakmaz.
- Basit refleks ajan yalnızca şimdiki algıya bakar. İki kareli süpürge dünyasında kareleri temizler, ama iş bitince iki kare arasında gidip gelir; 8 adımda 8 puan alır.
- Algı karar için gereken bilgiyi içermiyorsa (kısmen gözlemlenebilir ortam), basit refleks ajan aynı algıya aynı eylemi verip sonsuz döngüye girebilir.
- Model tabanlı refleks ajan bir iç durum tutar. İç durumu, "eylemlerim ne yapar?" ve "dünya nasıl değişir?" bilgisiyle günceller. Aynı dünyada iş bitince bekler ve 8 adımda 13 puan alır.
- İç durum bir inançtır. Dünya ajanın görmediği yerde değişebiliyorsa, modelin bilginin eskiyebileceğini hesaba katması gerekir.
- Tepkisel ajanlar hızlı ve basittir; termostat gibi pek çok gerçek sistem böyle çalışır. Ama birkaç adım ileriyi hesaplamayı gerektiren işlerde yetmezler. Bu sınır bizi hedef tabanlı ajanlara götürür.
:::

## Kaynaklar

- [Russell ve Norvig: Artificial Intelligence: A Modern Approach (kitabın resmi sitesi)](https://aima.cs.berkeley.edu/)
- [aima-python: kitaptaki algoritmaların Python uygulamaları](https://github.com/aimacode/aima-python)
- [Wikipedia: Intelligent agent](https://en.wikipedia.org/wiki/Intelligent_agent)
- [Python belgeleri: Classes](https://docs.python.org/3/tutorial/classes.html)
