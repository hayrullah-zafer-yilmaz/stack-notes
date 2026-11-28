---
title: Kurumsal RAG (Enterprise RAG)
description: Kurum içi RAG; izinleri kaynak sistemlerden eşitlemek, iç içe gruplar ve sorgu anında filtre, izin değişikliğinin gecikmesi ve son kontrol, ölçekte bağlayıcılar, zincirlenmiş denetim kaydı, veri yönetişimi, kişisel verinin kopyaları ve maskelenmesi, KVKK, GDPR ve AB Yapay Zeka Yasası'nın RAG'e dokunan noktaları, veri yerleşimi ve aşırı paylaşım riski.
---

# Kurumsal RAG (Enterprise RAG)

Bir şirketin çalışanları için kurulan RAG asistanı, onlarca kaynaktan beslenir: belge yönetim sistemi, wiki, e-posta, destek talepleri, müşteri kayıtları. Bu kaynakların her birinin kendi izin düzeni vardır ve asistan bu düzeni bozmamalıdır: bir çalışan, kaynağında açamadığı bir belgeyi asistan aracılığıyla da görememelidir. Bunun üstüne kim neyi sordu, cevap hangi belgeye dayandı, kişisel veriler nerede duruyor ve hangi ülkede işleniyor gibi sorular eklenir. Bu sayfada kurumsal RAG'in (**enterprise RAG**) bu gereksinimlerini ve her birinin RAG hattında nasıl karşılandığını göreceksiniz.

::: info Bu konuda
- Kurumsal RAG'i farklı kılan ne?
- Yetkiyi kaynaktan eşitlemek
- Ölçekte bağlayıcılar
- Denetim kaydı
- Veri yönetişimi
- Kişisel veriler
- Hukuki çerçeve: KVKK, GDPR ve AB Yapay Zeka Yasası
- Veri yerleşimi
- Tuzaklar ve güvenlik
:::

## Kurumsal RAG'i farklı kılan ne?

Bir öğrenme projesindeki RAG ile bir kurumdaki RAG aynı hattı kullanır: veri alımı, parçalama, getirme, üretim. Farkı, bu hattın etrafına eklenen gereksinimler yaratır:

- **Çok sayıda kaynak:** Her kaynak için ayrı bir bağlayıcı (**connector**) gerekir; her bağlayıcının kendi API'si, hız sınırı ve hata biçimleri vardır.
- **Kaynağın izinleri:** Her belgenin kimlerin görebileceği kaynakta tanımlıdır ve RAG bu izinlere uymalıdır.
- **Hesap verebilirlik:** Bir cevabın neden öyle verildiği sonradan açıklanabilmelidir. Bu, ayrıntılı ve değiştirilemez bir denetim kaydı (**audit log**) ister.
- **Veri yönetişimi:** Hangi kaynağın indekse alınacağına, ne kadar saklanacağına ve kimin sorumlu olduğuna kurum karar verir.
- **Kişisel veri ve mevzuat:** Belgelerde çalışan, müşteri ve hasta verileri vardır; bunların işlenmesi yasalarla düzenlenir.

Kurumların birçok müşteriye hizmet veren bir ürün kurduğu durum, yani kiracıların birbirinden yalıtılması, [Çok kiracılı RAG](./multi-tenant-rag) konusunda anlatıldı. Bu sayfa tek bir kurumun içindeki yetki ve yönetişim sorunlarına odaklanır.

## Yetkiyi kaynaktan eşitlemek

Kurumsal RAG'de yetkinin tek doğru kaynağı, belgenin geldiği sistemdir. Asistan kendi izin düzenini kurmaz; kaynağınkini kopyalar ve uygular. Bunun için iki şey yapılır:

1. **Veri alımında:** Bağlayıcı her belgeyle birlikte onun izin listesini (**access control list**, **ACL**) de okur ve belgenin her parçasına, görmeye yetkili kullanıcı ve grupların listesini üst veri olarak yazar.
2. **Sorgu anında:** Kullanıcının hangi gruplara üye olduğu kimlik sağlayıcıdan (**identity provider**) çözülür ve getirme yalnızca bu kimliklerden en az birine açık parçalarla sınırlanır. Bu bir üst veri filtresidir; RAG'deki yeri [RAG'de üst veri filtreleme](./metadata-filtering) konusunda anlatıldı.

Filtrenin getirmede uygulanması önemlidir. Yetkisiz bir parça bağlama bir kez girerse, model onun içeriğini cevaba taşıyabilir; cevabı üretildikten sonra temizlemeye çalışmak güvenilir değildir.

Hazır kurumsal asistanlar da bu ilkeyle çalışır. Microsoft'un Microsoft 365 Copilot belgesi (Kasım 2026'da güncellenen sürüm), Copilot'un yalnızca kullanıcının en azından görüntüleme izni olduğu kurum verisini gösterdiğini ve anlamsal indeksin, bilgiye dayandırma sürecinin yalnızca o anki kullanıcının erişebildiği içeriğe erişmesi için kullanıcı kimliğine dayalı erişim sınırına uyduğunu yazar. Aynı belge, Graph bağlayıcılarıyla gelen dış verinin de ancak kullanıcının erişim izni varsa cevaplarda kullanılabildiğini söyler.

İki ayrıntı işi zorlaştırır. Birincisi, gruplar iç içedir: bir kullanıcı bir gruba, o grup da başka bir gruba üye olabilir. İkincisi, izinler değişir ve bu değişikliğin indekse ulaşması zaman alır. Aşağıdaki kod ikisini birlikte gösteriyor. Maaş tablosunda Murat'ın erişimi kaynak sistemde az önce kaldırıldı, ama indeksteki izin kopyası henüz güncellenmedi.

```python
# Kimlik sağlayıcıdaki gruplar: grup -> üyeler (üye bir kullanıcı ya da başka bir grup olabilir).
gruplar = {
    "finans": {"zeynep", "ik-ortak"},
    "ik-ortak": {"murat"},
    "tum-calisanlar": {"zeynep", "murat", "ali"},
}

# İndeksteki parçalar ve veri alımında kaynaktan kopyalanan izin listeleri.
indeks = [
    {"kimlik": "butce-2027", "izinli": {"finans"}},
    {"kimlik": "yemek-menusu", "izinli": {"tum-calisanlar"}},
    {"kimlik": "maas-tablosu", "izinli": {"murat"}},
]

# Kaynak sistemdeki güncel izinler: maaş tablosunda Murat'ın erişimi az önce kaldırıldı.
kaynak_izinleri = {"butce-2027": {"finans"}, "yemek-menusu": {"tum-calisanlar"}, "maas-tablosu": set()}


def kimlikler(kullanici):
    """Kullanıcıyı ve dolaylı üyesi olduğu bütün grupları döndürür."""
    sonuc, degisti = {kullanici}, True
    while degisti:
        degisti = False
        for grup, uyeler in gruplar.items():
            if grup not in sonuc and uyeler & sonuc:
                sonuc.add(grup)
                degisti = True
    return sonuc


def getir(kullanici, son_kontrol=False):
    benim = kimlikler(kullanici)
    adaylar = [p["kimlik"] for p in indeks if p["izinli"] & benim]          # indeksteki kopyayla filtre
    if son_kontrol:
        adaylar = [k for k in adaylar if kaynak_izinleri[k] & benim]       # kaynağa son kez sor
    return adaylar


print("murat kimlikleri:", sorted(kimlikler("murat")))
print("murat, yalnızca indeks  :", getir("murat"))
print("murat, son kontrolle    :", getir("murat", son_kontrol=True))
print("ali, yalnızca indeks    :", getir("ali"))
```

```text
murat kimlikleri: ['finans', 'ik-ortak', 'murat', 'tum-calisanlar']
murat, yalnızca indeks  : ['butce-2027', 'yemek-menusu', 'maas-tablosu']
murat, son kontrolle    : ['butce-2027', 'yemek-menusu']
ali, yalnızca indeks    : ['yemek-menusu']
```

`kimlikler` fonksiyonu, kullanıcıyı içeren grupları ve o grupları içeren grupları, yeni bir şey eklenmeyene kadar topluyor. Murat doğrudan yalnızca `ik-ortak` grubundadır, ama `ik-ortak` da `finans` grubunun üyesi olduğu için Murat 2027 bütçesini görebiliyor. İç içe grupları çözmeyen bir sistem bu belgeyi Murat'tan saklar; bu kez de yetkili bir kullanıcı cevap alamaz.

Asıl sorun ikinci satırda. İndeksteki izin kopyası eski olduğu için Murat, erişimi kaldırılmış maaş tablosunu hala alıyor. Bu durum, izin değişikliğinin bağlayıcı tarafından okunup indekse yazılmasına kadar sürer. Üçüncü satır bir çözümü gösteriyor: getirmeden sonra, bağlama girecek az sayıdaki parça için kaynağa "bu kullanıcı bu belgeyi hala görebilir mi?" diye son bir kez sorulur. Bu son kontrol yalnızca birkaç parça için yapıldığından maliyeti sınırlıdır. Ama kaynağın bunu soracak bir API'si olmalı ve bu API'nin gecikmesi cevaba eklenir.

<RagEnterpriseRagPermissionSyncDiagram />

::: tip Akılda tutun
İzinleri kaynaktan kopyalayın, kullanıcının iç içe gruplarını çözün ve filtreyi getirmede uygulayın. İzin değişiklikleri indekse geç ulaşır; hassas kaynaklar için bağlama girecek parçaları kaynağa bir kez daha sorun.
:::

## Ölçekte bağlayıcılar

Bir kurumda onlarca kaynak ve milyonlarca belge olabilir. Bağlayıcıların her gece bütün belgeleri baştan okuması hem yavaş hem kaynak sistemlere yüktür. Ölçekte çalışan bir bağlayıcının birkaç özelliği vardır:

- **Artımlı eşitleme:** Kaynak sistemin değişiklik API'sini kullanarak yalnızca son eşitlemeden beri değişen belgeleri okur. Genel yöntem [Artımlı indeksleme](./incremental-indexing) konusunda.
- **Yalnızca izin değişikliklerini de yakalar:** Bir belgenin içeriği aynı kalıp yalnızca izni değişebilir. Bağlayıcı bunu ayrı bir değişiklik olarak yakalamalı ve belgeyi yeniden gömmeden yalnızca parçaların izin alanını güncellemelidir.
- **Silmeleri yakalar:** Kaynakta silinen bir belge indekste kalırsa, artık var olmayan bir belge cevaplara girmeye devam eder. Silme tespiti çoğu zaman eklemelerden daha zordur; bazı API'ler silmeleri hiç bildirmez ve dönemsel bir tam karşılaştırma gerekir. Ayrıntılar [Belge silme](./document-deletion) konusunda.
- **Hız sınırlarına uyar:** Kaynak sistemlerin API'leri istek sayısını sınırlar. Bağlayıcı sınıra takıldığında bekleme süresini giderek artırarak yeniden dener ve kaynağı aşırı yüklememek için kendi hızını sınırlar.
- **İzlenir:** Her bağlayıcı için son başarılı eşitleme zamanı, bekleyen değişiklik sayısı, hata oranı ve indeksteki belge sayısı izlenir. Sessizce duran bir bağlayıcı, indeksin günlerce eskimesine yol açar.

Bağlayıcıların okuduğu biçimlerin çeşitliliği (PDF, sunum, tablo, e-posta) ayrı bir iştir; [Belge yükleme](./document-loading) ve [Belge ayrıştırma](./document-parsing) konularında anlatılıyor.

## Denetim kaydı

Bir kurumsal asistanın cevabı yanlış ya da uygunsuz çıktığında, bunun nedenini sonradan bulabilmeniz gerekir. Kullanıcı hangi yetkiyle sordu, hangi parçalar getirildi, hangisine atıf yapıldı, hangi model ve hangi prompt sürümü kullanıldı? Bu bilgileri her istek için bir denetim kaydına yazarsınız. OWASP'ın 2025 tarihli LLM risk listesi de vektör ve gömme zayıflıkları başlığında, şüpheli davranışı fark edip müdahale edebilmek için getirme etkinliğinin ayrıntılı ve değiştirilemez kayıtlarının tutulmasını önerir.

Bir denetim kaydının değeri, değiştirilemez olmasından gelir. Kayıtları yalnızca eklemeye izin veren bir depoya yazmak temel önlemdir. Aşağıdaki kod bir adım daha atıyor: her kaydın özetini (**hash**), bir önceki kaydın özetiyle birlikte hesaplıyor. Böylece kayıtlar bir zincir oluşturur ve geçmişteki bir kaydı değiştirmek, ondan sonraki bütün özetleri geçersiz kılar.

```python
import hashlib
import json


def kayit_ekle(gunluk, olay):
    onceki = gunluk[-1]["ozet"] if gunluk else "0" * 64
    govde = json.dumps(olay, sort_keys=True, ensure_ascii=False)
    ozet = hashlib.sha256((onceki + govde).encode()).hexdigest()
    gunluk.append({"olay": olay, "onceki": onceki, "ozet": ozet})


def dogrula(gunluk):
    onceki = "0" * 64
    for sira, kayit in enumerate(gunluk):
        govde = json.dumps(kayit["olay"], sort_keys=True, ensure_ascii=False)
        if kayit["onceki"] != onceki or kayit["ozet"] != hashlib.sha256((onceki + govde).encode()).hexdigest():
            return f"kayıt {sira} bozulmuş"
        onceki = kayit["ozet"]
    return "zincir sağlam"


gunluk = []
kayit_ekle(gunluk, {"zaman": "2026-12-04T09:12:03Z", "kullanici": "murat", "sorgu": "q-8812",
                    "filtre": ["finans", "ik-ortak", "murat", "tum-calisanlar"],
                    "getirilen": ["butce-2027"], "atif": ["butce-2027"], "model": "model-a", "prompt_surumu": "v14"})
kayit_ekle(gunluk, {"zaman": "2026-12-04T09:13:41Z", "kullanici": "ali", "sorgu": "q-8813",
                    "filtre": ["ali", "tum-calisanlar"],
                    "getirilen": ["yemek-menusu"], "atif": [], "model": "model-a", "prompt_surumu": "v14"})
print(dogrula(gunluk), "| son özet:", gunluk[-1]["ozet"][:16])

gunluk[0]["olay"]["getirilen"] = []  # biri izini silmeye çalışıyor
print(dogrula(gunluk))
```

```text
zincir sağlam | son özet: 9d59b2571743b742
kayıt 0 bozulmuş
```

`json.dumps(..., sort_keys=True)` her kaydı alanları her zaman aynı sırada olan bir metne çeviriyor; aynı içerik her seferinde aynı özeti verir. İlk kaydın "önceki özeti" 64 sıfırdır. Biri ilk kayıttaki "getirilen" alanını boşaltarak Murat'ın bütçe belgesini aldığı izini silmeye çalıştığında, `dogrula` bunu hemen yakaladı. Saldırgan özetleri de yeniden hesaplayabilir; bu yüzden son özeti düzenli aralıklarla ayrı bir yere (başka bir sisteme ya da yalnızca eklemeye izin veren bir depoya) yazmak zinciri gerçekten bağlayıcı kılar.

Kayıttaki `sorgu` alanı sorunun kendisi değil, bir kimliktir. Kullanıcıların soruları kişisel veri içerebilir. Soru metnini erişimi daha sıkı sınırlanmış ayrı bir depoda tutmak ve denetim kaydında ona kimlikle başvurmak, kaydın kendisini daha geniş bir ekibe açabilmenizi sağlar. Denetim kayıtlarının ne kadar saklanacağı da bir yönetişim kararıdır.

## Veri yönetişimi

Veri yönetişimi (**data governance**), verinin kim tarafından, hangi amaçla, ne kadar süre ve hangi kurallarla kullanılacağına dair kurumsal kararların bütünüdür. Yapay zeka sistemleri için genel çerçeve [Yapay zeka yönetişimi](../03-fundamentals/governance) konusunda. RAG'de bu kararlar somut sorulara dönüşür:

- **Hangi kaynaklar indekse girer?** Her kaynağın bir sahibi olmalı ve kaynağın asistana bağlanmasını o onaylamalıdır. "Bütün paylaşılan klasörleri bağla" bir yönetişim kararı değildir.
- **Hangi gizlilik düzeyleri dışarıda kalır?** Belgelere gizlilik etiketleri verilmişse (genel, iç, gizli, çok gizli), bazı düzeyler indekse hiç alınmayabilir. Etiketlerin nasıl üretildiği [Belge sınıflandırma](./document-classification) konusunda.
- **Ne kadar saklanır?** Kaynakta saklama süresi dolan bir belge indekste de silinmelidir. Önbellekler ve denetim kayıtları için de süreler tanımlanır.
- **Hangi model ve prompt kullanılıyor?** Modelin ya da prompt'un değişmesi cevapları değiştirir. Her değişiklik sürümlenir ([Prompt sürümleme](../15-prompt-engineering/prompt-versioning)), yayından önce bir değerlendirme kümesiyle ölçülür ([RAG değerlendirmesi](./rag-evaluation)) ve denetim kaydına sürüm numarasıyla yazılır.

## Kişisel veriler

Kişisel veri, kimliği belirli ya da belirlenebilir bir gerçek kişiye ait her türlü bilgidir. Kurumsal belgelerde her yerdedir: imza bloklarında, müşteri yazışmalarında, insan kaynakları kayıtlarında. Bir kişisel veri RAG sistemine girdiğinde tek bir yerde durmaz; kaynak belgenin yanında parça metninde, gömme vektöründe, önbelleklerde, denetim kayıtlarında ve yedeklerde kopyaları oluşur. Vektörün kendisinin de metni büyük ölçüde ele verebildiği, [Çok kiracılı RAG](./multi-tenant-rag) konusunda anlatıldı.

<RagEnterpriseRagDataCopiesDiagram />

Bu kopyaları azaltmanın en etkili yolu, gerekmeyen kişisel veriyi veri alımında maskelemektir. Bir destek asistanının, müşterinin kimlik numarasını ya da telefonunu bilmesi gerekmez; sorunun konusunu bilmesi yeter. Aşağıdaki kod üç tür veriyi maskeliyor: e-posta adreslerini, Türkiye'deki cep telefonu numaralarını ve T.C. kimlik numaralarını. Kimlik numaraları için yalnızca "11 hane" kuralına bakmak, sipariş numarası gibi her 11 haneli sayıyı da maskeler. Bu yüzden kod, numaranın son iki hanesinin kamuya açık sağlama kurallarına uyup uymadığını da kontrol ediyor. Örnekteki 10000000146, bu kurallara uyan ve örneklerde sık kullanılan bir deneme numarasıdır.

```python
import re


def tckn_gecerli_mi(no):
    """T.C. kimlik numarasının sağlama kuralları: 11 hane, ilk hane 0 değil, 10. ve 11. haneler hesaplanır."""
    if len(no) != 11 or not no.isdigit() or no[0] == "0":
        return False
    h = [int(c) for c in no]
    onuncu = ((h[0] + h[2] + h[4] + h[6] + h[8]) * 7 - (h[1] + h[3] + h[5] + h[7])) % 10
    on_birinci = sum(h[:10]) % 10
    return h[9] == onuncu and h[10] == on_birinci


def maskele(metin):
    metin = re.sub(r"[\w.+-]+@[\w-]+(\.[\w-]+)+", "[E-POSTA]", metin)
    metin = re.sub(r"(\+90\s?)?0?5\d{2}\s?\d{3}\s?\d{2}\s?\d{2}", "[TELEFON]", metin)
    return re.sub(r"\b\d{11}\b", lambda m: "[TCKN]" if tckn_gecerli_mi(m.group()) else m.group(), metin)


ornek = ("Başvuru sahibi: 10000000146, e-posta ayse.yilmaz@ornek.com.tr, tel 0532 123 45 67. "
         "Sipariş no: 12345678901.")
print(maskele(ornek))
```

```text
Başvuru sahibi: [TCKN], e-posta [E-POSTA], tel [TELEFON]. Sipariş no: 12345678901.
```

Kimlik numarası, e-posta ve telefon maskelendi; sağlama kurallarına uymayan sipariş numarası olduğu gibi kaldı. Kurallı maskeleme hızlı ve öngörülebilirdir, ama yalnızca biçimi belli verileri yakalar. Ad, adres ya da "geçen ay ameliyat olan muhasebe müdürümüz" gibi dolaylı tanımlamalar için adlandırılmış varlık tanıma (**named entity recognition**, **NER**) modelleri kullanılır; bunlar da hatasız değildir. Maskelemeyi bir güvenlik katmanı olarak görün, tek önlem olarak değil.

::: warning Maskeleme cevabın işine yarayan bilgiyi de silebilir
Bir insan kaynakları asistanı, çalışanın kendi izin bakiyesini sorduğunda adını ve sicil numarasını bilmek zorundadır. Kişisel veriyi her yerde maskelemek yerine, hangi kaynakta hangi alanın gerçekten gerektiğine karar verin. Gereken yerde veriyi maskelemek yerine erişimini sınırlayın; gerekmeyen yerde baştan almayın.
:::

## Hukuki çerçeve: KVKK, GDPR ve AB Yapay Zeka Yasası

Bu bölüm hukuki tavsiye değildir; RAG tasarımına dokunan noktaları, mevzuatın kendisinden doğrulanabildiği kadarıyla özetler. Kendi sisteminiz için kurumunuzun hukuk ve veri koruma birimine danışın.

**KVKK.** Türkiye'de kişisel verilerin işlenmesi, 7 Nisan 2016 tarihli Resmi Gazete'de yayımlanan 6698 sayılı Kişisel Verilerin Korunması Kanunu ile düzenlenir. Kanunun 4. maddesindeki genel ilkeler arasında verilerin belirli, açık ve meşru amaçlar için işlenmesi, işlendikleri amaçla bağlantılı, sınırlı ve ölçülü olması ve yalnızca gerekli süre kadar saklanması vardır. 7. madde, işlenmesini gerektiren sebepler ortadan kalktığında kişisel verilerin resen ya da ilgili kişinin talebiyle silinmesini, yok edilmesini ya da anonim hale getirilmesini öngörür. 12. madde, veri sorumlusuna verilere hukuka aykırı erişimi önlemek için gerekli teknik ve idari tedbirleri alma yükümlülüğü getirir. Yurt dışına aktarımı düzenleyen 9. madde 2024'te 7499 sayılı Kanunla değiştirildi; harici bir gömme ya da LLM servisine veri göndermeden önce bu maddenin güncel halini ve ikincil düzenlemeleri inceleyin.

**GDPR.** Avrupa Birliği'nin Genel Veri Koruma Tüzüğü (Tüzük (AB) 2016/679), 5. maddesinde veri en aza indirme (verinin amaç için gerekli olanla sınırlı olması) ve saklama sınırlaması (kişiyi tanımlamaya izin veren biçimde gerekenden uzun tutulmaması) ilkelerini sayar. Aynı madde, veri sorumlusunun bu ilkelere uyduğunu gösterebilmesini de ister; denetim kaydı ve yönetişim kararlarının belgelenmesi burada işe yarar. 17. madde silme hakkını ("unutulma hakkı") düzenler.

RAG için iki ilkenin somut bir sonucu vardır. Veri en aza indirme, gerekmeyen kişisel veriyi indekse hiç almamayı ya da maskelemeyi destekler. Silme hakkı ise bir silme talebinin yukarıdaki şekilde görülen bütün kopyalara ulaşmasını gerektirir: parça, vektör, önbellek ve yedekler dahil.

**AB Yapay Zeka Yasası.** Tüzük (AB) 2024/1689, Avrupa Komisyonu'nun 27 Kasım 2026'da güncellenen sayfasına göre 1 Ağustos 2024'te yürürlüğe girdi ve bazı istisnalarla 2 Ağustos 2026'dan beri uygulanıyor. Yasaklanan uygulamalar ve yapay zeka okuryazarlığı yükümlülükleri 2 Şubat 2025'ten, genel amaçlı yapay zeka modellerine ilişkin yükümlülükler 2 Ağustos 2025'ten beri uygulanıyor. Aynı sayfaya göre 27 Temmuz 2026'da yürürlüğe giren bir değişiklikle, Ek III'teki yüksek riskli kullanım alanları (örneğin istihdam ve eğitim) için kurallar 2 Aralık 2027'ye, düzenlenmiş ürünlere gömülü yüksek riskli sistemler için kurallar 2 Ağustos 2028'e ertelendi.

Kurumsal bir RAG asistanını en doğrudan ilgilendiren hükümlerden biri 50. maddedir: insanlarla doğrudan etkileşime giren yapay zeka sistemlerinin sağlayıcıları, makul ölçüde bilgili ve dikkatli bir kişi için bu açık değilse, kişilerin bir yapay zeka sistemiyle etkileşimde olduklarını öğrenecekleri biçimde sistemi tasarlamalıdır. Bir asistanın yüksek riskli sayılıp sayılmadığı ise teknolojisine değil kullanım amacına bağlıdır. Belge arayıp özetleyen bir asistan ile işe alım kararlarında kullanılan bir sistem aynı RAG hattını kullanabilir ama yasa karşısında aynı yerde durmaz.

## Veri yerleşimi

Veri yerleşimi (**data residency**), verinin hangi coğrafi bölgede saklandığı ve işlendiğidir. Bir RAG sisteminde veri yalnızca indeksin durduğu yerde işlenmez. Gömme vektörü hesaplamak için parça metni bir gömme servisine, cevap üretmek için bağlam bir LLM servisine gider. Denetim kayıtları ve önbellekler başka bir bölgede tutulabilir. Bunların her biri ayrı bir veri işleme ve gerekirse ayrı bir aktarım değerlendirmesidir.

Sağlayıcıların sözleri bölgeye ve modele göre değişebilir. Örneğin Microsoft'un yukarıda anılan belgesi, AB'deki kullanıcılar için Copilot trafiğinin AB Veri Sınırı içinde kaldığını, ama yoğun dönemlerde dünya genelindeki trafiğin başka bölgelerde işlenebileceğini yazar. Aynı belge, Copilot içinde alt işleyen olarak sunulan Anthropic modellerinin şu anda AB Veri Sınırı'nın dışında olduğunu da not eder. Bu, tek bir ürünün içinde bile modeller arasında yerleşim farkı olabileceğini gösterir. Hattınızdaki her servis için verinin nerede işlendiğini, ne kadar saklandığını ve eğitimde kullanılıp kullanılmadığını sağlayıcının güncel belgelerinden ayrı ayrı doğrulayın.

## Tuzaklar ve güvenlik

::: danger Aşırı paylaşım: RAG gizli kalmış belgeyi bulunur yapar
Birçok kurumda, yanlışlıkla "herkes" ile paylaşılmış maaş tabloları, performans değerlendirmeleri ya da birleşme taslakları vardır. Bu belgeler bugüne kadar kimse onları aramadığı için fark edilmemiştir. RAG asistanı ise izinlere doğru biçimde uyarak bu belgeleri "maaşlar ne kadar?" diye soran herkese getirir. Asistan hiçbir kuralı çiğnemez; kaynaktaki hatalı izni görünür kılar. Microsoft'un Copilot belgesi de doğru kullanıcıların doğru içeriğe erişmesi için kaynak sistemlerin izin modellerinin kullanılmasının önemini vurgular. Bir kaynağı bağlamadan önce "herkese açık" ya da çok geniş gruplarla paylaşılmış hassas belgeleri tarayın ve düzeltin. Gizli etiketli belgeleri indeksin dışında tutun. Asistanın ilk haftalarında hassas konulardaki sorguları denetim kaydından izleyin. Böylece kaynağın izin hataları asistan aracılığıyla yayılmadan bulunur.
:::

::: danger Önbellek ve günlükler yetkiyi atlatabilir
İzin filtresi getirmede doğru çalışsa bile, cevap önbelleğinin anahtarında kullanıcının yetki kapsamı yoksa, yetkili bir kullanıcı için üretilmiş cevap yetkisiz birine dönebilir. Aynı şekilde, getirilen parçaların metnini de içeren hata ayıklama günlükleri, geniş bir ekibin okuyabildiği bir yerde durursa izin düzenini atlatan ikinci bir kopya oluşur. Önbellek anahtarına yetki kapsamını ekleyin ([RAG'de önbellekleme](./rag-caching)). Günlüklere parça metni değil parça kimliği yazın. Böylece hem önbellek hem günlük, kaynağın izin düzenini yeniden uygulamak zorunda kalır.
:::

::: warning Bağlayıcının kendi yetkisi
Bağlayıcılar kaynak sistemlere çoğu zaman bütün belgeleri okuyabilen bir servis hesabıyla bağlanır. Bu hesabın anahtarı ele geçirilirse, bütün kurumun belgeleri tehlikeye girer. Bağlayıcı hesaplarına yalnızca okuma yetkisi verin, anahtarları bir gizli bilgi kasasında tutun, düzenli olarak yenileyin ve bu hesapların erişimlerini ayrıca izleyin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kurumsal RAG | enterprise RAG | Bir kurumun iç kaynakları üzerinde, kurumun yetki, denetim ve yönetişim kurallarına uyarak çalışan RAG. |
| Bağlayıcı | connector | Bir kaynak sistemden içeriği, izinleri ve silmeleri okuyan bileşen. |
| İzin listesi | access control list (ACL) | Bir belgeyi kimlerin görebileceğini tutan liste. |
| Kimlik sağlayıcı | identity provider | Kullanıcıların kimliğini ve grup üyeliklerini yöneten sistem. |
| Denetim kaydı | audit log | Kimin ne zaman neyi yaptığını gösteren, değiştirilemez olması beklenen kayıt. |
| Özet | hash | Bir verinin içeriğinden hesaplanan, içerik değişince değişen kısa değer. |
| Veri yönetişimi | data governance | Verinin kullanımına dair kurumsal kararların ve sorumlulukların bütünü. |
| Adlandırılmış varlık tanıma | named entity recognition (NER) | Metinde kişi, yer ve kurum adlarını bulan yöntem. |
| Veri yerleşimi | data residency | Verinin saklandığı ve işlendiği coğrafi bölge. |
| Aşırı paylaşım | oversharing | Bir belgenin gerekenden geniş bir kitleyle paylaşılmış olması. |

## Özet

::: tip Özet
- Kurumsal RAG, aynı RAG hattına çok sayıda kaynak, kaynağın izinleri, denetim kaydı, yönetişim ve mevzuat gereksinimleri ekler.
- İzinleri bağlayıcılarla kaynaktan kopyalayın, iç içe grupları çözün ve filtreyi getirmede uygulayın. İzin değişiklikleri indekse geç ulaşır; hassas kaynaklarda bağlama girecek parçaları kaynağa son kez sorun.
- Bağlayıcılar artımlı eşitlemeli, izin değişikliklerini ve silmeleri yakalamalı, hız sınırlarına uymalı ve izlenmelidir.
- Her isteği kullanıcı, filtre, getirilen ve atıf verilen parçalar, model ve prompt sürümüyle değiştirilemez bir denetim kaydına yazın.
- Kişisel veri; parça, vektör, önbellek, kayıt ve yedeklerde kopyalanır. Gerekmeyeni veri alımında maskeleyin; silme talepleri bütün kopyalara ulaşmalıdır.
- KVKK (6698), GDPR (2016/679) ve AB Yapay Zeka Yasası (2024/1689) RAG tasarımına amaçla sınırlılık, en aza indirme, saklama, silme, güvenlik ve şeffaflık yükümlülükleriyle dokunur; ayrıntılar için hukuk biriminize danışın.
- RAG, kaynaktaki hatalı izinleri görünür kılar: kaynakları bağlamadan önce aşırı paylaşımı tarayın.
:::

## Kaynaklar

- [Microsoft Learn (2026): Data, Privacy, and Security for Microsoft Copilot](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy)
- [OWASP GenAI: LLM08:2025 Vector and Embedding Weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/)
- [Mevzuat Bilgi Sistemi: 6698 sayılı Kişisel Verilerin Korunması Kanunu](https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=6698&MevzuatTur=1&MevzuatTertip=5)
- [GDPR metni: Madde 5, kişisel verilerin işlenmesine ilişkin ilkeler (gdpr-info.eu)](https://gdpr-info.eu/art-5-gdpr/)
- [GDPR metni: Madde 17, silme hakkı (gdpr-info.eu)](https://gdpr-info.eu/art-17-gdpr/)
- [Avrupa Komisyonu: AI Act (düzenleyici çerçeve ve uygulama takvimi)](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [AI Act metni: Madde 50, şeffaflık yükümlülükleri (artificialintelligenceact.eu)](https://artificialintelligenceact.eu/article/50/)
