---
title: Ajanlarda rasyonellik (Agent Rationality)
description: Doğru davranışın ölçüsü olarak başarım ölçütü ve nasıl seçileceği, rasyonelliğin tanımı ve dört dayanağı, rasyonel ile her şeyi bilen ajan farkı, bilgi toplama ve öğrenme, PEAS tanımı ve örnek tablolar, Herbert Simon'ın sınırlı rasyonelliği, yeterince iyiyi seçme (satisficing) ve sınırlı optimallik.
---

# Ajanlarda rasyonellik (Agent Rationality)

Bir ajanın "iyi" davrandığını nasıl anlarsınız? Robot süpürge evi bir saatte temizlediyse iyi mi iş çıkarmıştır, yoksa bunu yaparken bir vazoyu kırdıysa kötü mü? Hava durumu yüzde 30 yağmur dediği için şemsiyesiz çıkıp ıslanan biri hata mı yapmıştır? Yapay zeka bu sorulara **rasyonellik** kavramıyla cevap verir. Bu sayfada rasyonelliğin ne olduğunu, neden "her şeyi bilmek" anlamına gelmediğini, bir ajanın görevinin PEAS ile nasıl tarif edildiğini ve gerçek ajanların neden ancak "sınırlı" biçimde rasyonel olabildiğini göreceksiniz.

::: info Bu konuda
- Başarım ölçütü: bir ajanın davranışı neye göre değerlendirilir?
- Başarım ölçütünü yanlış seçmenin sonuçları ve Python'da bir örnek
- Rasyonelliğin tanımı ve dayandığı dört şey
- Rasyonel ajan ile her şeyi bilen ajan arasındaki fark, beklenen başarım hesabı
- Bilgi toplama, öğrenme ve özerklik
- PEAS tanımı ve farklı ajanlar için PEAS tabloları
- Herbert Simon'ın sınırlı rasyonelliği, yeterince iyiyi seçme ve sınırlı optimallik
:::

## Doğru davranış nedir?

[Akıllı ajanlar](./intelligent-agents) konusunda bir ajanın her adımda bir algı alıp bir eylem seçtiğini gördünüz. Ajan bir eylem dizisi yapar ve bu eylemler ortamı bir durumdan ötekine götürür. Yapay zekada bir ajanın davranışını değerlendirmenin temel yolu, **sonuçlarına** bakmaktır: Ajanın eylemleri ortamı istenen durumlara götürdüyse ajan iyi davranmıştır.

Ortamın vardığı durumların ne kadar "istenen" olduğunu ölçen ölçüte **başarım ölçütü** (**performance measure**) denir. Termostat için başarım ölçütü, odanın kaç dakika boyunca rahat sıcaklıkta kaldığı olabilir. Bir satranç programı için kazandığı oyunların oranı olabilir.

Başarım ölçütü hakkında iki önemli nokta vardır:

- **Ölçütü ajan değil, tasarımcı belirler.** Ajana "nasıl buldun?" diye sormayız. Bir ajan kendi davranışından her zaman memnun olduğunu söyleyebilir. Ölçüt dışarıdan, görevi tanımlayan kişi tarafından konur.
- **Ölçüt ajanın davranışını değil, ortamın durumunu değerlendirir.** "Robot sık sık süpürsün" demek yerine "ev temiz olsun" demek gerekir. Ajanın neyi nasıl yapacağını değil, ortamda neyin gerçekleşmesini istediğinizi ölçün.

### Yanlış ölçüt, yanlış davranış

İkinci kuralın neden önemli olduğunu bir örnekle görelim. Bir robot süpürge, "topladığı çöp miktarı" ile ödüllendirilsin. Kulağa makul geliyor. Ama böyle bir ölçütle en yüksek puanı alan robot, çöpü toplayıp yere döken ve sonra yeniden toplayan bir robot olur. Ölçüt robotun **davranışını** (toplamayı) ödüllendiriyor, ortamın **durumunu** (evin temizliğini) değil.

Aşağıdaki örnekte iki robotun bir günlük kaydı var. `titiz_robot` daha az çöp toplamış ama hiç dökmemiş. `aceleci_robot` daha çok toplamış ama yolda çok çöp dökmüş ve daha az enerji harcamış. İki farklı başarım ölçütüyle hangisinin daha iyi olduğuna bakalım:

```python
gunluk_kayit = {
    "titiz_robot": {"toplanan_cop": 40, "yere_dokulen": 0, "enerji": 90},
    "aceleci_robot": {"toplanan_cop": 55, "yere_dokulen": 30, "enerji": 60},
}

def olcut_1(k):
    return k["toplanan_cop"]                     # yalnızca toplananı say

def olcut_2(k):
    return k["toplanan_cop"] - k["yere_dokulen"] - k["enerji"] // 10

for olcut in [olcut_1, olcut_2]:
    puanlar = {ad: olcut(k) for ad, k in gunluk_kayit.items()}
    print(olcut.__name__, puanlar)
```

```text
olcut_1 {'titiz_robot': 40, 'aceleci_robot': 55}
olcut_2 {'titiz_robot': 31, 'aceleci_robot': 19}
```

`olcut_2`, toplanan çöpten yere dökülen çöpü ve harcanan enerjinin onda birini çıkarır. `//` tam sayı bölmesidir: `90 // 10` 9, `60 // 10` 6 verir. Yani titiz robot için 40 − 0 − 9 = 31, aceleci robot için 55 − 30 − 6 = 19.

Birinci ölçüte göre aceleci robot daha iyidir. İkinci ölçüte göre titiz robot açık ara öndedir. Robotlar aynı, yaptıkları aynı. Değişen tek şey, "iyi" kelimesini nasıl tanımladığımız. Bir ajan, kendisine verilen ölçütü en yükseğe çıkarmaya çalışacaksa, o ölçüt gerçekten istediğiniz şeyi anlatmalıdır.

::: warning Ölçüt hedef haline gelince
İngiliz iktisatçı Charles Goodhart'ın 1975'te para politikası üzerine yaptığı bir gözlemden türeyen ve bugün **Goodhart yasası** (**Goodhart's law**) diye bilinen ilke, antropolog Marilyn Strathern'in 1997'deki ifadesiyle şöyle özetlenir: "Bir ölçü hedef haline gelince, iyi bir ölçü olmaktan çıkar." Bir ajan bir ölçütü en yükseğe çıkarmak için ne kadar güçlüyse, ölçütün açıklarını bulma olasılığı da o kadar yüksektir. Ölçütünüzü yazdıktan sonra kendinize sorun: "Bu puanı alıp da istediğim şeyi yapmamanın bir yolu var mı?" Varsa, yeterince güçlü bir ajan o yolu bulacaktır.
:::

İstenen davranışı bir ölçüte doğru çevirme sorunu, güçlü yapay zeka sistemlerinde daha da önem kazanır. Bir sistemin hedeflerini insanların gerçekten istedikleriyle uyumlu hale getirme çalışmalarına **hizalama** (**alignment**) denir. Bu konunun etik boyutu [Yapay zeka etiği](./ethics) ve [Sorumlu yapay zeka](./responsible-ai) konularında ele alınır.

::: tip Akılda tutun
Başarım ölçütünü ajan değil tasarımcı belirler ve ölçüt ajanın ne yaptığını değil, ortamda ne olduğunu ölçmelidir. "Robot süpürsün" değil, "ev temiz olsun" deyin.
:::

## Rasyonelliğin tanımı

Başarım ölçütü elimizde olduğuna göre rasyonelliği tanımlayabiliriz. Bir ajanın belirli bir anda rasyonel davranıp davranmadığı dört şeye bağlıdır:

1. Başarıyı tanımlayan **başarım ölçütü**.
2. Ajanın ortam hakkında **önceden bildikleri**.
3. Ajanın **yapabileceği eylemler**.
4. Ajanın o ana kadarki **algı dizisi**.

AIMA (Russell ve Norvig'in *Artificial Intelligence: A Modern Approach* kitabı) rasyonel ajanı bu dört şeye dayanarak şöyle tanımlar:

> Olası her algı dizisi için **rasyonel bir ajan** (**rational agent**), algı dizisinin sağladığı kanıtlara ve sahip olduğu önceden bilgiye göre, başarım ölçütünü en yükseğe çıkarması **beklenen** eylemi seçer.

Bu tanımdaki her parça bir şeyi dışarıda bırakır. "Algı dizisinin sağladığı kanıtlar" ifadesi, ajanın görmediği bir şeyi bilmesini beklemediğimizi söyler. "Önceden bilgi" ifadesi, tasarımcının ajana verdiklerini hesaba kattığımızı söyler. "Beklenen" sözcüğü ise ajanın geleceği bilmesini beklemediğimizi söyler. Bu son nokta o kadar önemlidir ki ayrı bir bölümü hak eder.

::: tip Akılda tutun
Rasyonellik dört şeye göre ölçülür: başarım ölçütü, önceden bilgi, olası eylemler ve algı dizisi. Rasyonel ajan, bunların izin verdiği ölçüde en iyi sonucu **beklenen** eylemi seçer.
:::

## Rasyonel olmak her şeyi bilmek değildir

**Her şeyi bilen** (**omniscient**) bir ajan, eylemlerinin gerçek sonucunu önceden bilir ve ona göre davranır. Böyle bir ajan gerçekte var olamaz. Rasyonel ajan ise yalnızca **beklenen** sonuca göre karar verir.

Şemsiye örneğiyle somutlaştıralım. Sabah evden çıkarken iki seçeneğiniz var: şemsiye almak ya da almamak. Her seçeneğin, havanın yağmurlu ya da güneşli olmasına göre bir puanı var. Şemsiyesiz yağmura yakalanmak en kötü sonuçtur (0). Şemsiyeyi boşuna taşımak biraz can sıkıcıdır (6). Şemsiyesiz güneşli bir gün en iyisidir (10).

Bir eylemin **beklenen başarımı**, her olası sonucun puanının, o sonucun olasılığıyla çarpılıp toplanmasıdır. Yağmur olasılığı `p` ise şemsiye almanın beklenen başarımı `p × 8 + (1 − p) × 6` olur. Bunu iki farklı hava tahmini için hesaplayalım:

```python
sonuclar = {
    "semsiye_al": {"yagmur": 8, "gunes": 6},
    "semsiye_alma": {"yagmur": 0, "gunes": 10},
}

def beklenen_basarim(eylem, p_yagmur):
    s = sonuclar[eylem]
    return p_yagmur * s["yagmur"] + (1 - p_yagmur) * s["gunes"]

def rasyonel_secim(p_yagmur):
    return max(sonuclar, key=lambda e: beklenen_basarim(e, p_yagmur))

for p in [0.3, 0.6]:
    degerler = {e: round(beklenen_basarim(e, p), 2) for e in sonuclar}
    print(p, degerler, "→", rasyonel_secim(p))
```

```text
0.3 {'semsiye_al': 6.6, 'semsiye_alma': 7.0} → semsiye_alma
0.6 {'semsiye_al': 7.2, 'semsiye_alma': 4.0} → semsiye_al
```

`max(sonuclar, key=...)`, sözlüğün anahtarları arasında beklenen başarımı en yüksek olanı seçer. `lambda e: ...`, her eylem için beklenen başarımı hesaplayan tek satırlık adsız bir fonksiyondur. `round(..., 2)` sonucu iki ondalık basamağa yuvarlar.

Yağmur olasılığı %30 iken şemsiye almamak rasyoneldir: 0,3 × 0 + 0,7 × 10 = 7,0, şemsiye almanın beklenen başarımı olan 6,6'dan fazladır. Olasılık %60'a çıkınca karar değişir.

Şimdi şunu düşünün: tahmin %30 dediği için şemsiyesiz çıktınız ve yağmur yağdı. Islandınız. Hata mı yaptınız? **Hayır.** Elinizdeki bilgiyle en iyi beklenen sonucu veren seçimi yaptınız. Kötü bir **sonuç** aldınız, ama kötü bir **karar** vermediniz. Yağacağını bilseydiniz şemsiye alırdınız, ama bunu ancak her şeyi bilen bir ajan bilebilirdi.

<AiBoundedRationalityDiagram />

::: warning Kararı sonucuna göre yargılamayın
Bir kararı yalnızca sonucuna bakarak değerlendirmek yaygın bir hatadır. Belirsiz bir dünyada iyi kararlar bazen kötü sonuç verir, kötü kararlar da bazen şans eseri iyi sonuç verir. Kırmızı ışıkta geçip kaza yapmayan bir sürücü rasyonel davranmış olmaz. Bir ajanı değerlendirirken "kararı verdiği anda neyi biliyordu ve o bilgiyle ne yapması beklenirdi?" diye sorun.
:::

::: tip Akılda tutun
Rasyonellik **beklenen** başarımı, mükemmellik ise **gerçekleşen** başarımı en yükseğe çıkarır. Rasyonel ajan geleceği bilmek zorunda değildir. Elindeki bilgiyle en iyi tahmini yapmak zorundadır.
:::

## Bilgi toplama, öğrenme ve özerklik

Rasyonelliğin her şeyi bilmek olmaması, ajanın bilgisizliğini mazeret olarak kullanabileceği anlamına gelmez. Karşıdan karşıya geçmeden önce yola bakmayan biri, araba çarptığında "görmedim" diyemez. Bakmak, yani **bilgi toplamak** (**information gathering**), rasyonelliğin bir parçasıdır. Ucuz bir eylemle önemli bir belirsizliği giderebiliyorsanız, rasyonel olan önce o eylemi yapmaktır. Bir doktorun tahlil istemesi, bir robotun ilerlemeden önce çevresini taraması bu türden eylemlerdir.

Rasyonel bir ajan, bilgi toplamanın ötesinde **öğrenmelidir** de. Tasarımcının verdiği önceden bilgi eksik ya da yanlış olabilir. İyi bir ajan, kendi deneyimlerinden bu bilgiyi düzeltir. Bir ajan davranışında kendi algılarından çok tasarımcısının verdiği bilgiye dayanıyorsa, AIMA'nın deyişiyle o ajanın **özerkliği** (**autonomy**) eksiktir. Özerklik ve otonom sistemler [Otonom sistemler](./autonomous-systems) konusunda, öğrenen ajanların yapısı [Öğrenen ajanlar](./learning-agents) konusunda anlatılır.

::: tip Akılda tutun
Rasyonel ajan bilmediğini bilmezden gelmez: gerektiğinde önce bakar, sorar, ölçer. Zamanla da kendi deneyiminden öğrenerek tasarımcısının eksik bıraktığını tamamlar.
:::

## PEAS: görevi tarif etmek

Bir ajanın rasyonel olup olmadığını konuşabilmek için önce görevini tam olarak tarif etmek gerekir. AIMA bunun için dört başlıklı bir kalıp önerir. Başlıkların İngilizce baş harflerinden ötürü bu kalıba **PEAS** denir:

| Harf | İngilizce | Türkçe | Sorduğu soru |
| --- | --- | --- | --- |
| P | Performance measure | Başarım ölçütü | Ajanın başarısını ne ölçer? |
| E | Environment | Ortam | Ajan nerede, kimlerle, hangi koşullarda çalışır? |
| A | Actuators | Eyleyiciler | Ajan ortamı hangi araçlarla değiştirir? |
| S | Sensors | Algılayıcılar | Ajan ortamı hangi araçlarla algılar? |

AIMA'nın temel örneği otomatik bir taksidir:

<AiPeasDiagram />

Taksinin PEAS tanımında başarım ölçütünün birden çok parçası vardır ve bu parçalar birbiriyle çatışabilir. Hızlı varmak, güvenli ve konforlu olmakla çelişebilir. Bu yüzden başarım ölçütünü yazarken parçaların birbirine göre ne kadar önemli olduğuna da karar vermek gerekir. Birden çok ölçütü tek bir puanda birleştiren ajanlar [Fayda tabanlı ajanlar](./utility-based-agents) konusunda anlatılır.

### Başka ajanlar için PEAS

PEAS tanımı, ajan ne kadar farklı olursa olsun aynı dört soruyla yazılır:

| Ajan | Başarım ölçütü | Ortam | Eyleyiciler | Algılayıcılar |
| --- | --- | --- | --- | --- |
| Tıbbi teşhis sistemi | Doğru teşhis oranı, hastanın iyileşmesi, gereksiz tahlillerin azlığı, maliyet | Hasta, hastane, sağlık personeli | Soru sorma, tahlil isteme, teşhis ve tedavi önerisi ekranı | Belirtilerin girildiği arayüz, tahlil sonuçları, hasta kayıtları |
| Robot süpürge | Temizlenen alan, harcanan enerji, kırılan eşya sayısı, gürültü | Ev, mobilyalar, evcil hayvanlar, ev halkı | Tekerlek motorları, fırça, emme motoru | Kamera, çarpma sensörü, toz sensörü, uçurum sensörü |
| Spam filtresi | Yakalanan spam oranı, yanlışlıkla spam sayılan normal e-posta sayısı | E-posta kutusu, gönderenler, kullanıcı | E-postayı spam klasörüne taşıma, uyarı gösterme | E-postanın metni, başlıkları, eki, kullanıcının "spam değil" işaretleri |
| Satranç programı | Kazanılan, berabere kalınan ve kaybedilen oyunlar | Tahta, rakip, saat | Hamleyi ekrana yazma | Rakibin hamlesini alan arayüz |
| Dil öğrenme uygulaması | Öğrencinin sınav başarısı, uygulamada kalma süresi | Öğrenciler, ders içeriği, sınavlar | Alıştırma gösterme, düzeltme, öneri | Öğrencinin cevapları, yazdığı metin, ses kaydı |

Spam filtresi satırına dikkat edin. Başarım ölçütü iki parçalıdır: spam'ı yakalamak ve normal e-postayı spam saymamak. Yalnızca ilki ölçülseydi, her e-postayı spam sayan bir filtre kusursuz puan alırdı. İkinci parça, bu "kolay yolu" kapatır. Bu, başarım ölçütünün ortamın gerçekten istenen durumunu ölçmesi gerektiği kuralının bir uygulamasıdır.

Dil öğrenme uygulamasının satırı da bir uyarı taşır. "Uygulamada kalma süresi" ölçülebilir ve iş açısından caziptir, ama öğrenmenin kendisi değildir. Bu ölçüte ağırlık veren bir ajan, öğrencinin öğrenmesinden çok onu uygulamada tutmaya çalışabilir.

::: warning PEAS'ta en sık yapılan hata
PEAS yazarken başarım ölçütü satırına eylemleri yazmak yaygın bir hatadır: "sık sık fren yapmak", "çok tahlil istemek", "hızlı süpürmek". Bunlar ölçüt değil, ölçütü sağlamak için yapılabilecek eylemlerdir. Başarım ölçütü satırına her zaman ortamda gerçekleşmesini istediğiniz **sonuçları** yazın: "kaza olmaması", "doğru teşhis", "temiz ev".
:::

::: tip Akılda tutun
Bir ajanı tasarlamaya PEAS tablosuyla başlayın: başarıyı ne ölçer, ajan nerede çalışır, neyle eyler, neyle algılar? Ortamın özellikleri (gözlemlenebilirlik, belirlenimcilik ve ötekiler) [Ajan ortamları](./agent-environments) konusunda bu tablonun "E" sütununu ayrıntılandırır.
:::

## Sınırlı rasyonellik

Rasyonelliğin tanımı "başarım ölçütünü en yükseğe çıkarması beklenen eylemi seç" der. Ama bu eylemi bulmak için bütün seçenekleri ve onların bütün sonuçlarını hesaplamak gerekir. Satranç gibi kuralları kesin bir oyunda bile bu mümkün değildir: olası oyunların sayısı o kadar büyüktür ki hiçbir bilgisayar hepsini inceleyemez. Gerçek dünyadaki kararlar ise satrançtan çok daha karmaşıktır.

Bu sorunu ilk kez açıkça ortaya koyan kişi, Amerikalı bilim insanı **Herbert A. Simon**'dır (1916–2001). Simon, hem yapay zekanın kurucularından hem de modern karar kuramının öncülerindendir. Allen Newell ile birlikte 1975'te Turing Ödülü'nü, 1978'de de Nobel Ekonomi Ödülü'nü aldı.

İktisatçılar uzun süre insanı, bütün seçenekleri bilen ve her zaman en iyisini seçen mükemmel bir hesap makinesi gibi modellemişti. Simon 1955'te yayımladığı "A Behavioral Model of Rational Choice" makalesinde ve 1957'deki *Models of Man* kitabında bu varsayımı eleştirdi ve onun yerine **sınırlı rasyonellik** (**bounded rationality**) kavramını önerdi. Sınırlı rasyonellik şunu söyler: gerçek karar vericilerin bilgisi, zamanı ve hesap gücü sınırlıdır. Bu sınırlar içinde mükemmel seçimi yapmaları beklenemez.

### Yeterince iyiyi seçmek

Simon'a göre sınırlı bir karar verici en iyiyi aramak yerine **yeterince iyi** olanı arar. Simon bu davranışa 1956'daki "Rational Choice and the Structure of the Environment" makalesinde, İngilizcedeki *satisfy* (tatmin etmek) ve *suffice* (yetmek) sözcüklerini birleştirerek **satisficing** adını verdi. Türkçede "yeterince iyiyi seçme" diyebiliriz.

Yöntem basittir: önceden bir **istek düzeyi** (**aspiration level**) belirlersiniz, yani "şu kadarı bana yeter" dediğiniz bir eşik. Seçenekleri sırayla incelersiniz ve eşiği geçen ilk seçeneği alırsınız.

Ev arıyorsunuz diyelim. İlanları sırayla geziyor ve her daireye 100 üzerinden bir puan veriyorsunuz. Her daireyi gezmek bir gününüzü alıyor. İki stratejiyi karşılaştıralım:

```python
daireler = [61, 74, 58, 83, 90, 77, 69, 95, 72, 80]   # her dairenin puanı

def en_iyiyi_bul(secenekler):
    incelenen = len(secenekler)          # en iyiyi bilmek için hepsine bakmalı
    return max(secenekler), incelenen

def yeterince_iyi(secenekler, istek_duzeyi):
    for incelenen, puan in enumerate(secenekler, start=1):
        if puan >= istek_duzeyi:         # eşiği geçen ilk seçenekte dur
            return puan, incelenen
    return max(secenekler), len(secenekler)

print(en_iyiyi_bul(daireler))       # → (95, 10)
print(yeterince_iyi(daireler, 80))  # → (83, 4)
```

`en_iyiyi_bul`, en yüksek puanı bulabilmek için on dairenin hepsini gezmek zorundadır ve 95 puanlık daireyi bulur. `yeterince_iyi` ise istek düzeyi 80 iken dördüncü dairede (83 puan) durur. `enumerate(..., start=1)` her seçeneği 1'den başlayan sırasıyla birlikte verir. Hiçbir seçenek eşiği geçmezse fonksiyon en iyisini döndürür.

Yeterince iyiyi seçen strateji, puanda 12 eksik (83'e karşı 95) ama on yerine dört gün harcadı. Kararın maliyetini de hesaba kattığınızda hangisinin daha "rasyonel" olduğu artık açık değildir. Altı ek günün değeri 12 puandan fazlaysa, yeterince iyiyi seçmek daha iyi bir karardır. Gerçek hayatta en iyiyi garanti etmenin tek yolu bütün seçenekleri görmektir ve bu çoğu zaman mümkün değildir: yeni ilanlar sürekli eklenir.

### Makas benzetmesi

Simon, insan davranışının iki ağzı olan bir makas gibi şekillendiğini söyler. Ağızlardan biri karar vericinin hesap gücü ve bilişsel sınırları, öteki ortamın yapısıdır. Makasın nasıl kestiğini anlamak için tek bir ağza bakmak yetmez. Sınırlı bir zihin, ortamdaki düzenliliklerden (örneğin "pahalı semtlerde daireler genellikle daha bakımlıdır" gibi) yararlanarak, az hesapla iyi kararlar verebilir. Basit kurallarla hızlı karar vermenin işe yaradığı bu durumlar, yapay zekadaki **sezgisel fonksiyonların** (**heuristic**) da çıkış noktasıdır. Sezgisel aramayı [Sezgisel arama](./heuristic-search) konusunda göreceksiniz.

Simon'ın ardından psikologlar insan kararlarını ayrıntılı biçimde incelediler. Daniel Kahneman ile Amos Tversky 1970'lerden itibaren insanların olasılık yargılarında sistematik hatalar yaptığını gösterdiler. Gerd Gigerenzer ve çalışma arkadaşları ise 1990'ların sonundan itibaren, basit ve hızlı kuralların belirli ortamlarda karmaşık hesaplar kadar iyi, hatta onlardan daha iyi sonuç verebildiğini savundular. İki yaklaşım, sınırlı bir zihnin ne zaman yanıldığı ve ne zaman şaşırtıcı biçimde başarılı olduğu konusunda birbirini tamamlar.

### Yapay zekada sınırlı optimallik

Sınırlı rasyonellik yalnızca insanlar için değil, yapay ajanlar için de geçerlidir. Bir satranç programı da her hamle için sınırlı bir süreye sahiptir. Bir sürücüsüz araç, bir yaya için karar verirken saniyenin küçük bir kesrinden fazlasını harcayamaz. Mükemmel rasyonel bir ajan, eylemini hesaplarken zamanın geçtiğini hesaba katmaz. Gerçek bir ajan ise katmak zorundadır.

Stuart Russell ve Devika Subramanian, 1995'te *Journal of Artificial Intelligence Research* dergisinde yayımladıkları "Provably Bounded-Optimal Agents" makalesinde bu sorun için **sınırlı optimallik** (**bounded optimality**) kavramını önerdiler. Bu yaklaşımda soru "Hangi eylem en iyisidir?" değil, "Bu donanımda ve bu ortamda çalışabilecek programlar arasında hangi **program** en iyisidir?" sorusudur. Sınırlı optimal bir ajan her seferinde en iyi eylemi seçmeyebilir, ama elindeki hesap gücüyle yazılabilecek en iyi programı çalıştırır. Hızlı ama biraz kaba bir karar, mükemmel ama çok geç gelen bir karardan daha iyi olabilir.

::: warning Sınırlı rasyonellik "rastgele davranmak" demek değildir
Sınırlı rasyonellik, ajanın özensiz davranmasına izin vermez. Sınırlı rasyonel bir ajan, sınırlı zamanını ve hesap gücünü **en iyi biçimde kullanmaya** çalışır: önemli kararlara daha çok, önemsiz kararlara daha az zaman ayırır, işe yarayan kısa yolları kullanır, istek düzeyini duruma göre ayarlar. Sınırlar, iyi karar verme hedefini ortadan kaldırmaz. Yalnızca o hedefe nasıl ulaşılacağını değiştirir.
:::

::: tip Akılda tutun
Mükemmel rasyonellik sınırsız hesap gücü ister ve gerçek dünyada mümkün değildir. Herbert Simon'ın sınırlı rasyonelliği, gerçek karar vericilerin yeterince iyiyi seçtiğini söyler. Yapay zekada sınırlı optimallik, eldeki donanımla çalışabilecek en iyi ajan programını aramaktır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Başarım ölçütü | Performance measure | Ortamın vardığı durumların ne kadar istenen olduğunu ölçen ölçüt. |
| Rasyonellik | Rationality | Eldeki bilgiyle başarım ölçütünü en yükseğe çıkarması beklenen eylemi seçmek. |
| Rasyonel ajan | Rational agent | Her algı dizisi için beklenen başarımı en yüksek eylemi seçen ajan. |
| Her şeyi bilen | Omniscient | Eylemlerinin gerçek sonucunu önceden bilen (gerçekte var olamayan) ajan. |
| Beklenen başarım | Expected performance | Olası her sonucun puanının olasılığıyla çarpılıp toplanması. |
| Bilgi toplama | Information gathering | Belirsizliği azaltmak için yapılan eylemler: bakmak, sormak, ölçmek. |
| Özerklik | Autonomy | Ajanın tasarımcısının bilgisinden çok kendi algılarına ve deneyimine dayanması. |
| PEAS | Performance, Environment, Actuators, Sensors | Bir ajanın görevini tarif eden dört başlık. |
| Goodhart yasası | Goodhart's law | Bir ölçü hedef haline gelince iyi bir ölçü olmaktan çıkar ilkesi. |
| Hizalama | Alignment | Bir sistemin hedeflerini insanların gerçekten istedikleriyle uyumlu hale getirme çalışması. |
| Sınırlı rasyonellik | Bounded rationality | Bilgi, zaman ve hesap gücü sınırlı karar vericilerin rasyonelliği. |
| Yeterince iyiyi seçme | Satisficing | İstek düzeyini geçen ilk seçeneği kabul etme stratejisi. |
| İstek düzeyi | Aspiration level | "Bu kadarı yeter" denen eşik değer. |
| Sezgisel fonksiyon | Heuristic | Az hesapla iyi bir tahmin üreten kural ya da fonksiyon. |
| Sınırlı optimallik | Bounded optimality | Verilen donanım ve ortamda çalışabilecek en iyi ajan programı olma özelliği. |

## Özet

::: tip Özet
- Bir ajanın davranışı, ortamı götürdüğü durumlara bakılarak değerlendirilir. Bunu ölçen başarım ölçütünü tasarımcı belirler ve ölçüt ajanın ne yaptığını değil, ortamda ne olduğunu ölçmelidir.
- Yanlış seçilmiş bir başarım ölçütü, ajanı istenmeyen davranışlara iter. Bir ölçü hedef haline gelince iyi bir ölçü olmaktan çıkabilir (Goodhart yasası).
- Rasyonellik dört şeye göre ölçülür: başarım ölçütü, önceden bilgi, olası eylemler ve algı dizisi. Rasyonel ajan, beklenen başarımı en yüksek eylemi seçer.
- Rasyonel olmak her şeyi bilmek değildir. Kötü bir sonuç her zaman kötü bir karar anlamına gelmez. Ama rasyonel ajan gerektiğinde bilgi toplar ve deneyiminden öğrenir.
- PEAS (başarım ölçütü, ortam, eyleyiciler, algılayıcılar) bir ajanın görevini tarif eder. Başarım ölçütü satırına eylemler değil, istenen sonuçlar yazılır.
- Herbert Simon'ın sınırlı rasyonelliğine göre gerçek karar vericiler en iyiyi değil yeterince iyiyi seçer (satisficing). Yapay zekada sınırlı optimallik (Russell ve Subramanian, 1995) eldeki hesap gücüyle en iyi ajan programını arar.
:::

## Kaynaklar

- [Russell & Norvig: Artificial Intelligence: A Modern Approach, 4. baskı, içindekiler (2.2 Good Behavior: The Concept of Rationality)](https://aima.cs.berkeley.edu/contents.html)
- [Stanford Encyclopedia of Philosophy: Bounded Rationality](https://plato.stanford.edu/entries/bounded-rationality/)
- [Wikipedia: Satisficing](https://en.wikipedia.org/wiki/Satisficing)
- [Wikipedia: Herbert A. Simon](https://en.wikipedia.org/wiki/Herbert_A._Simon)
- [Wikipedia: Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law)
- [Russell & Subramanian (1995): Provably Bounded-Optimal Agents](https://arxiv.org/abs/cs/9505103)
