---
title: Belge ön işleme (Document Preprocessing)
description: Yüklemeden parçalamaya kadar olan ön işleme adımlarının haritası; önerilen sıra ve sıranın kuralları, yanlış sıranın tekilleştirmeyi ve üst veriyi nasıl bozduğu, kaynak türüne göre reçeteler, adım geçmişi ve hat sürümü, ara katmanları saklamak, adımları ölçmek, kişisel veriyi dışarı çıkmadan maskelemek ve bilgi tabanının zehirlenmesine karşı kaynak denetimi.
---

# Belge ön işleme (Document Preprocessing)

Bir belgenin dosya olarak alınmasından parçalara bölünmesine kadar arada bir dizi adım vardır: ayrıştırma, normalleştirme, temizleme, üst veri çıkarma, tekilleştirme ve diğerleri. Bu adımların her biri kendi sayfasında anlatılıyor. Bu sayfa ise bir haritadır: adımların hangi sırayla çalışması gerektiğini, sıra bozulunca neyin kırıldığını ve hangi kaynağın hangi adımlara ihtiyaç duyduğunu gösterir.

::: info Bu konuda
- Ön işleme nerede başlar, nerede biter?
- Adımların haritası
- Sıranın kuralları
- Kaynağa göre reçete
- Ara katmanları saklamak ve hattı sürümlemek
- Ön işlemeyi ölçmek
- Güvenlik: kişisel veri ve zehirlenmiş kaynaklar
:::

## Ön işleme nerede başlar, nerede biter?

[Veri alımı](./data-ingestion) konusunda belgeleri kaynaklarından indekse taşıyan hattın bütününü gördünüz. Ön işleme (**preprocessing**), bu hattın ortasıdır. [Belge yükleme](./document-loading) adımı bir dosyayı, bir web sayfasını ya da bir veritabanı satırını ham bayt olarak getirdikten sonra başlar. [Belgeyi parçalama](./document-chunking) adımı belgeyi getirilebilir parçalara bölmeden hemen önce biter. Aradaki her adımın amacı aynıdır: parçalayıcıya temiz, yapısı korunmuş, üst verisi çıkarılmış ve tekrarlardan arındırılmış bir belge vermek.

Bu adımlar tek tek basittir. Zorluk, birbirlerine bağlı olmalarındadır. Temizlik, üst verinin okunacağı satırı silebilir. Tekilleştirme, temizlikten önce çalışırsa kopyaları göremez. Pahalı bir LLM adımı kopyalar atılmadan çalışırsa aynı belge için iki kez ödeme yaparsınız. Bu sayfanın geri kalanı bu bağımlılıkları anlatıyor.

## Adımların haritası

<RagDocumentPreprocessingMapDiagram />

| Adım | Ne yapar? | Atlanabilir mi? | Sayfa |
| --- | --- | --- | --- |
| Yükleme | Ham baytı ve kaynak sistemin bildiği üst veriyi (adres, sahip, yetki, tarih) getirir | Hayır | [17.22](./document-loading) |
| Ayrıştırma | PDF, HTML ve Word'ü metne ve yapıya (başlık, tablo, sayfa) çevirir | Düz metin ve Markdown'da çok hafif | [17.23](./document-parsing) |
| Bilgi çıkarma | Taranmış sayfalardan OCR ile metin, görsellerden ve tablolardan alan çıkarır | Metin katmanı olan belgelerde evet | [17.24](./document-extraction) |
| Normalleştirme | Unicode, boşluk ve satır sonu farklarını tek düzene getirir | Hayır, ucuzdur | [17.25](./document-normalization) |
| Kurallarla üst veri | Dosya özelliklerinden ve başlık satırlarından tarih, numara, başlık okur | Hayır | [17.29](./metadata-extraction) |
| Temizleme | Üst ve alt bilgiyi, menüleri, kalıp metni ve çıkarma hatalarını atar | Temiz kaynaklarda kısmen | [17.26](./document-cleaning) |
| Kişisel veri maskeleme | E-posta, telefon, kimlik numarası gibi verileri etiketle değiştirir | Kişisel veri yoksa | [Veri kümesi filtreleme](../10-large-language-models/dataset-filtering) |
| Sürümleme | Belgenin aynı kimlikle daha önce gelip gelmediğine ve değişip değişmediğine bakar | Hayır | [17.32](./document-versioning) |
| Tekilleştirme | Farklı belgeler arasında birebir ve neredeyse aynı olanları bulur | Tek kaynaklı küçük koleksiyonlarda | [17.31](./document-deduplication) |
| Sınıflandırma ve LLM ile üst veri | Tür, konu, gizlilik düzeyi; özet ve anahtar sözcükler | Gerekmiyorsa | [17.30](./document-classification), [17.29](./metadata-extraction) |

Bütün bu adımların çıktısı, [Belge üst verisi](./document-metadata) konusunda anlatılan alanlarla birlikte parçalayıcıya gider. Parçalamadan sonra [Belge gömme](./document-embedding) ve [Belge indeksleme](./document-indexing) gelir.

## Sıranın kuralları

Haritadaki sıra keyfi değildir. Altı kuraldan çıkar ve bu kuralları bilirseniz kendi kaynağınız için sırayı kendiniz kurabilirsiniz.

**1. Önce kayıpsız, sonra kayıplı.** Ayrıştırma ve normalleştirme bilgi atmaz; temizleme, maskeleme ve tekilleştirme atar. Kayıplı adımları olabildiğince geç çalıştırın ve her birinden önceki hali saklayın.

**2. Yapıya ihtiyaç duyan adım, yapı kaybolmadan çalışır.** Başlık yolu ("İzin Yönetmeliği > Yıllık izin"), tablolar ve sayfa numaraları ayrıştırıcının verdiği yapıdadır. Metni düz bir dizeye çevirdikten sonra bunları geri kuramazsınız. Web sayfalarında temizlik de HTML yapısı üzerinde yapılır ([Belge temizleme](./document-cleaning)).

**3. Üst veriyi, onu taşıyan satır silinmeden okuyun.** Yürürlük tarihi, belge numarası ve "Gizlidir" işareti çoğu zaman üst bilgi satırlarındadır ve temizlik bu satırları atar.

**4. Karşılaştırmadan önce normalleştirin ve temizleyin.** Tekilleştirme metinlerin özetini karşılaştırır. Yalnızca alt bilgideki oluşturulma saati farklı olan iki kopya, temizlikten önce farklı görünür.

**5. Metin dışarı çıkmadan önce maskeleyin.** Gömme API'sine, bir LLM'e ya da bir sınıflandırma servisine gönderilen her metin kuruluşunuzun dışına çıkar. Kişisel veri maskelenecekse bu adım o çağrılardan önce gelmelidir.

**6. Pahalı adımlar, ucuz eleme adımlarından sonra.** LLM ile sınıflandırma, özet çıkarma ya da [Bağlamsal parçalama](./contextual-chunking) gibi adımlar belge ya da parça başına bir model çağrısıdır. Örneğin Anthropic'in Eylül 2024 tarihli "Introducing Contextual Retrieval" yazısında anlatılan yöntem, her parça için bütün belgeyi ve parçayı modele verip parçaya genellikle 50 ile 100 token'lık bir bağlam ürettirir; bin parçalık bir belge bin model çağrısı demektir. Sürümleme değişmeyen belgeleri, tekilleştirme kopyaları eledikten sonra çalıştırırsanız aynı metin için iki kez ödemezsiniz.

Aşağıdaki kod, 3. ve 4. kuralın çiğnenince neyin kırıldığını gösteriyor. Üç belgemiz var: bir izin yönetmeliği, onun başka bir klasöre kopyalanmış hali ve ayrı bir mazeret izni belgesi. Kopya, aslından yalnızca alt bilgideki oluşturulma saatiyle ayrılıyor. Temizlik burada basitleştirildi: belirli öneklerle başlayan satırları kalıp sayıyor (gerçek yöntem [Belge temizleme](./document-cleaning) konusunda).

```python
import hashlib
import re

belgeler = [
    {"kimlik": "intranet/izin", "metin": "Yürürlük: 01.01.2026\nYıllık izin 14 iş günüdür.\nOluşturulma: 2026-11-03 10:42"},
    {"kimlik": "paylasim/izin-kopya", "metin": "Yürürlük: 01.01.2026\nYıllık izin 14 iş günüdür.\nOluşturulma: 2026-11-28 16:05"},
    {"kimlik": "intranet/mazeret", "metin": "Yürürlük: 01.03.2026\nMazeret izni 3 iş günüdür.\nOluşturulma: 2026-11-03 10:44"},
]
KALIP_ONEKLERI = ("Yürürlük:", "Oluşturulma:")


def ust_veri_cikar(belge):
    eslesme = re.search(r"Yürürlük: (\d{2}\.\d{2}\.\d{4})", belge["metin"])
    belge["yururluk"] = eslesme.group(1) if eslesme else None
    return belge


def temizle(belge):
    satirlar = belge["metin"].split("\n")
    belge["metin"] = "\n".join(s for s in satirlar if not s.startswith(KALIP_ONEKLERI))
    return belge


def tekillestir(liste):
    gorulen, kalan = set(), []
    for belge in liste:
        ozet = hashlib.sha256(belge["metin"].encode("utf-8")).hexdigest()
        if ozet not in gorulen:
            gorulen.add(ozet)
            kalan.append(belge)
    return kalan


def calistir(sira):
    liste = [dict(b) for b in belgeler]
    for adim in sira:
        liste = adim(liste) if adim is tekillestir else [adim(b) for b in liste]
    return [(b["kimlik"], b.get("yururluk")) for b in liste]


print("yanlış:", calistir([tekillestir, temizle, ust_veri_cikar]))
print("doğru :", calistir([ust_veri_cikar, temizle, tekillestir]))
```

```text
yanlış: [('intranet/izin', None), ('paylasim/izin-kopya', None), ('intranet/mazeret', None)]
doğru : [('intranet/izin', '01.01.2026'), ('intranet/mazeret', '01.03.2026')]
```

`ust_veri_cikar`, "Yürürlük:" satırındaki tarihi düzenli ifadeyle (**regular expression**) okuyup belgeye `yururluk` alanı olarak ekliyor. `temizle`, kalıp satırları atıyor. `tekillestir`, her belgenin metninin SHA-256 özetini alıp daha önce görülen bir özeti taşıyan belgeyi atıyor. `calistir`, aynı üç adımı verilen sırayla uyguluyor; `tekillestir` bütün listeyle, diğerleri tek belgeyle çalıştığı için çağrı biçimi farklı.

Yanlış sırada iki hata birden oluştu. Tekilleştirme temizlikten önce çalıştığı için kopya, farklı oluşturulma saati yüzünden ayrı bir belge sayıldı ve üç belge kaldı. Üst veri temizlikten sonra okunduğu için "Yürürlük:" satırı çoktan silinmişti ve bütün tarihler `None` oldu. Hiçbir adım hata vermedi; sonuç sessizce bozuldu. Doğru sırada kopya atıldı ve tarihler korundu.

::: tip Akılda tutun
Ön işleme hatası nadiren bir istisna fırlatır; çoğu zaman sessizce eksik bir alan ya da fazladan bir kopya bırakır. Sırayı kurarken her adım için "bu adım hangi bilgiyi atıyor ve ondan sonra kim o bilgiye ihtiyaç duyuyor?" diye sorun.
:::

## Kaynağa göre reçete

Her kaynak bütün adımlara ihtiyaç duymaz. Bir Markdown wiki sayfasının ayrıştırılacak sayfa yapısı ya da temizlenecek alt bilgisi yoktur; taranmış bir sözleşme ise OCR olmadan hiç metin vermez. Hangi adımın gerektiğini kaynağın türü belirler:

| Kaynak | Mutlaka | Çoğu zaman | Dikkat |
| --- | --- | --- | --- |
| Metin katmanı olan PDF | Ayrıştırma, normalleştirme, üst ve alt bilgi temizliği, satır birleştirme | Tablo çıkarma | Sayfa numarasını üst veride saklayın |
| Taranmış PDF | OCR, normalleştirme, temizlik | El yazısı ve damga için ayrı çıkarma | OCR hatalarını ölçün ([Belgeden bilgi çıkarma](./document-extraction)) |
| Web sayfası | HTML yapısında ana metin çıkarma, gizli öğeleri atma | Site kalıbı temizliği | Aynı sayfa birçok adreste olabilir: tekilleştirme |
| Word belgesi | Ayrıştırma, dosya özelliklerinden üst veri | Değişiklik izleme ve yorumları ayırma | Silinmiş metin izlenen değişikliklerde kalabilir |
| Markdown wiki | Normalleştirme, başlık yolu | Sürümleme | Sayfa geçmişi kaynakta zaten vardır |
| E-posta | İmza ve yasal uyarı temizliği, alıntılanan eski mesajları ayırma | Kişisel veri maskeleme | Aynı yazışma her yanıtta tekrar eder |
| Veritabanı satırı | Alanları okunur bir metne çevirmek | Sınıflandırma | Yapılandırılmış soru için [SQL ile RAG](./sql-rag) daha uygun olabilir |

Kodda bu, kaynak türünden adım listesine giden bir sözlükle kurulabilir. Aşağıdaki hat üç kaynak türü için farklı adımlar çalıştırıyor ve her belgeye hangi adımların, hangi sırayla çalıştığını ve her adımda metnin nasıl kısaldığını yazıyor. Adımlar kısa tutulmak için basitleştirildi.

```python
import re
import unicodedata

HAT_SURUMU = "2026-12-04.1"


def tireleri_birlestir(metin):
    return re.sub(r"(\w+)-\n(\w+)", r"\1\2", metin)


def yasal_uyariyi_at(metin):
    return "\n".join(s for s in metin.split("\n") if not s.startswith("Bu e-posta ve ekleri"))


def normallestir(metin):
    metin = unicodedata.normalize("NFC", metin)
    return re.sub(r"[ \t]+", " ", metin).strip()


def kisisel_veriyi_maskele(metin):
    metin = re.sub(r"[\w.+-]+@[\w-]+\.[\w.]+", "<EPOSTA>", metin)
    return re.sub(r"\b0?5\d{2} ?\d{3} ?\d{2} ?\d{2}\b", "<TELEFON>", metin)


RECETELER = {
    "pdf": [tireleri_birlestir, normallestir, kisisel_veriyi_maskele],
    "eposta": [yasal_uyariyi_at, normallestir, kisisel_veriyi_maskele],
    "wiki": [normallestir],
}


def on_isle(belge):
    metin = belge["ham"]
    gecmis = []
    for adim in RECETELER[belge["tur"]]:
        once = len(metin)
        metin = adim(metin)
        gecmis.append(f"{adim.__name__} {once}->{len(metin)}")
    return {"kimlik": belge["kimlik"], "metin": metin, "hat_surumu": HAT_SURUMU, "adimlar": gecmis}


belgeler = [
    {"kimlik": "yonetmelik.pdf", "tur": "pdf",
     "ham": "İzin talebi  sis-\ntem üzerinden yapılır. Sorular: ik@ornek.com.tr"},
    {"kimlik": "eposta-118", "tur": "eposta",
     "ham": "Raporumu ekte gönderiyorum, ulaşamazsanız 0532 123 45 67.\nBu e-posta ve ekleri gizlidir."},
    {"kimlik": "wiki/vpn", "tur": "wiki",
     "ham": "VPN   istemcisini   kurduktan sonra   yeniden başlatın.  "},
]

for belge in belgeler:
    sonuc = on_isle(belge)
    print(sonuc["kimlik"], "|", sonuc["metin"])
    print("   ", "; ".join(sonuc["adimlar"]))
```

```text
yonetmelik.pdf | İzin talebi sistem üzerinden yapılır. Sorular: <EPOSTA>
    tireleri_birlestir 65->63; normallestir 63->62; kisisel_veriyi_maskele 62->55
eposta-118 | Raporumu ekte gönderiyorum, ulaşamazsanız <TELEFON>.
    yasal_uyariyi_at 88->57; normallestir 57->57; kisisel_veriyi_maskele 57->52
wiki/vpn | VPN istemcisini kurduktan sonra yeniden başlatın.
    normallestir 57->49
```

`RECETELER`, her kaynak türü için çalışacak fonksiyonların listesini tutuyor; Python'da fonksiyonlar da değer olduğu için bir listeye konabilir. `on_isle`, listedeki adımları sırayla uyguluyor ve her adımın adını (`adim.__name__`) ve metnin önceki ve sonraki uzunluğunu `gecmis` listesine yazıyor. Sonuç, metnin yanında `hat_surumu` ve `adimlar` alanlarını da taşıyor.

Wiki sayfası yalnızca normalleştirmeden geçti ve fazla boşlukları gitti. PDF'te bölünmüş "sistem" birleşti ve e-posta adresi maskelendi. E-postada yasal uyarı satırı atıldı ve telefon numarası `<TELEFON>` oldu. Adım geçmişi, sonradan "bu parça neden böyle görünüyor?" sorusunun cevabıdır: hangi adımın ne kadar metin attığını tek bakışta görürsünüz.

::: warning Maskeleme de bilgi atar
PDF'teki `ik@ornek.com.tr` bir kişinin değil, kurumun genel adresidir ve kullanıcı tam olarak "İK'ya nasıl yazarım?" diye sorabilir. Kör bir maskeleme kuralı bu bilgiyi de siler. Maskelemeyi kaynak türüne göre ayarlayın: kurumsal iletişim adreslerini bir izin listesinde tutun, kişisel adresleri ve numaraları maskeleyin. Maskelemenin ne kadar metin değiştirdiğini de diğer adımlar gibi ölçün.
:::

## Ara katmanları saklamak ve hattı sürümlemek

Ön işleme kuralları değişir: yeni bir PDF şablonu gelir, bir temizlik kuralı fazla metin atıyordur, parça boyutunu değiştirmek istersiniz, daha iyi bir gömme modeli çıkar. Her değişiklikte bütün koleksiyonu kaynaktan yeniden indirip baştan işlemek pahalıdır ve bazen imkansızdır: kaynak sistem eski belgeyi artık vermiyor olabilir. Bunun çözümü, her adımın çıktısını ayrı bir katman olarak saklamaktır.

<RagDocumentPreprocessingLayersDiagram />

Her katman, kendisini üreten adımın sürümüyle birlikte yazılır. Temizlik kuralı değişince ham baytı ve ayrıştırılmış yapıyı yeniden üretmezsiniz; temiz metin katmanından başlayıp sonrasını üretirsiniz. Gömme modeli değişince yalnızca vektörler yeniden hesaplanır ([Yeniden indeksleme](./re-indexing)). Yukarıdaki koddaki `hat_surumu` alanı bu işe yarar: indeksteki her parçanın hangi kurallarla üretildiğini bilirsiniz ve "2026-12-04.1'den eski bütün parçaları yeniden üret" diyebilirsiniz.

Çerçeveler de aynı fikri kullanır. LlamaIndex'in `IngestionPipeline` belgelerine göre (Aralık 2026) hatta bir belge deposu (`docstore`) ve bir vektör deposu bağlandığında her belge kimliği için belgenin özet değeri saklanır: aynı kimlik aynı özetle gelirse belge atlanır, özet değişmişse yeniden işlenip indekste güncellenir.

Bunun işlemesi için adımların iki özelliği olmalıdır. Her adım **belirlenimci** (**deterministic**) olmalıdır: aynı girdiye her çalıştırmada aynı çıktıyı vermelidir. Rastgelelik ya da o anki saat çıktıya girerse, değişmeyen bir belge her çalıştırmada değişmiş görünür ve [Artımlı indeksleme](./incremental-indexing) bütün koleksiyonu yeniden işler. Her adım **eş etkili** (**idempotent**) de olmalıdır: iki kez çalıştırmak bir kez çalıştırmakla aynı sonucu vermelidir. Maskelenmiş bir metni yeniden maskelemek `<EPOSTA>` etiketini bozmamalıdır. LLM kullanan adımlar belirlenimci değildir; onların çıktısını, girdi metninin özetiyle anahtarlanmış bir önbellekte saklayın ki aynı metin için model yeniden çağrılmasın.

::: tip Akılda tutun
Ham baytı, ayrıştırılmış yapıyı ve temiz metni ayrı katmanlar olarak saklayın ve her katmana onu üreten adımın sürümünü yazın. Bir kural değişince yalnızca o kuraldan sonrasını yeniden üretirsiniz.
:::

## Ön işlemeyi ölçmek

Ön işleme hatalarının çoğu sessizdir, bu yüzden onları ancak ölçerek görürsünüz. Üç düzeyde ölçüm yapın.

**Adım düzeyinde:** Her adım için belge başına atılan ya da değiştirilen karakter oranını, boş kalan belge sayısını ve hata veren belge sayısını kaydedin. Yukarıdaki adım geçmişi tam olarak bu veriyi üretir. Oranlar bir gün birden değişirse kaynakta bir şey değişmiştir.

**Örnek düzeyinde:** Her kaynak türünden rastgele birkaç belgeyi ham ve işlenmiş halleriyle yan yana okuyun. Bir insanın beş dakikada fark ettiği bozukluk, ölçülerin aylarca kaçırdığı bir şey olabilir: bütün tabloların tek satıra yapışması, Türkçe karakterlerin bozulması, başlıkların kaybolması.

**Sistem düzeyinde:** Bir ön işleme değişikliğinin asıl ölçüsü, getirme kalitesidir. Aynı test sorularıyla değişiklikten önce ve sonra duyarlılığı ölçün ([Getirme değerlendirmesi](./retrieval-evaluation), [RAG değerlendirmesi](./rag-evaluation)). Temiz görünen ama getirmeyi kötüleştiren bir değişiklik geri alınmalıdır.

::: warning Bir adımı yalnızca örnek belgede denemek
Bir temizlik ya da ayrıştırma kuralını elinizdeki tek bir örnek belgeyle yazmak kolaydır. Ama kural bütün koleksiyona uygulanır ve başka şablonlarda bambaşka davranabilir. Her kuralı, her kaynak türünden alınmış bir örnek kümesinde çalıştırın ve bu kümeyi her değişiklikte yeniden kullanın; bu küme ön işlemenin test kümesidir.
:::

## Güvenlik: kişisel veri ve zehirlenmiş kaynaklar

::: danger Kişisel veri, maskeleme adımından önce dışarı çıkmamalı
Hattınız bir gömme API'si, bir LLM ile üst veri çıkarma ya da bağlamsal parçalama kullanıyorsa, maskelemeden önceki her adım ham metni bu servislere gönderebilir. Örneğin sınıflandırmayı maskelemeden önce barındırılan bir LLM ile yaparsanız, çalışanların telefon numaraları ve sağlık raporları sağlayıcının sunucularına gider. Maskelemeyi kuruluşunuzun dışına metin gönderen ilk adımdan önce çalıştırın ve bunu hattın bir testiyle güvenceye alın: hat, maskeleme adımı olmadan dış servis çağıran bir reçeteyi çalıştırmayı reddetmelidir. Bu önlem işe yarar, çünkü sıra kuralını bir insanın hatırlamasına değil, koda bağlar. İndekse giren kişisel verinin silinmesi ayrıca [Belge silme](./document-deletion) konusunda.
:::

::: danger Bilgi tabanını zehirlemek için birkaç belge yeter
RAG sistemi, indekse giren her belgeye güvenir. Zou ve arkadaşlarının "PoisonedRAG" çalışması (arXiv, 2024; USENIX Security 2025), milyonlarca metin içeren bir bilgi tabanına hedef soru başına yalnızca beş kötü niyetli metin eklemenin yüzde 90 saldırı başarısına ulaştığını bildirdi. OWASP'ın LLM uygulamaları için 2025 listesi de aynı riski "vektör ve gömme zayıflıkları" başlığında anlatır ve yalnızca güvenilir ve doğrulanmış kaynaklardan veri kabul etmeyi önerir. Ön işleme hattı, bir belgenin indekse girip girmeyeceğine karar verilen yerdir. Kimin hangi kaynağa belge ekleyebildiğini sınırlayın, her belgenin kaynağını ve yükleyenini üst veride saklayın ve herkesin yazabildiği kaynakları (açık wikiler, müşteri yüklemeleri, web) ayrı indekslerde ve ayrı güven düzeyiyle tutun. Bu, saldırganın yazabildiği metni getirmenin kendiliğinden güvendiği metinden ayırır ve bir saldırı fark edildiğinde etkilenen belgeleri kaynağa göre bulup silmenizi sağlar.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ön işleme | preprocessing | Yükleme ile parçalama arasındaki bütün dönüştürme adımları. |
| Hat | pipeline | Bir girdiyi sırayla işleyen adımlar dizisi. |
| Reçete | recipe | Bir kaynak türü için çalışacak adımların sıralı listesi. |
| Kayıplı adım | lossy step | Metinden bilgi atan ve geri alınamayan adım. |
| Belirlenimci | deterministic | Aynı girdiye her zaman aynı çıktıyı veren. |
| Eş etkili | idempotent | İki kez uygulanınca bir kez uygulanmakla aynı sonucu veren. |
| Hat sürümü | pipeline version | Bir çıktının hangi kurallarla üretildiğini gösteren etiket. |
| Bilgi tabanını zehirleme | knowledge base poisoning | İndekse kötü niyetli belge sokarak cevapları yönlendirme. |

## Özet

::: tip Özet
- Ön işleme, yüklemeden sonra başlayıp parçalamadan önce biten adımlar dizisidir; her adımın kendi sayfası vardır, bu sayfa onların sırasını anlatır.
- Sıranın kuralları: önce kayıpsız sonra kayıplı adımlar; yapıya ihtiyaç duyan adım yapı kaybolmadan; üst veri, onu taşıyan satır silinmeden; tekilleştirme normalleştirme ve temizlikten sonra; maskeleme metin dışarı çıkmadan önce; pahalı adımlar ucuz elemelerden sonra.
- Yanlış sıra hata vermez, sessizce bozar: örnekte kopya kaldı ve bütün yürürlük tarihleri kayboldu.
- Her kaynak türü kendi reçetesine ihtiyaç duyar; adım geçmişini ve hat sürümünü her belgeye yazın.
- Ham bayt, ayrıştırılmış yapı ve temiz metni ayrı katmanlar olarak saklayın; adımları belirlenimci ve eş etkili yazın.
- Ön işlemeyi adım, örnek ve sistem düzeyinde ölçün; asıl ölçü getirme kalitesidir.
- Kişisel veriyi dış servislerden önce maskeleyin ve kaynak denetimiyle bilgi tabanını zehirlenmeye karşı koruyun.
:::

## Kaynaklar

- [Unstructured belgeleri: Document elements and metadata](https://docs.unstructured.io/open-source/concepts/document-elements)
- [Anthropic (2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [Zou ve arkadaşları (2024): PoisonedRAG: Knowledge Corruption Attacks to Retrieval-Augmented Generation of Large Language Models (arXiv)](https://arxiv.org/abs/2402.07867)
- [OWASP Top 10 for LLM Applications 2025: LLM08 Vector and Embedding Weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/)
- [LlamaIndex belgeleri: Ingestion Pipeline](https://developers.llamaindex.ai/python/framework/module_guides/loading/ingestion_pipeline/)
