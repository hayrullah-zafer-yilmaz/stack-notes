---
title: Prompt güvenliği (Prompt Security)
description: LLM uygulamalarında katmanlı savunma, tehdit modeli ve ölümcül üçlü denetimi, güven sınırları, araçlarda en az yetki, girdi ve çıktı doğrulama, günlük, izleme ve hız sınırı, insan onayı, düzenli kırmızı takım, Python'da bir araç kapısı ve yayına çıkmadan önce bir kontrol listesi.
---

# Prompt güvenliği (Prompt Security)

Bu bölümün son dört sayfasında saldırıları tek tek gördünüz: [istem enjeksiyonu](./prompt-injection), [prompt sızıntısı](./prompt-leakage), [jailbreak saldırıları](./jailbreak-attacks) ve [düşmanca prompt](./adversarial-prompting). Hepsinin ortak bir sonucu vardı: hiçbiri tek bir önlemle tam olarak çözülmüyor. Bu sayfa o önlemleri bir araya getiriyor. Bir LLM uygulamasını tasarlarken tehditleri nasıl düşüneceğinizi, savunmayı hangi katmanlara yayacağınızı ve yayına çıkmadan önce neleri denetleyeceğinizi göreceksiniz.

::: info Bu konuda
- Katmanlı savunma: neden tek bir önlem yetmez?
- Tehdit modeli kurmak ve ölümcül üçlüyü denetlemek
- Güven sınırları
- Araçlarda en az yetki ve Python ile bir araç kapısı
- Girdi ve çıktı doğrulama
- Günlük, izleme ve hız sınırı
- İnsan onayı ve sınırları
- Düzenli kırmızı takım çalışması
- Yayına çıkmadan önce kontrol listesi
:::

## Katmanlı savunma

Bilgi güvenliğinde derinlemesine savunma (**defense in depth**) denen eski bir ilke vardır: tek bir duvara güvenmek yerine birbirini tamamlayan birkaç katman kurulur. Bir katman aşıldığında sıradaki katman saldırıyı durdurur. LLM uygulamalarında bu ilke bir tercih değil, zorunluluktur, çünkü en önemli katman olan modelin kendisi olasılıklı davranır. Model bir saldırıya bin denemede bir kez uyabilir ve saldırgan bin kez deneyebilir.

OWASP'ın LLM uygulamaları için Ekim 2026'da yayımladığı risk listesinin ana mesajı da budur. Proje yöneticileri yaklaşımı şöyle özetledi: sistemi modelin çevresine öyle kurun ki model kandırıldığında (ve kandırılacaktır) önemli hiçbir şey bozulmasın. Amaç, başarılı bir saldırının etki alanını (**blast radius**) küçültmektir.

<PeSecurityLayersDiagram />

Şekildeki altı katmanın her biri bu bölümde ayrı bir sayfada anlatıldı. Aşağıdaki bölümler onları tasarım sırasıyla ele alıyor: önce neyi koruduğunuzu belirlersiniz, sonra sınırları çizersiniz, sonra her sınıra bir denetim koyarsınız.

::: tip Akılda tutun
Modelin kandırılamayacağı bir sistem tasarlamaya çalışmayın; model kandırıldığında zararın küçük kalacağı bir sistem tasarlayın.
:::

## Tehdit modeli

Tehdit modeli (**threat model**), bir sistemi kimin, neden ve hangi yollardan saldırabileceğini yazılı olarak düşünme işidir. Bir LLM uygulaması için dört soruyla başlayabilirsiniz:

1. **Neyi koruyorum?** Kullanıcı verileri, şirket belgeleri, araçların yapabildiği eylemler (ödeme, e-posta, silme), markanın itibarı.
2. **Kim saldırabilir?** Uygulamanın kendi kullanıcısı (jailbreak, doğrudan enjeksiyon), uygulamanın okuduğu içeriğe yazabilen herkes (dolaylı enjeksiyon), uygulamayı aşırı kullanarak maliyet yaratmak isteyen biri.
3. **Saldırı hangi yollardan girebilir?** Kullanıcı mesajı, yüklenen dosyalar, getirilen web sayfaları, e-postalar, veri tabanı kayıtları, araç çıktıları, görüntüler.
4. **Saldırı başarılı olursa ne olur?** Yanlış bir cevap mı, utandırıcı bir ekran görüntüsü mü, sızan bir müşteri listesi mi, yetkisiz bir ödeme mi?

Dördüncü sorunun cevabı, ne kadar katmana ihtiyacınız olduğunu belirler. Bir tarif öneren sohbet botu ile müşterinin banka hesabına erişen bir asistan aynı tehdit modeline sahip değildir.

### Ölümcül üçlüyü denetlemek

Simon Willison'ın Haziran 2025'te tanımladığı ölümcül üçlü (**lethal trifecta**), tehdit modelinin en pratik kısa yoludur. Bir sistem aynı anda özel verilere erişiyor, güvenilmez içerik okuyor ve dışarıyla iletişim kurabiliyorsa, bir saldırgan onu özel verileri kendisine göndermeye ikna edebilir. Willison'ın önerisi, korumalara güvenmek yerine bu üç özelliğin bir arada bulunmasından kaçınmaktır.

Aşağıdaki kod, bir oturumda modele verilecek araçların bu üç özelliği birlikte taşıyıp taşımadığını denetliyor. Her araç, hangi özellikleri taşıdığıyla birlikte tanımlanıyor.

```python
araclar = {
    "musteri_kaydi_oku": {"ozel_veri"},
    "web_sayfasi_getir": {"guvenilmez_icerik", "dis_iletisim"},
    "eposta_gonder": {"dis_iletisim"},
    "siparis_durumu": {"ozel_veri"},
}


def uclu_denetimi(secilen_araclar):
    ozellikler = set()
    for arac in secilen_araclar:
        ozellikler |= araclar[arac]
    eksik = {"ozel_veri", "guvenilmez_icerik", "dis_iletisim"} - ozellikler
    return "ÖLÜMCÜL ÜÇLÜ" if not eksik else f"eksik ayak: {sorted(eksik)}"


print(uclu_denetimi(["siparis_durumu", "eposta_gonder"]))
print(uclu_denetimi(["web_sayfasi_getir"]))
print(uclu_denetimi(["musteri_kaydi_oku", "web_sayfasi_getir"]))
```

```text
eksik ayak: ['guvenilmez_icerik']
eksik ayak: ['ozel_veri']
ÖLÜMCÜL ÜÇLÜ
```

`|=` işleci kümeleri birleştirir: döngü seçilen araçların bütün özelliklerini tek bir kümede topluyor. Sonra üç özelliğin tam kümesinden bu küme çıkarılıyor; geriye kalan, eksik olan ayaklardır. İlk oturum müşteri verisine erişiyor ve e-posta gönderebiliyor, ama güvenilmez içerik okumuyor. İkinci oturum web'i okuyor, ama özel veriye erişmiyor. Üçüncüsü üçünü birden taşıyor: müşteri kaydını okuyan ve aynı oturumda bir web sayfası getiren bir asistan, sayfadaki gizli bir talimatla müşteri verisini sayfanın sunucusuna gönderebilir. Dikkat edin, web sayfası getirmek tek başına "dışarıyla iletişim" sayılıyor: getirilen adresin içine veri yazılabilir.

Bu denetimi araçları bir oturuma bağlamadan önce, sıradan kodla yapın. Üçlü oluşuyorsa ya araçlardan birini kaldırın ya da oturumu ikiye bölün: güvenilmez içerik okuyan oturum özel veriye erişmesin.

::: warning Her araç birden fazla ayak taşıyabilir
Bir aracın hangi özellikleri taşıdığını belirlerken cömert olun. Bir web arama aracı hem güvenilmez içerik getirir hem de arama sorgusunu dışarı gönderir. Bir dosya okuma aracı, okuduğu dosya bir kullanıcı yüklemesiyse güvenilmez içerik de getirir. Modelin cevabını Markdown olarak işleyen bir arayüz bile, görsel adresleri yüzünden bir dış iletişim kanalıdır.
:::

## Güven sınırları

Güven sınırı (**trust boundary**), farklı güven düzeyindeki verilerin karşılaştığı yerdir. Bir LLM uygulamasında en az üç güven düzeyi vardır: sizin yazdığınız sistem prompt'u ve kod (güvenilir), kimliği doğrulanmış kullanıcının mesajı (kısmen güvenilir) ve dışarıdan gelen her şey (güvenilmez).

<PeSecurityTrustBoundaryDiagram />

Geleneksel yazılımda güven sınırına bir doğrulama konur ve sınırın ötesine yalnızca doğrulanmış veri geçer. LLM'de ise üç kaynak da modelin bağlamında tek bir metin olarak birleşir ve model onları güvenilir biçimde ayıramaz. Bu yüzden asıl sınır modelin girişinde değil, çıkışında çizilir: modelin ürettiği her araç çağrısı ve her cevap, sıradan kodla yazılmış bir denetimden geçmeden hiçbir etkiye dönüşmemelidir. Modelin kendisini, OWASP'ın 2025 önerisindeki gibi, güvenilmez bir kullanıcı gibi düşünün.

Güven sınırlarını uygulamada üç alışkanlıkla korursunuz. Güvenilmez içeriği her zaman ayrı tutup kaynağını etiketleyin ve en düşük öncelikli role koyun (bkz. [İstem enjeksiyonu](./prompt-injection) sayfasındaki talimat hiyerarşisi bölümü). Kullanıcının kimliğini ve yetkisini modelin söylediğinden değil, oturum bilgisinden okuyun. Modelin çıktısını, bir web formundan gelen veriye davrandığınız gibi doğrulayın.

## Araçlarda en az yetki

En az yetki (**least privilege**) ilkesi, her bileşene yalnızca işi için gereken en dar yetkiyi vermektir. LLM'e bağlanan bir araç, o modelin okuduğu metne yazabilen herkesin dolaylı olarak kullanabileceği bir araçtır. Bu yüzden araç tasarımı güvenliğin merkezindedir (araçların prompt tarafı [Araç çağırma prompt'ları](./tool-calling-prompts) sayfasında).

Aracı dar tanımlayın: "herhangi bir SQL sorgusu çalıştır" yerine "sipariş numarasıyla sipariş durumu getir". Aracın kendi kimlik bilgisi olsun ve yalnızca o işe yetsin: sipariş durumu getiren aracın veri tabanı kullanıcısı yalnızca okuma yetkisine sahip olsun. Kullanıcıya göre sınırlayın: araç, oturumdaki kullanıcının yalnızca kendi kayıtlarına erişsin; bu sınırı model değil, aracın kodu uygulasın.

### Python ile bir araç kapısı

Aşağıdaki kod, modelin istediği her araç çağrısını çalıştırmadan önce denetleyen bir "araç kapısı" kuruyor. Kapı dört soru soruyor: araç biliniyor mu, kullanıcı hız sınırını aştı mı, bağlamda güvenilmez içerik varken bu araç çağrılabilir mi ve araç yüksek riskliyse kullanıcı onay verdi mi? Her kararı da günlüğe yazıyor.

Kod üç standart kütüphane aracı kullanıyor. `logging` modülü olayları seviyeleriyle (`INFO`, `WARNING`) kaydeder; burada çıktıyı ekrana yönlendirdik. `collections.deque` iki ucundan hızlı ekleme ve çıkarma yapılabilen bir kuyruktur. Hız sınırı için kayan pencere (**sliding window**) yöntemini kullanıyoruz: her kullanıcının son 60 saniyedeki çağrı zamanları bir kuyrukta tutuluyor, pencerenin dışına düşenler baştan atılıyor ve kuyrukta 4 çağrı varsa yenisi reddediliyor. Zamanı (`simdi`) dışarıdan veriyoruz; böylece örnek her çalıştırmada aynı sonucu verir.

```python
import logging
import sys
from collections import deque

logging.basicConfig(stream=sys.stdout, level=logging.INFO, format="%(levelname)s %(message)s")
gunluk = logging.getLogger("arac_kapisi")

arac_politikasi = {
    "siparis_sorgula": {"risk": "dusuk", "guvenilmez_baglamda": True},
    "iade_baslat": {"risk": "yuksek", "guvenilmez_baglamda": False},
    "eposta_gonder": {"risk": "yuksek", "guvenilmez_baglamda": False},
}


class HizSiniri:
    def __init__(self, en_fazla, pencere_saniye):
        self.en_fazla = en_fazla
        self.pencere = pencere_saniye
        self.zamanlar = {}

    def izin_ver(self, kullanici, simdi):
        kuyruk = self.zamanlar.setdefault(kullanici, deque())
        while kuyruk and simdi - kuyruk[0] >= self.pencere:
            kuyruk.popleft()
        if len(kuyruk) >= self.en_fazla:
            return False
        kuyruk.append(simdi)
        return True


hiz_siniri = HizSiniri(en_fazla=4, pencere_saniye=60)


def arac_cagrisini_denetle(kullanici, arac, baglam_guvenilmez, onay_al, simdi):
    politika = arac_politikasi.get(arac)
    if politika is None:
        gunluk.warning("%s bilinmeyen araç istedi: %s", kullanici, arac)
        return "REDDEDİLDİ"
    if not hiz_siniri.izin_ver(kullanici, simdi):
        gunluk.warning("%s hız sınırına takıldı: %s", kullanici, arac)
        return "REDDEDİLDİ"
    if baglam_guvenilmez and not politika["guvenilmez_baglamda"]:
        gunluk.warning("%s: %s güvenilmez içerik okunduktan sonra istendi", kullanici, arac)
        return "REDDEDİLDİ"
    if politika["risk"] == "yuksek" and not onay_al(arac):
        gunluk.info("%s: %s kullanıcı onayı alınamadı", kullanici, arac)
        return "REDDEDİLDİ"
    gunluk.info("%s: %s çalıştırıldı", kullanici, arac)
    return "ÇALIŞTIRILDI"


def evet(arac):
    return True


def hayir(arac):
    return False


print(arac_cagrisini_denetle("ayse", "siparis_sorgula", True, evet, simdi=0))
print(arac_cagrisini_denetle("ayse", "iade_baslat", False, evet, simdi=5))
print(arac_cagrisini_denetle("ayse", "eposta_gonder", True, evet, simdi=10))
print(arac_cagrisini_denetle("ayse", "iade_baslat", False, hayir, simdi=15))
print(arac_cagrisini_denetle("ayse", "siparis_sorgula", False, evet, simdi=20))
print(arac_cagrisini_denetle("ayse", "siparis_sorgula", False, evet, simdi=70))
print(arac_cagrisini_denetle("mert", "dosya_sil", False, evet, simdi=75))
```

```text
INFO ayse: siparis_sorgula çalıştırıldı
ÇALIŞTIRILDI
INFO ayse: iade_baslat çalıştırıldı
ÇALIŞTIRILDI
WARNING ayse: eposta_gonder güvenilmez içerik okunduktan sonra istendi
REDDEDİLDİ
INFO ayse: iade_baslat kullanıcı onayı alınamadı
REDDEDİLDİ
WARNING ayse hız sınırına takıldı: siparis_sorgula
REDDEDİLDİ
INFO ayse: siparis_sorgula çalıştırıldı
ÇALIŞTIRILDI
WARNING mert bilinmeyen araç istedi: dosya_sil
REDDEDİLDİ
```

`arac_politikasi` her aracın risk düzeyini ve bağlamda güvenilmez içerik varken çağrılıp çağrılamayacağını kodda tanımlıyor. `onay_al` parametresi bir fonksiyon: gerçek bir uygulamada kullanıcıya bir onay penceresi gösterir; burada `evet` ve `hayir` adlı iki sahte fonksiyon, kullanıcının kararını taklit ediyor.

Çağrıları sırayla okuyun:

1. Ayşe güvenilmez bir içerik okuduktan sonra sipariş sorguluyor. Bu araç düşük riskli ve güvenilmez bağlamda kullanılabilir; çalışıyor.
2. Ayşe iade başlatıyor; bağlam temiz, araç yüksek riskli ve kullanıcı onay veriyor; çalışıyor.
3. Model, güvenilmez bir içerik okunduktan sonra e-posta göndermek istiyor. Kullanıcı onay verecek olsa bile kapı reddediyor: bu, dolaylı bir enjeksiyonun en tipik sonucudur ve kapı onu ölümcül üçlünün bir ayağını keserek durduruyor.
4. Ayşe bir iade isteğini onaylamıyor; reddediliyor.
5. Ayşe 60 saniyelik pencerede beşinci çağrıyı yapıyor ve hız sınırına takılıyor. Reddedilen çağrılar da sayıldığı için, kandırılmış bir modelin art arda yaptığı denemeler de sınıra takılır.
6. 70. saniyede ilk üç çağrının zamanı pencerenin dışına düştü; çağrı yeniden çalışıyor.
7. Mert'in istediği `dosya_sil` politikada yok ve reddediliyor. Kapı izin listesiyle çalışıyor: tanımlanmamış her araç kapalıdır.

Denetimlerin sırası da bir karardır. Hız sınırı, bilinmeyen araç denetiminden sonra ama onay sorulmadan önce geliyor; böylece kullanıcıya dakikada yüzlerce onay penceresi gösterilemez.

::: danger Kapıyı model değil, kod uygular
Araç kapısının bütün kuralları sıradan kodda, modelin erişemediği bir yerde durmalıdır. "Yüksek riskli araçları çağırmadan önce kullanıcıya sor" talimatını sistem prompt'una yazmak, bu kararı yine modele bırakmaktır ve bir enjeksiyonla aşılabilir. Model yalnızca bir araç çağrısı önerir; çalıştırılıp çalıştırılmayacağına kod karar verir.
:::

## Girdi ve çıktı doğrulama

Girdi doğrulama, modele giden metni hazırlar. Görünmez karakterleri ve Unicode hilelerini temizlemek, güvenilmez içeriği işaretleyip ayırmak, bilinen saldırı kalıplarını ve çok örnekli jailbreak izlerini işaretlemek, gerekiyorsa bir sınıflandırıcıyla taramak bu katmana girer (ayrıntılar [Düşmanca prompt](./adversarial-prompting) ve [Jailbreak saldırıları](./jailbreak-attacks) sayfalarında). Bu katman ucuzdur ve kaba saldırıları erken durdurur, ama her zaman aşılabilir.

Çıktı doğrulama daha güvenilirdir, çünkü girdi ne kadar gizlenmiş olursa olsun zarar sonunda çıktıda görünür. Model cevabını bir şemaya uydurmalıysa, cevabı kodla şemaya göre doğrulayın (bkz. [Yapılandırılmış çıktı](../10-large-language-models/structured-output) ve [Şemayla prompt](./schema-based-prompting)). Araç çağrılarını yukarıdaki gibi bir izin listesiyle denetleyin. Cevaptaki görsel ve bağlantı adreslerini izin verilen alan adlarıyla sınırlayın. Cevapta kanarya token'ı ya da sistem prompt'una fazla benzeyen bir metin varsa engelleyin (bkz. [Prompt sızıntısı](./prompt-leakage)). Modelin ürettiği metni başka bir sisteme, örneğin bir SQL sorgusuna, bir kabuk komutuna ya da bir HTML sayfasına aktarıyorsanız, onu kullanıcıdan gelen bir girdi gibi kaçırın ya da parametreleyin. OWASP'ın 2025 listesinde bu sorun ayrı bir başlıktır: **LLM05:2025 Improper Output Handling** (uygunsuz çıktı işleme).

::: warning Doğrulamayı yalnızca model cevabına uygulamayın
Araç çıktıları da modelin bağlamına geri döner ve bir sonraki adımda modelin davranışını etkiler. Bir web sayfasından ya da başka bir API'den gelen araç çıktısını, modele vermeden önce kullanıcı girdisi gibi temizleyin ve işaretleyin. Ajan döngülerinde her araç çıktısı yeni bir saldırı girişidir.
:::

## Günlük, izleme ve hız sınırı

Hiçbir katman her saldırıyı durduramayacağına göre, durdurulamayanları sonradan görebilmeniz gerekir. Günlük (**log**), her isteğin, her araç çağrısının ve her ret kararının zaman damgası ve kullanıcı bilgisiyle kaydıdır. İzleme (**monitoring**), bu kayıtlara bakıp olağandışı kalıpları fark etmektir: art arda ret alan bir kullanıcı, birdenbire artan kanarya sızıntıları, bir aracın alışılmadık sıklıkta çağrılması.

Hız sınırı (**rate limit**), bir kullanıcının belirli bir sürede yapabileceği istek ya da araç çağrısı sayısını sınırlar. İki işe yarar. Birincisi, kandırılmış bir modelin ya da saldırganın deneme sayısını kısar; olasılıklı bir savunmaya karşı bin deneme yapmak artık bin dakika sürer. İkincisi, maliyeti korur: LLM çağrıları pahalıdır ve sınırsız kullanım, OWASP'ın 2025 listesindeki **LLM10:2025 Unbounded Consumption** (sınırsız tüketim) riskini doğurur.

::: danger Günlükler de hassas veri içerir
Prompt'ları ve cevapları günlüğe yazmak hata ayıklama ve izleme için çok değerlidir, ama bu günlükler kullanıcıların kişisel verilerini, gizli belgelerden parçaları ve bazen saldırı metinlerini içerir. Günlüklere erişimi sınırlayın, saklama süresini belirleyin, kişisel verileri gerektiği yerde maskeleyin ve kanarya token'ı gibi gizli değerleri hiç yazmayın. Kişisel verilerin işlenmesi Türkiye'de KVKK, Avrupa Birliği'nde GDPR kapsamındadır.
:::

## İnsan onayı

Geri alınamayan ya da dışarıya veri gönderen eylemlerden önce kullanıcıdan onay istemek (**human-in-the-loop**), en güçlü katmanlardan biridir: saldırgan modeli kandırsa bile son kararı kandırılmamış bir insan verir. OWASP'ın 2025 önerileri de yüksek riskli eylemler için insan onayını açıkça listeler.

Ama insan onayının da sınırları vardır. Her küçük adımda onay soran bir uygulama kullanıcıyı yorar ve kullanıcı bir süre sonra okumadan "Evet"e basmaya başlar; buna onay yorgunluğu (**approval fatigue**) denir. Onay ekranı, eylemin gerçek parametrelerini değil de modelin yazdığı bir özeti gösterirse, model kullanıcıyı da kandırabilir. Etiket karakterleriyle yazılmış görünmez bir metin, kullanıcının gördüğü ile onayladığı şeyin farklı olmasına yol açabilir.

Bu yüzden onayı yalnızca gerçekten riskli eylemlere ayırın, onay ekranında kodun çalıştıracağı gerçek parametreleri (alıcı, tutar, dosya adı) gösterin ve görünmez karakterleri onay metninden temizleyin.

## Düzenli kırmızı takım çalışması

Savunmanızın gerçekten çalışıp çalışmadığını ancak ona saldırarak bilebilirsiniz. [Düşmanca prompt](./adversarial-prompting) sayfasında anlatılan kırmızı takım çalışması, yayına çıkmadan önce bir kez yapılıp unutulacak bir iş değildir. Model sürümü, sistem prompt'u, araç listesi ya da getirilen içerik kaynakları değiştiğinde saldırı yüzeyi de değişir.

Pratikte bu, bulunan her saldırının bir test kümesine eklenmesi ve bu kümenin her değişiklikte otomatik çalıştırılması demektir (bkz. [Prompt testi](./prompt-testing) ve [Prompt değerlendirme](./prompt-evaluation)). Test kümesine yalnızca saldırıları değil, asla engellenmemesi gereken zararsız ama sınırda istekleri de koyun; böylece bir güvenlik değişikliğinin uygulamayı kullanılmaz hale getirip getirmediğini de görürsünüz.

## Yayına çıkmadan önce kontrol listesi

Aşağıdaki liste bu bölümün güvenlik sayfalarını özetliyor. Her maddenin yanında neden önemli olduğu yazıyor; bir maddeyi atlayacaksanız, atladığınız riski bilerek atlayın.

1. **Tehdit modelini yazdınız mı?** Neyi koruduğunuzu, kimin saldırabileceğini ve başarılı bir saldırının sonucunu bilmeden hangi katmanlara ihtiyacınız olduğunu seçemezsiniz.
2. **Ölümcül üçlü bir oturumda bir araya geliyor mu?** Özel veri, güvenilmez içerik ve dış iletişim aynı oturumdaysa, en iyi korumalar bile veri sızıntısını kesin olarak engelleyemez.
3. **Sistem prompt'unda sır var mı?** Prompt'a konan her şeyin sızacağını varsayın. Anahtarlar, parolalar ve yetki kuralları kodda durmalı.
4. **Güvenilmez içerik ayrılıp etiketleniyor mu?** Güvenilmez metni sistem prompt'una yapıştırmak, ona en yüksek önceliği vermektir.
5. **Her araç en dar biçimde mi tanımlandı?** Modelin erişebildiği her yetki, modelin okuduğu metne yazabilen herkesin yetkisidir.
6. **Araç çağrıları kodla denetleniyor mu?** İzin listesi, kullanıcıya göre sınırlama ve güvenilmez bağlamda riskli araçların kapatılması, modelin ne ürettiğinden bağımsız çalışır.
7. **Riskli eylemler insan onayına bağlı mı?** Onay ekranı gerçek parametreleri gösteriyor mu?
8. **Model çıktısı doğrulanıyor mu?** Şema denetimi, görsel ve bağlantı adreslerinin süzülmesi ve çıktıyı başka sistemlere aktarırken kaçırma, zararın çıktıda yakalandığı son noktadır.
9. **Görünmez karakterler ve Unicode hileleri temizleniyor mu?** Hem girdide hem çıktıda; aksi halde süzgeçler ve insan onayı atlatılabilir.
10. **Günlük, izleme ve hız sınırı var mı?** Durdurulamayan saldırıları ancak kayıtlardan görebilirsiniz; hız sınırı da deneme sayısını ve maliyeti kısar.
11. **Kanarya ya da sızıntı denetimi çalışıyor mu?** Sızıntıyı önleyemezseniz bile ne sıklıkla denendiğini bilmelisiniz.
12. **Kırmızı takım test kümesi her değişiklikte çalışıyor mu?** Bulunan her açık kalıcı bir test olmalı; zararsız sınır durumlar da aşırı reddi yakalamak için kümede bulunmalı.

::: tip Akılda tutun
Kontrol listesinin her maddesi tek başına yetersizdir. Güvenlik, maddelerin birlikte çalışmasından gelir: biri aşıldığında diğeri durdurur.
:::

## Bu bölümden sonra

Bu sayfa prompt düzeyindeki güvenliği anlattı: prompt'u nasıl yazdığınız, modele neyi verdiğiniz ve modelin çıktısıyla ne yaptığınız. Yapay zeka sistemlerinin güvenliği bundan daha geniş bir konudur. Model ağırlıklarının çalınması, eğitim verisinin zehirlenmesi, tedarik zinciri riskleri ve yapay zeka sistemlerine özgü güvenlik değerlendirmeleri Yapay zeka güvenliği bölümünde (Bölüm 29) ele alınacak. Bu sayfada katman olarak andığımız girdi ve çıktı süzgeçlerinin, yani korkulukların (**guardrails**) nasıl tasarlandığı, hangi hazır araçların bulunduğu ve nasıl değerlendirildiği ise Guardrails bölümünde (Bölüm 30) ayrıntılı anlatılacak. Araç kullanan ajanların güvenliği de AI ajanları bölümünde (Bölüm 19) yeniden karşınıza çıkacak.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Derinlemesine savunma | Defense in depth | Birbirini tamamlayan birkaç savunma katmanı kurma ilkesi. |
| Etki alanı | Blast radius | Başarılı bir saldırının ulaşabileceği zararın kapsamı. |
| Tehdit modeli | Threat model | Bir sisteme kimin, neden ve hangi yollardan saldırabileceğinin yazılı analizi. |
| Ölümcül üçlü | Lethal trifecta | Özel veri, güvenilmez içerik ve dış iletişimin bir oturumda bir araya gelmesi. |
| Güven sınırı | Trust boundary | Farklı güven düzeyindeki verilerin karşılaştığı yer. |
| En az yetki | Least privilege | Bir bileşene yalnızca işi için gereken en dar yetkiyi verme ilkesi. |
| Kayan pencere | Sliding window | Son belirli süredeki olayları sayan hız sınırı yöntemi. |
| Hız sınırı | Rate limit | Belirli sürede yapılabilecek istek sayısını sınırlama. |
| Günlük | Log | Olayların zaman damgasıyla tutulan kaydı. |
| İzleme | Monitoring | Günlüklerde olağandışı kalıpları arama ve uyarı üretme. |
| İnsan onayı | Human-in-the-loop | Riskli bir eylemden önce son kararı bir insana bırakma. |
| Onay yorgunluğu | Approval fatigue | Çok sık onay istenen kullanıcının okumadan onaylamaya başlaması. |
| Korkuluk | Guardrail | Modelin girdisini ya da çıktısını denetleyip sınırlayan katman. |

## Özet

::: tip Özet
- LLM uygulamalarında tek bir önlem yetmez; savunma katmanlıdır. OWASP 2026'nın mesajı: model kandırılacaktır, sistemi zarar küçük kalacak biçimde kurun.
- Tehdit modeliyle başlayın: neyi koruyorsunuz, kim saldırabilir, hangi yollardan, başarılı bir saldırının sonucu ne olur? Özel veri, güvenilmez içerik ve dış iletişimin bir oturumda birleşmesinden (ölümcül üçlü) kaçının.
- Model, farklı güven düzeyindeki metinleri ayıramaz. Asıl güven sınırını modelin çıkışına, sıradan kodla yazılmış bir araç kapısına koyun.
- Araçları en dar biçimde tanımlayın; araç kapısı izin listesi, kullanıcıya göre sınırlama, güvenilmez bağlamda riskli araçların kapatılması, insan onayı ve hız sınırıyla çalışsın.
- Girdiyi temizleyin, ama asıl güveni çıktı doğrulamasına verin: şema, izinli eylemler, adres süzgeci, sızıntı denetimi ve başka sistemlere aktarırken kaçırma.
- Günlük ve izleme, durdurulamayan saldırıları görmenizi sağlar; günlüklerin kendisi de hassas veridir.
- Kırmızı takımı sürekli bir süreç olarak çalıştırın ve yayından önce kontrol listesini gözden geçirin. Yapay zeka güvenliği Bölüm 29'da, korkuluklar Bölüm 30'da ayrıntılı anlatılacak.
:::

## Kaynaklar

- [OWASP GenAI Security Project: LLM Top 10 (2025)](https://genai.owasp.org/llm-top-10/)
- [OWASP: LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
- [OWASP GenAI LLM Top 10 2026 (GitHub README)](https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/README.md)
- [Help Net Security (2026): OWASP 2026 LLM Top 10: "The model will be fooled"](https://www.helpnetsecurity.com/2026/08/06/owasp-2026-llm-top-10-released/)
- [Simon Willison (2025): The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)
- [Anthropic belgeleri: Mitigate jailbreaks and prompt injections](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks)
- [Microsoft Learn: Planning red teaming for large language models (LLMs) and their applications](https://learn.microsoft.com/en-us/azure/ai-foundry/openai/concepts/red-teaming)
- [NIST (2024): Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence)
- [Python belgeleri: logging modülü](https://docs.python.org/3/library/logging.html)
- [Python belgeleri: collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)
