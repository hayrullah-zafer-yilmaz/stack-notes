---
title: Otonom sistemler (Autonomous Systems)
description: Otonominin tanımı, otomatik ve otonom sistem farkı, otonominin bir derece meselesi olması, SAE J3016 sürüş otomasyonu seviyeleri ve operasyonel tasarım alanı, genel otomasyon ölçekleri, insanın döngünün içinde, üstünde ve dışında olması ve otonom sistemlerin riskleri.
---

# Otonom sistemler (Autonomous Systems)

Bir çamaşır makinesi, programını seçtikten sonra yarım saat boyunca size hiçbir şey sormadan çalışır. Mars'taki bir keşif aracı da saatlerce kimseye danışmadan kayaların arasında yol bulur. İkisi de "insansız" çalışıyor gibi görünür, ama aralarında büyük bir fark vardır: biri önceden yazılmış adımları sırayla uygular, öteki karşısına çıkan beklenmedik durumlara kendi karar vererek uyum sağlar. Bu sayfada ikincisine, yani **otonom sistemlere** odaklanacak, otonominin nasıl ölçüldüğünü ve insanın bu sistemlerdeki yerini göreceksiniz.

::: info Bu konuda
- Otonominin tanımı ve otomatik sistemden farkı
- Otonominin neden bir derece meselesi olduğu
- Bir sisteme neden otonomi verilir?
- SAE J3016'nın altı sürüş otomasyonu seviyesi ve operasyonel tasarım alanı
- Genel otomasyon seviyesi ölçekleri
- İnsanın döngünün içinde, üstünde ve dışında olması
- Otonom sistemlerin riskleri: otomasyon önyargısı, devralma sorunu ve sorumluluk
:::

## Otonomi nedir?

"Otonom" sözcüğü Yunanca *autos* (kendi) ve *nomos* (yasa, kural) sözcüklerinden gelir. Kelime anlamı "kendi kuralını koyan" demektir. Türkçede aynı anlamda **özerklik** sözcüğü de kullanılır. Bu bölümde iki sözcüğü aynı anlamda kullanacağız.

[Akıllı ajanlar](./intelligent-agents) konusunda ajanı, ortamını algılayıp ona etki eden her şey olarak tanımlamıştık. **Otonom sistem** (**autonomous system**), bu tanıma bir şart ekler:

> Otonom sistem, bir insanın her adımda doğrudan müdahalesine gerek kalmadan, önceden tam olarak öngörülmemiş durumlarda da kendi algılarına dayanarak karar verip eyleyebilen sistemdir.

Bu tanımda iki parça önemlidir. Birincisi **müdahalesiz çalışma**dır: sistem her kararı bir insana sormaz. İkincisi **öngörülmemiş durumlara uyum**dur: sistem, tasarımcının tek tek düşünmediği durumlarda da makul bir şey yapar.

### Otomatik ile otonom arasındaki fark

Gündelik dilde "otomatik" ve "otonom" sözcükleri birbirinin yerine kullanılır. Teknik olarak ise farklı şeyler anlatırlar:

| | Otomatik sistem | Otonom sistem |
| --- | --- | --- |
| Nasıl çalışır? | Önceden yazılmış bir adım dizisini uygular | Algılarına bakarak her durumda yeniden karar verir |
| Beklenmedik durumda | Durur, hata verir ya da yanlış adımı uygular | Bir alternatif arar, uyum sağlamaya çalışır |
| Ortamı algılar mı? | Çok az ya da hiç | Sürekli |
| Örnek | Çamaşır makinesi programı, trafik ışığının sabit zamanlayıcısı | Mars keşif aracı, robot süpürge, sürücüsüz taksi |

Çamaşır makinesi, içine bir taş kaçsa da programını sürdürür. Bir robot süpürge ise önüne çıkan bir ayakkabıyı algılar ve etrafından dolaşır. İkisi de insansız çalışır, ama yalnızca ikincisi kendi algısına göre karar verir.

::: warning "İnsansız çalışıyor" demek "otonom" demek değildir
Bir sistemin başında kimsenin durmaması, onun otonom olduğunu göstermez. Sabit zamanlayıcıyla çalışan bir trafik ışığı da insansız çalışır, ama kavşakta ne olduğunu hiç algılamaz. Bir sistemin otonomisini anlamak için "kimse başında mı?" diye değil, "beklenmedik bir durumda ne yapıyor?" diye sorun.
:::

### Otonomi ve öğrenme

AIMA (Russell ve Norvig'in *Artificial Intelligence: A Modern Approach* kitabı) otonomiye ajan açısından bakar: bir ajan, davranışında kendi algılarından çok tasarımcısının önceden verdiği bilgiye dayanıyorsa, o ajanın **otonomisi eksiktir**. Kitabın verdiği örneklerden biri, *Sphex* cinsinden bir eşek arısıdır. Bilim yazarlarının sık anlattığı bu öyküye göre arı, felç ettiği avını yuvasının girişine bırakır, önce yuvanın içini kontrol eder, sonra avı içeri çeker. Arı yuvayı kontrol ederken av birkaç santim kaydırılırsa, arı avı yeniden girişe getirir ve yuvayı **baştan** kontrol eder. Bu döngü defalarca tekrarlanabilir. Öykünün biyolojik ayrıntıları bugün tartışmalıdır, ama anlattığı fikir açıktır: arının davranışı karmaşık görünür ama sabit bir programdır. Durum değiştiğinde program kendini değiştiremez.

Gerçek otonomi, ajanın önceden verilen bilginin eksik ya da yanlış kaldığı yerde kendi deneyiminden öğrenebilmesini gerektirir. Bir ajan başlangıçta tasarımcısının bilgisine dayanabilir, ama zamanla kendi algılarından öğrendikçe ondan bağımsızlaşır. Bu yüzden öğrenme, otonominin en önemli araçlarından biridir. Öğrenen ajanların yapısı [Öğrenen ajanlar](./learning-agents) konusunda anlatılır.

::: tip Akılda tutun
Otomatik sistem önceden yazılmış adımları uygular. Otonom sistem algılarına bakarak kendisi karar verir ve öngörülmemiş durumlara uyum sağlar. Bir sistemin otonomisini "beklenmedik bir durumda ne yapıyor?" sorusuyla sınayın.
:::

## Otonomi bir derece meselesidir

Bir sistem için "otonom mu, değil mi?" diye sormak çoğu zaman yanlış sorudur. Doğru soru "**ne kadar** otonom, **hangi koşullarda**?" sorusudur. Aynı sistem bazı kararları kendisi verir, bazılarını bir insana bırakır.

Bir uçağın otomatik pilotu, seyir halindeyken yönü ve yüksekliği saatlerce kendisi tutar. Ama kalkışa, beklenmedik bir arızaya ya da rota değişikliğine pilotlar karar verir. Bir robot süpürge hangi odayı nasıl temizleyeceğine kendisi karar verir, ama hangi gün çalışacağına siz karar verirsiniz. Otonomi bir düğme değil, bir ayar çubuğu gibidir.

### Bir sisteme neden otonomi verilir?

Otonomi her zaman istenen bir şey değildir. Daha fazla otonomi daha az denetim demektir. Yine de bazı durumlarda otonomi zorunlu hale gelir:

- **İletişim gecikmesi:** NASA'ya göre Dünya'dan gönderilen bir komutun Mars'taki Perseverance aracına ulaşması, iki gezegenin yörüngedeki konumuna göre 3 ila 22 dakika sürer. Bu kadar gecikmeyle aracı bir oyun kolu gibi uzaktan yönetemezsiniz. Önüne çıkan bir kayaya, komut gelene kadar çoktan çarpmış olur. Bu yüzden araç kısa mesafelerde yolunu kendisi bulur.
- **Hız:** Bazı kararların insan tepki süresinden çok daha hızlı verilmesi gerekir. Bir aracın acil fren sistemi, sürücünün fark etmesinden önce frene basabilir.
- **Tehlike:** Derin deniz, nükleer santral içi ya da yanan bir bina gibi insanın giremediği ya da girmesinin riskli olduğu yerler.
- **Ölçek:** Bir e-posta servisinin her gün gelen milyonlarca e-postayı tek tek bir insana göstermesi mümkün değildir. Spam filtresi bu kararları kendi başına verir.
- **Süreklilik:** Günün her saatinde çalışması gereken ve sürekli bir insan dikkati gerektiren işler.

::: tip Akılda tutun
Otonomi bir düğme değil, bir ayar çubuğudur. Bir sisteme otonomi verilmesinin sebebi çoğu zaman bir zorunluluktur: gecikme, hız, tehlike ya da ölçek. Her ek otonomi adımı, insan denetiminden bir adım uzaklaşmak demektir.
:::

## Sürüş otomasyonu seviyeleri: SAE J3016

Otonominin derecelerini en iyi anlatan örnek, sürücüsüz araçlar için geliştirilmiş seviye sistemidir. Mühendislik standartları yayımlayan kuruluş SAE International, **J3016** adlı belgede sürüş otomasyonunu altı seviyeye ayırır. Belge ilk kez Ocak 2014'te yayımlandı ve 2016, 2018 ve 2021'de güncellendi. SAE'nin standart kataloğuna göre güncel sürüm, 20 Eylül 2026 tarihli **J3016_202609**'dur. Sürümler arasında bazı tanımlar ve açıklamalar değişmiş olsa da altı seviyeli yapı korunmuştur.

Seviyeleri anlamak için önce üç kavramı tanıyalım:

- **Dinamik sürüş görevi** (**dynamic driving task**, kısaca DDT): Yolda araç kullanmanın anlık işleri. Direksiyonu çevirmek, gaz ve frenle hızı ayarlamak, çevredeki araçları ve yayaları izleyip onlara tepki vermek. Rota planlamak gibi yolculuk öncesi kararlar bu göreve dahil değildir.
- **Operasyonel tasarım alanı** (**operational design domain**, kısaca ODD): Bir sistemin güvenle çalışmak üzere tasarlandığı koşulların tamamı. Örneğin "yalnızca otoyolda, saatte 60 km'nin altında, gündüz ve kuru havada" bir ODD tanımıdır.
- **Yedek görev** (**DDT fallback**): Sistem bir arıza yaşadığında ya da ODD'nin dışına çıkıldığında durumu kimin güvenli hale getireceği. Bu bir insan sürücü de olabilir, sistemin kendisi de.

<AiAutonomyLevelsDiagram />

| Seviye | Ad | Direksiyon ve hızı kim kontrol eder? | Yolu kim izler? | Bir şeyler ters giderse | Nerede çalışır? |
| --- | --- | --- | --- | --- | --- |
| 0 | Sürüş otomasyonu yok | Sürücü (sistem yalnızca uyarır ya da anlık müdahale eder) | Sürücü | Sürücü | Her yerde |
| 1 | Sürücü desteği | Sistem direksiyonu **ya da** hızı, sürücü ötekini | Sürücü | Sürücü | Sınırlı koşullar |
| 2 | Kısmi otomasyon | Sistem direksiyonu **ve** hızı | Sürücü, sürekli | Sürücü | Sınırlı koşullar |
| 3 | Koşullu otomasyon | Sistem | Sistem | Sistem isterse sürücü devralır | ODD içinde |
| 4 | Yüksek otomasyon | Sistem | Sistem | Sistem kendisi güvenli duruma geçer | ODD içinde |
| 5 | Tam otomasyon | Sistem | Sistem | Sistem kendisi | Her yerde |

Tablodaki en önemli çizgi, Seviye 2 ile Seviye 3 arasındadır.

**Seviye 0, 1 ve 2'de sürücü sizsiniz.** Sistem ne kadar çok şey yaparsa yapsın, yolu izlemek ve gerektiğinde anında müdahale etmek sizin görevinizdir. Seviye 1'e örnek, öndeki araçla mesafeyi koruyarak hızı ayarlayan uyarlanır hız sabitleyicidir (**adaptive cruise control**). Seviye 2'de buna aracı şeridin ortasında tutan bir direksiyon desteği eklenir. Ellerinizi kısa bir süre direksiyondan çekebilseniz bile gözleriniz ve dikkatiniz yolda olmak zorundadır.

**Seviye 3'te özellik devredeyken sürücü sistemdir.** Siz yolu izlemek zorunda değilsiniz. Ama sistem "devralın" dediğinde, makul bir sürede direksiyonu almaya hazır olmanız gerekir. Bu seviyedeki sistemler genellikle çok dar bir ODD'de çalışır, örneğin otoyolda trafik sıkışıklığında ve belirli bir hızın altında.

**Seviye 4'te sistem, kendi ODD'si içinde insana hiç ihtiyaç duymaz.** Bir sorun çıkarsa aracı kendisi güvenli bir yere çekip durdurur. Waymo'nun Phoenix'te 2020'de başlattığı, araçta güvenlik sürücüsü bulunmayan taksi hizmeti bu seviyeye örnektir. Ama aynı araç, haritası çıkarılmamış bir şehirde ya da ODD'nin dışındaki koşullarda sürüş yapmaz.

**Seviye 5'te ODD sınırı yoktur.** Araç, insan bir sürücünün sürebileceği her yolda ve her koşulda kendi başına sürer. Böyle bir araç, 2026 itibarıyla satışta değildir.

::: warning Ürün adı, seviyeyi belirlemez
Bazı sürücü destek sistemleri "otopilot" ya da "tam otonom sürüş" çağrışımı yapan adlarla satılır. Bir sistemin hangi seviyede olduğunu adı değil, sürücüden ne beklediği belirler. Örneğin Tesla'nın "Autopilot" ve "Full Self-Driving" adlı sistemleri, sürücünün ellerini direksiyonda ve gözlerini yolda tutmasını gerektirdiği için Seviye 2 sürücü destek sistemleri sayılır. Böyle bir sistem devredeyken yaşanan bir kazada sürücü sizsiniz.
:::

### ODD dışına çıkınca ne olur?

Seviye 3 ve 4 sistemlerin her an sorması gereken soru şudur: "Şu anki koşullar benim tasarım alanımın içinde mi?" Bu kontrolü küçük bir Python fonksiyonuyla gösterelim. Örnekte ODD bir sözlükle (**dictionary**, `dict`) tanımlanıyor. Kümeler (**set**, `{...}` içinde yazılan ve izin verilen değerleri tutan yapı) ve bir hız sınırı içeriyor:

```python
tasarim_alani = {
    "yol_tipi": {"otoyol"},             # yalnızca otoyolda çalışır
    "en_yuksek_hiz": 60,                # km/sa
    "hava": {"acik", "bulutlu"},        # yağmur ve karda çalışmaz
}

def alan_icinde_mi(kosullar):
    return (
        kosullar["yol_tipi"] in tasarim_alani["yol_tipi"]
        and kosullar["hiz"] <= tasarim_alani["en_yuksek_hiz"]
        and kosullar["hava"] in tasarim_alani["hava"]
    )

def surus_karari(kosullar):
    if alan_icinde_mi(kosullar):
        return "sistem sürüyor"
    return "sürücüden devralması isteniyor"

print(surus_karari({"yol_tipi": "otoyol", "hiz": 45, "hava": "acik"}))
# → sistem sürüyor
print(surus_karari({"yol_tipi": "otoyol", "hiz": 45, "hava": "kar"}))
# → sürücüden devralması isteniyor
print(surus_karari({"yol_tipi": "sehir_ici", "hiz": 30, "hava": "acik"}))
# → sürücüden devralması isteniyor
```

`alan_icinde_mi` fonksiyonu üç koşulu `and` ile birleştirir. Üçü de doğruysa sonuç `True` olur. `in` operatörü bir değerin kümede olup olmadığını sınar. İlk çağrıda bütün koşullar ODD içindedir ve sistem sürmeye devam eder. İkinci çağrıda kar yağmaya başlamıştır. Üçüncüde araç şehir içine girmiştir. İkisinde de sistem kendini ODD dışında bulur ve sürüşü insana bırakmak ister. Bu basit bir Seviye 3 davranışıdır. Bir Seviye 4 sistem ise aynı durumda insanı beklemeden aracı kendisi güvenli bir yere çekerdi.

Gerçek sistemlerde koşullar bu kadar net değildir. "Hafif yağmur" nerede biter, "yağmur" nerede başlar? Sensörler bu değerleri her zaman doğru ölçebilir mi? ODD'nin sınırlarını belirlemek ve sınıra yaklaşıldığını zamanında fark etmek, otonom sistem tasarımının en zor işlerinden biridir.

::: warning Otonom sistem, tasarım alanının dışında güvenilir değildir
Bir otonom sistemin test edildiği ve başarılı olduğu koşullar, onun ODD'sidir. Bu koşulların dışında sistem hiç görmediği durumlarla karşılaşır ve davranışı öngörülemez hale gelir. Bir otonom sistemi değerlendirirken "ne kadar iyi?" sorusunun yanına her zaman "hangi koşullarda?" sorusunu ekleyin.
:::

::: tip Akılda tutun
SAE J3016'nın altı seviyesinde asıl çizgi Seviye 2 ile 3 arasındadır: Seviye 2'ye kadar sürücü sizsiniz ve yolu sürekli izlersiniz, Seviye 3'ten itibaren özellik devredeyken sürüşü sistem yapar. Seviye 3 ve 4 yalnızca kendi tasarım alanı (ODD) içinde çalışır.
:::

## Genel otomasyon ölçekleri

Sürüş seviyeleri tek bir alana özgüdür. Otonomiyi alan bağımsız olarak ölçmeye çalışan daha eski ölçekler de vardır. Bunların ilki, Thomas Sheridan ile William Verplank'ın 1978'de denizaltı uzaktan kumanda sistemleri üzerine yazdıkları raporda önerdikleri on seviyeli ölçektir. Ölçeğin en altında bilgisayar hiçbir yardım sunmaz ve insan her şeyi kendisi yapar. Aradaki seviyelerde bilgisayar önce seçenekler önerir, sonra bir seçenek tavsiye eder, sonra insan onaylarsa uygular. Ölçeğin en üstünde bilgisayar her şeye kendisi karar verir ve insanı hesaba katmadan eyler.

Bu ölçeklerin ortak fikri şudur: otonomi "insan" ve "makine" arasında bir yerde durur ve iş, iki taraf arasında farklı biçimlerde paylaştırılabilir. Bilgiyi kim toplar? Seçenekleri kim üretir? Son kararı kim verir? Kararı kim uygular? Bir sistem bu dört işin bazılarında çok otonom, bazılarında hiç otonom olmayabilir.

## İnsan döngünün neresinde?

[Akıllı ajanlar](./intelligent-agents) konusunda her ajanın bir algıla, karar ver, eyle döngüsüyle çalıştığını gördünüz. Otonom sistemleri sınıflandırmanın yaygın bir yolu, insanın bu döngüde nerede durduğuna bakmaktır. Bu sınıflandırma ilk olarak otonom silahlar tartışmasında yaygınlaştı (örneğin İnsan Hakları İzleme Örgütü'nün 2012 raporunda). Bugün her türlü yapay zeka sistemi için kullanılır.

<AiHumanLoopDiagram />

**İnsan döngünün içinde** (**human-in-the-loop**): Sistem yalnızca önerir, insan onaylamadan hiçbir eylem gerçekleşmez. Bir bankada kredi başvurusunu değerlendiren bir model "onayla" önerisi verir, ama son kararı bir kredi uzmanı verir. En güvenli ama en yavaş düzendir.

**İnsan döngünün üstünde** (**human-on-the-loop**): Sistem kendisi karar verir ve eyler. İnsan, sistemi izler ve gerektiğinde durdurur. Bir uçağın otomatik pilotu ve onu izleyen pilotlar bu düzene örnektir. Sistem hızlı çalışır, ama insanın izlemeye dikkatini vermesi gerekir.

**İnsan döngünün dışında** (**human-out-of-the-loop**): Sistem insana hiç danışmadan karar verir ve eyler. Spam filtresi her e-posta için size sormaz. Çok hızlı ve ölçeklenebilir ama hatalarını kimse anında görmez.

### Üç düzeni kodda görmek

Aşağıdaki örnekte bir ajan, bir muhasebe biriminde üç eylem öneriyor. Her eylemin yanında, sistemin o eylem için hesapladığı bir risk puanı var (0 ile 1 arasında). Aynı önerileri üç düzende işleyip insanın kaç kez devreye girdiğini sayacağız:

```python
oneriler = [
    ("faturayı arşivle", 0.1),
    ("hatırlatma e-postası gönder", 0.3),
    ("10.000 TL iade yap", 0.9),
]

sorulan = 0                                  # insana kaç kez danışıldı?

def insan_onayi(eylem):
    global sorulan
    sorulan += 1
    return eylem != "10.000 TL iade yap"     # insan bu iadeyi hatalı buluyor

def dongude(eylem, risk):
    return insan_onayi(eylem)                # her eylem için insan "evet" demeli

def dongunun_ustunde(eylem, risk):
    if risk >= 0.8:                          # yalnızca yüksek riskte alarm verilir
        return insan_onayi(eylem)            # insan izler ve durdurabilir
    return True                              # gerisi kendiliğinden uygulanır

def dongunun_disinda(eylem, risk):
    return True                              # insana hiç sorulmaz

for mod in [dongude, dongunun_ustunde, dongunun_disinda]:
    sorulan = 0
    uygulananlar = [e for e, r in oneriler if mod(e, r)]
    print(mod.__name__, "| insana soruldu:", sorulan, "| uygulanan:", len(uygulananlar))
```

```text
dongude | insana soruldu: 3 | uygulanan: 2
dongunun_ustunde | insana soruldu: 1 | uygulanan: 2
dongunun_disinda | insana soruldu: 0 | uygulanan: 3
```

`global sorulan` satırı, fonksiyonun içinden dışarıdaki `sorulan` sayacını değiştirebilmek için gereklidir. `mod.__name__`, bir fonksiyonun adını metin olarak verir. `[e for e, r in oneriler if mod(e, r)]` satırı, mod fonksiyonunun `True` döndürdüğü eylemleri bir listede toplar.

Sonuçları yorumlayalım. Döngünün içindeki düzende insan üç eylemin hepsine baktı ve hatalı iadeyi durdurdu, ama zararsız iki iş için de vakit harcadı. Döngünün üstündeki düzende insan yalnızca alarm veren tek eyleme baktı ve yine hatalı iadeyi yakaladı. Döngünün dışındaki düzende ise kimse bakmadı ve 10.000 TL'lik hatalı iade yapıldı.

Örnek, bir dengeyi gösteriyor. Döngünün üstündeki düzen burada en verimli olanıdır, ama yalnızca **risk puanı doğruysa**. Sistem hatalı iadenin riskini 0,9 yerine 0,5 olarak hesaplasaydı, alarm hiç çalmaz ve iade yine yapılırdı. İnsanın döngünün üstünde durması, sistemin neyi "riskli" saydığına güvenmek demektir.

### Mevzuatta insan gözetimi

İnsan denetimi artık yalnızca bir tasarım tercihi değil, bazı durumlarda yasal bir şarttır. Avrupa Birliği'nin 2024'te yayımlanan Yapay Zeka Yasası (Regulation (EU) 2024/1689), metninin 14. maddesinde yüksek riskli yapay zeka sistemlerinin insanlar tarafından etkili biçimde gözetilebilecek şekilde tasarlanmasını ister. Madde, gözetimi yapan kişinin sistemin sınırlarını anlayabilmesini, çıktısını geçersiz sayabilmesini ve sistemi bir "durdurma düğmesi" ya da benzer bir yolla güvenle durdurabilmesini sayar. Yasa ayrıca gözetim yapan kişinin, birazdan göreceğiniz **otomasyon önyargısının** farkında olmasını da ister. Yönetişim ve mevzuat konuları [Yapay zeka yönetişimi](./governance) konusunda ele alınır.

::: tip Akılda tutun
İnsan döngünün içindeyse her eylemi onaylar, üstündeyse izler ve durdurur, dışındaysa hiç karışmaz. Döngünün üstündeki düzen hızlıdır, ama yalnızca sistem neyin riskli olduğunu doğru bildiği sürece güvenlidir.
:::

## Otonominin riskleri

Bir sisteme ne kadar çok otonomi verirseniz, hatalarının fark edilmesi o kadar gecikir. Otonom sistemlerin kendine özgü üç riski vardır.

### Otomasyon önyargısı

**Otomasyon önyargısı** (**automation bias**), insanların otomatik bir sistemin önerisine, kendi gözlemleri ya da başka bilgiler aksini söylese bile fazla güvenme eğilimidir. Navigasyonun gösterdiği yolu, yolun kapalı olduğunu gördüğü halde izlemeye çalışan sürücü buna örnektir. Döngünün içinde ya da üstünde bir insan bulunması, o insanın gerçekten dikkatle düşündüğü anlamına gelmez. Sistem yüzlerce kez haklı çıktıysa, insan bir süre sonra onaylamayı alışkanlığa çevirir.

::: warning Döngüdeki insan, dalgın bir onay düğmesine dönüşebilir
Her gün yüzlerce öneriyi onaylayan bir kişi, bir süre sonra önerileri okumadan onaylamaya başlar. Böyle bir düzen kağıt üzerinde "insan denetimli" görünür, ama gerçekte döngünün dışındaki bir sistemden farkı kalmaz. İnsana yalnızca gerçekten karar gerektiren durumları gösterin, ona bir öneriyi neden reddedebileceğini anlatacak bilgiyi verin ve onay oranlarını izleyin. Neredeyse her şeyin onaylandığı bir düzen, denetimin işlemediğinin işareti olabilir.
:::

### Devralma sorunu

Seviye 2 ve 3 sistemlerde, sistem sürüşü uzun süre kusursuz yaparken insanın dikkatli kalması beklenir. Ama insan dikkati, uzun süre bir şey yapmadan izlemeye uygun değildir. Sistem bir gün "devralın" dediğinde ya da hiç uyarmadan hata yaptığında, insan durumu kavrayıp doğru tepkiyi verecek zamanı bulamayabilir. Buna **devralma sorunu** (**handover problem**) denir.

::: danger 2018 Tempe kazası
18 Mart 2018'de Arizona'nın Tempe kentinde, Uber'in otonom modda test edilen bir aracı, yolun karşısına geçen Elaine Herzberg'e çarptı ve ölümüne yol açtı. Otonom sürüşün bir yayanın ölümüne yol açtığı ilk kaza olarak kayda geçti. ABD Ulusal Ulaşım Güvenliği Kurulu'nun (NTSB) Mayıs 2018'de yayımladığı ön rapora göre sistem, yayayı çarpışmadan yaklaşık 6 saniye önce algılamıştı. Çarpışmadan 1,3 saniye önce acil fren gerektiğine karar vermişti, ama bilgisayar kontrolündeyken acil fren devre dışı bırakılmıştı ve sistem güvenlik sürücüsünü uyaracak biçimde tasarlanmamıştı. Güvenlik sürücüsü o anda yola bakmıyordu. Kaza, otonom sistemlerin tek bir parçanın değil, makine ile insan arasındaki iş bölümünün bütününün güvenli olması gerektiğini gösterdi. Bir sistemin bir insanın müdahalesine güvendiği her yerde, o insanın gerçekten dikkatli olup olmadığı ve zamanında uyarılıp uyarılmadığı da tasarımın parçası olmalıdır.
:::

### Sorumluluk boşluğu

Otonom bir sistem zarar verdiğinde sorumlu kimdir? Sistemi tasarlayan şirket mi, onu kullanan kişi mi, onu satın alan kurum mu? Sistemin kararı kimsenin tek tek öngörmediği bir durumdan doğduğunda, sorumluluğu birine yüklemek zorlaşır. Bu duruma **sorumluluk boşluğu** (**responsibility gap**) denir. Bu sorunun etik boyutu [Yapay zeka etiği](./ethics) ve [Sorumlu yapay zeka](./responsible-ai) konularında, sistemin kararını açıklayabilmesi ise [Açıklanabilir yapay zeka](./explainable-ai) konusunda ele alınır.

::: danger Geri alınamayan eylemleri otonomiye bırakmayın
Bir otonom sistemin hatası, onun yapabildiği en kötü eylem kadar büyüktür. Bir e-postayı yanlış klasöre taşımak kolayca düzeltilir. Bir ödemeyi göndermek, bir veriyi silmek ya da bir makineyi çalıştırmak ise geri alınamayabilir. Geri alınamayan ya da yüksek bedelli eylemler için insan onayını zorunlu tutun, otonom sistemin yetkilerini görevi için gereken en düşük düzeyde bırakın ve her kararın kaydını tutun. Bu üç önlem, hatanın etkisini sınırlar ve sonradan ne olduğunu anlamayı mümkün kılar.
:::

::: tip Akılda tutun
Otonomi arttıkça hatalar daha geç fark edilir. İnsanların otomasyona fazla güvenmesi (otomasyon önyargısı) ve uzun süre izledikten sonra hızla devralamaması (devralma sorunu), "insan denetimi var" sözünü kağıt üzerinde bırakabilir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Otonomi, özerklik | Autonomy | Doğrudan dış müdahale olmadan kendi algılarına göre karar verip eyleyebilme. |
| Otonom sistem | Autonomous system | Öngörülmemiş durumlarda da kendi başına karar verip eyleyebilen sistem. |
| Otomatik sistem | Automated system | Önceden yazılmış adımları sırayla uygulayan sistem. |
| Sürüş otomasyonu seviyeleri | Levels of driving automation | SAE J3016'daki, Seviye 0'dan Seviye 5'e altı seviye. |
| Dinamik sürüş görevi | Dynamic driving task (DDT) | Direksiyon, hız kontrolü ve çevreyi izleyip tepki verme işlerinin toplamı. |
| Operasyonel tasarım alanı | Operational design domain (ODD) | Bir sistemin güvenle çalışmak üzere tasarlandığı koşullar. |
| Yedek görev | DDT fallback | Arıza ya da ODD dışına çıkış anında durumu güvenli hale getirme işi. |
| Uyarlanır hız sabitleyici | Adaptive cruise control | Öndeki araçla mesafeyi koruyarak hızı ayarlayan sürücü destek sistemi. |
| İnsan döngünün içinde | Human-in-the-loop | Her eylem için insan onayının gerektiği düzen. |
| İnsan döngünün üstünde | Human-on-the-loop | Sistemin kendisi eylediği, insanın izleyip durdurabildiği düzen. |
| İnsan döngünün dışında | Human-out-of-the-loop | İnsana hiç danışılmadan karar verilen düzen. |
| Otomasyon önyargısı | Automation bias | Otomatik sistemin önerisine aşırı güvenme eğilimi. |
| Devralma sorunu | Handover problem | Uzun süre izleyen insanın, gerektiğinde kontrolü hızla ve doğru biçimde alamaması. |
| Sorumluluk boşluğu | Responsibility gap | Otonom bir sistemin verdiği zararda sorumluluğun kime ait olduğunun belirsizleşmesi. |

## Özet

::: tip Özet
- Otonom sistem, her adımda insan müdahalesi olmadan, öngörülmemiş durumlarda da kendi algılarına göre karar verip eyleyebilen sistemdir. Otomatik sistem ise önceden yazılmış adımları uygular.
- Otonomi bir derece meselesidir. Sistemlere genellikle iletişim gecikmesi, hız, tehlike ya da ölçek yüzünden otonomi verilir. Öğrenme, bir ajanın tasarımcısının bilgisinden bağımsızlaşmasını sağlar.
- SAE J3016 (ilk sürüm 2014, güncel sürüm Eylül 2026) sürüş otomasyonunu altı seviyeye ayırır. Seviye 0–2'de sürücü sizsiniz, Seviye 3–5'te özellik devredeyken sistem sürer. Seviye 3 ve 4 yalnızca kendi ODD'si içinde çalışır.
- İnsan döngünün içinde (her eylemi onaylar), üstünde (izler ve durdurur) ya da dışında (karışmaz) olabilir. AB Yapay Zeka Yasası'nın 2024'te yayımlanan metni, yüksek riskli sistemler için etkili insan gözetimini ister.
- Otonom sistemlerin başlıca riskleri otomasyon önyargısı, devralma sorunu ve sorumluluk boşluğudur. Geri alınamayan eylemler için insan onayı ve en az yetki ilkesi bu riskleri azaltır.
:::

## Kaynaklar

- [SAE International: J3016_202609, Taxonomy and Definitions for Terms Related to Driving Automation Systems for On-Road Motor Vehicles](https://saemobilus.sae.org/standards/j3016_202609-taxonomy-definitions-terms-related-driving-automation-systems-road-motor-vehicles)
- [Wikipedia: Self-driving car](https://en.wikipedia.org/wiki/Self-driving_car)
- [Wikipedia: Human-in-the-loop](https://en.wikipedia.org/wiki/Human-in-the-loop)
- [AB Yapay Zeka Yasası, Madde 14: Human Oversight](https://artificialintelligenceact.eu/article/14/)
- [Wikipedia: Death of Elaine Herzberg](https://en.wikipedia.org/wiki/Death_of_Elaine_Herzberg)
- [NASA: Speaking Percy's Language: How to Talk So Perseverance Will Listen](https://science.nasa.gov/blog/speaking-percys-language-how-to-talk-so-perseverance-will-listen/)
