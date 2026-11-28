---
title: Yapay zeka yönetişimi (AI Governance)
description: Yapay zekayı yöneten kurallar, standartlar ve yasalar; yönetişimin katmanları, farklı düzenleme yaklaşımları, OECD ve UNESCO ilkeleri, AB Yapay Zeka Yasası'nın risk basamakları, yükümlülükleri, cezaları ve 2026 değişikliğiyle güncellenen takvimi, Avrupa Konseyi Çerçeve Sözleşmesi, NIST AI RMF, ISO/IEC 42001 ve kurum içi yönetişim.
---

# Yapay zeka yönetişimi (AI Governance)

[Yapay zeka etiği](./ethics) neyin doğru olduğunu sorar, [sorumlu yapay zeka](./responsible-ai) bunu bir ekibin günlük işine çevirir. Yönetişim ise bu işin bir kurumun, bir ülkenin ve uluslararası toplumun kurallarına nasıl bağlandığını anlatır. Bu sayfada yapay zekayı yöneten ilkeleri, yasaları ve standartları, özellikle AB Yapay Zeka Yasası'nı ve NIST'in risk yönetimi çerçevesini tanıyacaksınız.

::: info Bu konuda
- Yönetişim nedir, hangi katmanlardan oluşur?
- Farklı düzenleme yaklaşımları
- Uluslararası ilkeler ve zirveler
- AB Yapay Zeka Yasası: risk basamakları, yükümlülükler, cezalar ve takvim
- Avrupa Konseyi Çerçeve Sözleşmesi
- NIST Yapay Zeka Risk Yönetimi Çerçevesi
- ISO/IEC 42001 yönetim sistemi standardı
- Kurum içi yönetişim: envanterden olay bildirimine
- Süren tartışmalar
:::

::: warning Bu sayfadaki tarihler değişebilir
Yapay zeka mevzuatı hızla değişen bir alandır. Bu sayfadaki bilgiler Kasım 2026 itibarıyla resmi kaynaklardan kontrol edilmiştir. AB Yapay Zeka Yasası'nın bazı tarihleri 2026'da bir değişiklikle zaten ertelenmiştir. Bir uyum kararı vermeden önce her zaman yürürlükteki resmi metne ve yetkili kurumun güncel duyurularına bakın.
:::

## Yönetişim nedir?

**Yönetişim** (**governance**), bir alanda kararların nasıl alındığını, kuralların kim tarafından konulduğunu ve kuralların nasıl denetlendiğini belirleyen düzenlemelerin bütünüdür. "Yönetim"den farkı, yalnızca devleti değil, şirketleri, standart kuruluşlarını ve sivil toplumu da kapsamasıdır. **Yapay zeka yönetişimi** (**AI governance**), yapay zeka sistemlerinin geliştirilmesi ve kullanılmasıyla ilgili bu düzenlemelerin tamamıdır.

Yönetişim tek bir belgeden oluşmaz. Birbirini tamamlayan dört katman vardır:

<AiGovernanceLayersDiagram />

1. **Uluslararası ilkeler:** Devletlerin üzerinde anlaştığı ortak değerler. Yön gösterir ama bağlayıcı değildir.
2. **Yasa ve antlaşmalar:** Uyulmadığında yaptırımı olan kurallar.
3. **Standartlar ve çerçeveler:** Kuralların pratikte nasıl uygulanacağını anlatan teknik belgeler. Genellikle gönüllüdür, ama yasalar bazen bunlara atıf yapar.
4. **Kurum içi yönetişim:** Bir kurumun kendi politikaları, rolleri ve süreçleri.

::: tip Akılda tutun
Yönetişim üç soruyu cevaplar: Kural nedir? Kuralı kim koyar? Kurala uyulup uyulmadığını kim, nasıl denetler? Bir düzenlemeyi okurken bu üç soruyu arayın.
:::

## Farklı düzenleme yaklaşımları

Ülkeler yapay zekayı farklı yollarla düzenler. Columbia Üniversitesi'nden hukuk profesörü Anu Bradford, bu farkı üç model olarak özetler: ABD'nin **piyasa odaklı**, Çin'in **devlet odaklı**, AB'nin ise **hak odaklı** bir yaklaşımı vardır. Bu bir sınıflandırmadır ve her ülkenin politikası zamanla değişebilir, ama başlangıç için yararlı bir haritadır.

| Yaklaşım | Ana fikir | Örnek |
| --- | --- | --- |
| Risk temelli, yatay yasa | Bütün sektörleri kapsayan tek bir yasa, sistemleri risk düzeyine göre sınıflandırır. | AB Yapay Zeka Yasası (2024) |
| Sektörel ve gönüllü çerçeveler | Her sektör kendi düzenleyicisiyle yönetilir; genel düzeyde gönüllü çerçeveler yol gösterir. | ABD'de NIST AI RMF (2023) |
| Teknolojiye özgü kurallar | Belirli bir teknoloji türü için ayrı kurallar konur. | Çin'in üretken yapay zeka hizmetlerine ilişkin geçici önlemleri (15 Ağustos 2023'te yürürlüğe girdi) |

Bu yaklaşımlar arasındaki temel tartışma, **yenilik** ile **koruma** arasındaki dengedir. Sıkı kuralları savunanlar, zarar gerçekleşmeden önlem alınması gerektiğini ve açık kuralların herkese hukuki güvenlik sağladığını söyler. Daha hafif düzenlemeyi savunanlar ise erken ve katı kuralların yeniliği yavaşlatacağını, hızla değişen bir teknolojiye ayak uyduramayacağını ve küçük şirketlere orantısız yük getireceğini savunur. İki tarafın argümanlarının da güçlü yanları vardır ve ülkeler bu dengeyi farklı noktalarda kurar.

::: tip Akılda tutun
Düzenleme yaklaşımları "kural var ya da yok" diye ayrılmaz. Asıl farklar kuralın kapsamında (bütün sektörler mi, tek bir alan mı), bağlayıcılığında (yasa mı, gönüllü çerçeve mi) ve neyi koruduğundadır.
:::

## Uluslararası ilkeler ve zirveler

**OECD Yapay Zeka İlkeleri**, yapay zeka konusundaki ilk hükümetler arası standart olarak Mayıs 2019'da kabul edildi ve Mayıs 2024'te güncellendi. Güncelleme özellikle üretken yapay zekanın getirdiği güvenlik, mahremiyet, fikri mülkiyet ve bilgi bütünlüğü sorularına odaklandı. OECD.AI sitesine göre ilkelerin 47 tarafı vardır. Beş değer temelli ilkeyi ve devletlere yönelik beş öneriyi [Yapay zeka etiği](./ethics) konusunda gördünüz.

**UNESCO Yapay Zeka Etiği Tavsiyesi**, Kasım 2021'de UNESCO'nun 193 üye devleti tarafından kabul edildi. UNESCO, bunu yapay zeka etiği konusundaki ilk küresel standart olarak tanımlar.

Bu ilkelerin yanında devletler üst düzey zirvelerde de bir araya geldi. 1–2 Kasım 2023'te İngiltere'de Bletchley Park'ta düzenlenen ilk Yapay Zeka Güvenliği Zirvesi'nde, aralarında ABD, Çin ve Avrupa Birliği'nin de bulunduğu katılımcılar, yapay zeka risklerinde uluslararası işbirliği çağrısı yapan **Bletchley Bildirgesi**'ni kabul etti. Zirveler 2024'te Seul'de, 2025'te Paris'te ve 2026'da Yeni Delhi'de devam etti.

::: warning İlke bağlayıcı değildir
OECD ilkeleri, UNESCO tavsiyesi ve zirve bildirgeleri, tarafların siyasi taahhütleridir. Uyulmadığında bir ceza ya da mahkeme yolu yoktur. Bu belgelerin önemi, ortak bir dil ve yön oluşturmaları ve sonraki yasalara ilham vermeleridir. Bir kurumun "OECD ilkelerine uyuyoruz" demesi, herhangi bir yasal yükümlülüğü yerine getirdiği anlamına gelmez.
:::

## AB Yapay Zeka Yasası

**AB Yapay Zeka Yasası** (**EU AI Act**), resmi adıyla Tüzük (AB) 2024/1689, yapay zekayı bütün sektörlerde düzenleyen ilk kapsamlı yasadır. Avrupa Komisyonu yasayı 21 Nisan 2021'de önerdi. Avrupa Parlamentosu metni 13 Mart 2024'te, AB Konseyi 21 Mayıs 2024'te onayladı. Yasa 12 Temmuz 2024'te AB Resmi Gazetesi'nde yayımlandı ve 1 Ağustos 2024'te yürürlüğe girdi.

Bir AB **tüzüğü** (**regulation**), üye devletlerin kendi yasalarına aktarmasına gerek kalmadan bütün AB'de doğrudan uygulanır. Bu yüzden Yasa, 27 üye devlette aynı kuralları getirir.

Yasa, bir yapay zeka sistemiyle ilgili farklı rolleri ayırır. En önemli ikisi şunlardır:

- **Sağlayıcı** (**provider**): Sistemi geliştiren ya da geliştirten ve kendi adıyla piyasaya süren kişi ya da kurum.
- **Uygulayıcı** (**deployer**): Sistemi kendi işinde, kendi yetkisi altında kullanan kurum. Örneğin bir işe alım yazılımı satın alıp kullanan şirket.

Yükümlülüklerin çoğu sağlayıcıya düşer, ama uygulayıcıların da görevleri vardır: sistemi kullanım talimatlarına uygun kullanmak, insan gözetimini sağlamak ve kayıtları saklamak gibi.

::: warning "Şirketimiz AB dışında, bizi ilgilendirmez" yanılgısı
AB Yapay Zeka Yasası, sağlayıcının nerede kurulu olduğuna değil, sistemin AB pazarına sunulup sunulmadığına ve çıktısının AB'de kullanılıp kullanılmadığına bakar. Türkiye'de ya da ABD'de geliştirilen bir yapay zeka sistemi AB'deki müşterilere satılıyorsa, sağlayıcısı bu Yasa'nın yükümlülüklerine tabi olabilir. Benzer bir etkiyi daha önce GDPR'da da görmüştünüz.
:::

### Risk basamakları

Yasa'nın temel fikri, kuralları riskle orantılı tutmaktır: bir sistemin insanlara verebileceği zarar ne kadar büyükse, kurallar o kadar sıkıdır. Sistemler dört basamağa ayrılır:

<AiEuRiskPyramidDiagram />

**1. Kabul edilemez risk: yasak uygulamalar.** Bazı uygulamalar, insan hakları ve güvenlik için kabul edilemez sayılıp tamamen yasaklanmıştır. Avrupa Komisyonu'nun yasa sayfası bunları şöyle sıralar:

1. Zararlı yapay zeka tabanlı manipülasyon ve aldatma
2. İnsanların zayıflıklarının (yaş, engellilik gibi) zararlı biçimde istismar edilmesi
3. Sosyal puanlama
4. Bir kişinin suç işleme riskinin yalnızca profiline dayanarak tahmin edilmesi
5. Yüz tanıma veri tabanları oluşturmak için internetten ya da güvenlik kameralarından hedefsiz yüz görüntüsü toplanması
6. İşyerlerinde ve eğitim kurumlarında duygu tanıma
7. Biyometrik verilerden belirli hassas özellikler (örneğin siyasi görüş ya da cinsel yönelim) çıkaran sınıflandırma
8. Kamuya açık alanlarda kolluk amacıyla gerçek zamanlı uzaktan biyometrik tanımlama (dar istisnalarla)
9. Rızası olmadan gerçek kişilerin müstehcen görüntülerini ya da çocuk istismarı içeriği üreten sistemler (2026 değişikliğiyle eklendi)

İlk sekiz yasak 2 Şubat 2025'ten beri uygulanmaktadır. Dokuzuncusu 2 Aralık 2026'dan itibaren uygulanır.

**2. Yüksek risk: sıkı yükümlülükler.** Yasaklanmayan, ama insanların sağlığını, güvenliğini ya da temel haklarını önemli ölçüde etkileyebilen sistemler yüksek risklidir. İki grup vardır:

- **Ek I:** Zaten AB ürün güvenliği mevzuatına tabi ürünlerin güvenlik bileşeni olan yapay zeka. Örneğin tıbbi cihazlardaki ya da oyuncaklardaki yapay zeka.
- **Ek III:** Yasa'nın ekinde listelenen belirli kullanım alanları. Biyometri, kritik altyapı, eğitim (örneğin sınav puanlama), istihdam (örneğin özgeçmiş eleme), temel kamu ve özel hizmetlere erişim (örneğin kredi skoru), kolluk, göç ve sınır yönetimi ile yargı ve demokratik süreçler bu alanlardandır.

Yüksek riskli bir sistemin sağlayıcısı, sistemi piyasaya sürmeden önce bir dizi yükümlülüğü yerine getirmelidir. Bu yükümlülükler, [Sorumlu yapay zeka](./responsible-ai) konusunda gördüğünüz pratiklerin yasal karşılığıdır:

| Yükümlülük | Ne ister? |
| --- | --- |
| Risk yönetim sistemi | Riskler sistemin bütün ömrü boyunca belirlenir, değerlendirilir ve azaltılır. |
| Veri yönetişimi | Eğitim, doğrulama ve test verileri amaca uygun, olabildiğince hatasız ve temsil edici olmalıdır; olası önyargılar incelenir. |
| Teknik belgeleme | Sistemin nasıl çalıştığı ve kurallara nasıl uyduğu belgelenir. |
| Kayıt tutma | Sistem, olayları izlemeye yetecek kayıtları otomatik olarak tutar. |
| Uygulayıcıya şeffaflık | Kullanım talimatları sistemin amacını, doğruluğunu ve sınırlarını açıklar. |
| İnsan gözetimi | Sistem, insanların etkili biçimde gözetebileceği şekilde tasarlanır. |
| Doğruluk, sağlamlık ve siber güvenlik | Sistem bütün ömrü boyunca uygun düzeyde doğru, dayanıklı ve güvenli çalışır. |

Bunlara ek olarak sistem bir **uygunluk değerlendirmesinden** (**conformity assessment**) geçer, CE işareti alır ve AB'nin veri tabanına kaydedilir. Kamu kurumları gibi bazı uygulayıcılar ayrıca bir **temel haklar etki değerlendirmesi** yapmak zorundadır. Belirli yüksek riskli sistemlerin çıktısına dayanan bir karardan etkilenen kişi de, sistemin karardaki rolü hakkında açıklama isteme hakkına sahiptir (86. madde). Bu hak [Açıklanabilir yapay zeka](./explainable-ai) konusunda ele alınır.

**3. Şeffaflık yükümlülüğü.** Bazı sistemler riskli değildir, ama insanların ne ile muhatap olduğunu bilmesi gerekir. Bir sohbet botu, kullanıcıya bir yapay zeka ile konuştuğunu bildirmelidir. Üretken yapay zeka sağlayıcıları, ürettikleri içeriğin yapay zeka ürünü olduğunun makine tarafından tespit edilebilmesini sağlamalıdır. Deepfake'ler ve kamuoyunu bilgilendirmek amacıyla yayımlanan yapay zeka üretimi metinler açıkça etiketlenmelidir. Bu kurallar Ağustos 2026'dan itibaren uygulanır.

**4. Minimal risk.** Spam filtreleri ve yapay zekalı video oyunları gibi sistemlerin büyük çoğunluğu bu basamaktadır. Bu sistemler için Yasa ek bir kural getirmez.

::: warning Basamağı teknoloji değil, kullanım belirler
Aynı yüz tanıma modeli, telefonunuzun kilidini açmak için kullanıldığında başka, kamuya açık bir alanda kolluk amacıyla insanları gerçek zamanlı tanımlamak için kullanıldığında bambaşka bir basamağa düşer. AB Yapay Zeka Yasası, "bu model riskli mi?" diye değil, "bu sistem nerede, ne için kullanılıyor?" diye sorar. Bir sistemin basamağını belirlemek için kullanım amacına bakın.
:::

::: tip Akılda tutun
AB Yapay Zeka Yasası'nda kurallar riskle orantılıdır: kabul edilemez olan yasaktır, yüksek riskli olan ağır yükümlülüklere uyar, kullanıcıyı yanıltabilecek olan bilgilendirir, geri kalan serbesttir.
:::

### Genel amaçlı yapay zeka modelleri

Büyük dil modelleri gibi pek çok farklı işte kullanılabilen modeller, risk basamaklarına tam oturmaz: aynı model hem bir şiir yazabilir hem de yüksek riskli bir sistemin parçası olabilir. Yasa bu yüzden **genel amaçlı yapay zeka modelleri** (**GPAI**, **general-purpose AI**) için ayrı kurallar koyar:

- Bütün GPAI sağlayıcıları teknik belgeleme hazırlar, telif hukukuna uyum için bir politika benimser ve modelin eğitiminde kullanılan içeriğin bir özetini yayımlar.
- Eğitiminde 10²⁵'ten fazla kayan nokta işlemi (**FLOP**) kullanılan çok büyük modellerin **sistemik risk** taşıdığı varsayılır. Bu modellerin sağlayıcıları ayrıca model değerlendirmeleri ve saldırgan testler yapar, riskleri azaltır, ciddi olayları bildirir ve siber güvenliği sağlar.

GPAI kuralları 2 Ağustos 2025'ten beri uygulanmaktadır. Temmuz 2025'te Komisyon, uyumu kolaylaştırmak için yönergeler, gönüllü bir Uygulama Kodu (**Code of Practice**) ve eğitim içeriği özeti için bir şablon yayımladı.

### Cezalar

Yasa'ya uymamanın cezası, ihlalin türüne göre üç basamaklıdır. Her basamakta sabit bir tutar ile şirketin dünya çapındaki yıllık cirosunun bir yüzdesinden **hangisi yüksekse** o uygulanır:

| İhlal | En yüksek ceza |
| --- | --- |
| Yasak uygulamalar | 35 milyon avro ya da yıllık cironun %7'si |
| Diğer yükümlülükler | 15 milyon avro ya da yıllık cironun %3'ü |
| Yetkililere yanlış, eksik ya da yanıltıcı bilgi vermek | 7,5 milyon avro ya da yıllık cironun %1'i |

Küçük ve orta ölçekli işletmeler ile girişimler için iki tutardan **düşük olanı** uygulanır.

### Takvim ve 2026 değişikliği

Yasa 1 Ağustos 2024'te yürürlüğe girdi, ama hükümleri aşama aşama uygulanır. Avrupa Komisyonu 19 Kasım 2025'te, uygulamayı basitleştirmek amacıyla bir değişiklik paketi önerdi. **Dijital Omnibus** adıyla bilinen bu değişiklik, Tüzük (AB) 2026/1744 olarak kabul edildi ve 27 Temmuz 2026'da yürürlüğe girdi. Değişiklik özellikle yüksek riskli sistemlere ilişkin kuralların uygulama tarihlerini erteledi ve yeni bir yasak ekledi:

<AiEuTimelineDiagram />

| Tarih | Ne uygulanmaya başlar? |
| --- | --- |
| 2 Şubat 2025 | Yasak uygulamalar ve yapay zeka okuryazarlığı |
| 2 Ağustos 2025 | GPAI kuralları, yönetişim yapısı, cezalar |
| 2 Ağustos 2026 | Yasa'nın geri kalanı, şeffaflık kuralları dahil |
| 2 Aralık 2026 | Rızasız müstehcen içerik ve çocuk istismarı içeriği üreten sistemlere yasak (2026 değişikliğiyle eklendi) |
| 2 Aralık 2027 | Ek III alanlarındaki yüksek riskli sistemlere ilişkin kurallar (ilk takvimde 2 Ağustos 2026 idi) |
| 2 Ağustos 2028 | Ek I kapsamındaki ürünlere gömülü yüksek riskli sistemlere ilişkin kurallar (ilk takvimde 2 Ağustos 2027 idi) |

Değişiklik ayrıca küçük ve orta ölçekli işletmelere tanınan kolaylıkları biraz daha büyük şirketlere de genişletti, Yapay Zeka Ofisi'nin genel amaçlı modeller üzerine kurulu sistemlerdeki denetim yetkisini güçlendirdi ve Yasa'nın makine mevzuatı gibi sektörel ürün kurallarıyla ilişkisini netleştirdi.

::: warning Ertelenen, iptal edilen değildir
Dijital Omnibus yüksek riskli sistemlere ilişkin kuralların tarihini öteledi, ama kuralları kaldırmadı. Ayrıca erteleme yalnızca yüksek risk kurallarını kapsar: yasaklar, GPAI kuralları ve şeffaflık yükümlülükleri kendi takvimlerinde uygulanmaya devam eder. "Yasa ertelendi" gibi genel ifadeler yanıltıcıdır; hangi hükmün, hangi tarihe ertelendiğine bakın.
:::

::: tip Akılda tutun
AB Yapay Zeka Yasası'nın her hükmünün kendi uygulama tarihi vardır ve bu tarihler değişebilir. Bir hüküm için "ne zaman?" sorusunu her zaman güncel resmi kaynaktan cevaplayın.
:::

## Avrupa Konseyi Çerçeve Sözleşmesi

AB'den ayrı bir kuruluş olan ve 46 üye devleti bulunan **Avrupa Konseyi** (**Council of Europe**), yapay zeka konusunda bir uluslararası antlaşma hazırladı: **Yapay Zeka ve İnsan Hakları, Demokrasi ve Hukukun Üstünlüğü Hakkında Çerçeve Sözleşme**. Sözleşme 5 Eylül 2024'te Vilnius'ta imzaya açıldı. Avrupa Konseyi bunu yapay zeka konusundaki ilk küresel, hukuken bağlayıcı uluslararası antlaşma olarak tanımlar. İmzacılar arasında yalnızca Avrupa ülkeleri değil, ABD, Kanada, Japonya ve Avrupa Birliği de vardır.

AB Yapay Zeka Yasası'ndan farkı, ürün kuralları koymak yerine devletlere bir yükümlülük getirmesidir: taraf devletler, yapay zeka sistemlerinin yaşam döngüsü boyunca insan haklarına, demokrasiye ve hukukun üstünlüğüne saygı gösterilmesini sağlamakla yükümlüdür. Sözleşme, en az üçü Avrupa Konseyi üyesi olan beş tarafın onaylamasından sonra yürürlüğe girer.

::: warning İmza ile onay farklıdır
Bir devletin bir antlaşmayı **imzalaması**, onu bağlayıcı olarak kabul ettiği anlamına gelmez. Antlaşma bir devlet için ancak o devlet onu kendi iç hukuk sürecine göre **onayladıktan** (**ratify**) ve antlaşma yürürlüğe girdikten sonra bağlayıcı hale gelir. Bu sözleşmenin hangi devletlerce onaylandığını ve yürürlükte olup olmadığını Avrupa Konseyi Antlaşmalar Ofisi'nin sayfasından kontrol edebilirsiniz.
:::

## NIST Yapay Zeka Risk Yönetimi Çerçevesi

ABD Ulusal Standartlar ve Teknoloji Enstitüsü (**NIST**), 26 Ocak 2023'te **Yapay Zeka Risk Yönetimi Çerçevesi**'ni (**AI RMF 1.0**, **AI Risk Management Framework**) yayımladı. Çerçeve bir yasa değildir; her büyüklükteki kurumun gönüllü olarak kullanabileceği bir rehberdir. Yine de yapay zeka risk yönetiminde dünyada en çok başvurulan belgelerden biridir.

Çerçevenin merkezinde dört **işlev** (**function**) vardır:

| İşlev | Ne yapar? | Örnek etkinlik |
| --- | --- | --- |
| Yönet (Govern) | Kurumda risk yönetimi kültürünü kurar; diğer üç işlevi kapsar. | Yapay zeka politikası, roller ve sorumluluklar, eğitim |
| Haritala (Map) | Sistemin bağlamını kurar ve riskleri belirler. | Sistem kimi etkiler, nerede kullanılır, ne ters gidebilir? |
| Ölç (Measure) | Riskleri nicel, nitel ya da karma yöntemlerle değerlendirir ve izler. | Grup bazında hata oranları, kırmızı takım testleri |
| Yönet (Manage) | Belirlenen ve ölçülen riskleri önceliklendirir, müdahale ve iletişim planlar. | Riski azaltma, sistemi geri çekme, olay bildirimi |

Türkçede "Govern" ve "Manage" ikisi de "yönetmek" diye çevrilebildiği için karışabilir. Fark şudur: **Govern**, kurallar ve sorumluluklarla ilgili üst düzey çerçevedir. **Manage** ise belirli bir riske karşı somut adımlar atmaktır.

NIST, 26 Temmuz 2024'te üretken yapay zekaya özgü riskleri ele alan bir **Üretken Yapay Zeka Profili** (NIST AI 600-1) yayımladı. NIST'in sayfasına göre çerçeve, 2026 itibarıyla Beyaz Saray'ın Yapay Zeka Eylem Planı kapsamında revize edilmektedir. Bu yüzden yeni bir sürüm yayımlandığında içerik değişebilir.

NIST'in güvenilir yapay zekanın yedi özelliği listesi [Sorumlu yapay zeka](./responsible-ai) konusunda anlatılmıştı.

::: tip Akılda tutun
NIST AI RMF bir kontrol listesi değil, bir düşünme düzenidir: önce yönetişimi kurun, sonra sistemin bağlamını haritalayın, riskleri ölçün ve onları yönetin. Dört işlev bir kez değil, sistemin bütün ömrü boyunca tekrarlanır.
:::

## ISO/IEC 42001: yapay zeka yönetim sistemi

Uluslararası Standardizasyon Örgütü (ISO) ve Uluslararası Elektroteknik Komisyonu (IEC), Aralık 2023'te **ISO/IEC 42001:2023** standardını yayımladı. Standart, bir kurumun **yapay zeka yönetim sistemini** (**AI management system**) kurması, uygulaması, sürdürmesi ve sürekli iyileştirmesi için gereklilikleri tanımlar. Yapay zeka ürün ya da hizmeti geliştiren, sunan ya da kullanan her büyüklükteki kuruma uygulanabilir.

**Yönetim sistemi standardı** ne demektir? Bir ürünün değil, bir kurumun **nasıl çalıştığının** standardıdır. Örneğin bilgi güvenliği için ISO/IEC 27001, kalite için ISO 9001 aynı türden standartlardır. Bu standartlar "Planla, Uygula, Kontrol et, Önlem al" (**Plan-Do-Check-Act**) döngüsüne dayanır: kurum politikasını belirler, uygular, sonuçları ölçer ve iyileştirir.

NIST çerçevesinden önemli bir farkı, ISO/IEC 42001'e uygunluğun bağımsız bir kuruluş tarafından **belgelendirilebilmesidir** (**certification**). Bir kurum, yapay zeka yönetim sisteminin bu standarda uygun olduğunu bir denetimle belgeleyebilir.

::: warning Belge, sistemin kendisinin güvenli olduğunu göstermez
ISO/IEC 42001 belgesi, bir kurumun yapay zeka risklerini yönetmek için düzenli bir **süreç** kurduğunu gösterir. Kurumun geliştirdiği her yapay zeka sisteminin adil, doğru ya da güvenli olduğunu tek başına kanıtlamaz. Bir sistemi değerlendirirken kurumun belgesinin yanında o sistemin kendi test sonuçlarına ve belgelerine de bakın.
:::

## Kurum içi yönetişim

Yasa ve standartlar, sonunda bir kurumun içinde günlük işlere dönüşmelidir. İyi işleyen bir kurum içi yapay zeka yönetişiminin tipik parçaları şunlardır:

1. **Yapay zeka politikası:** Kurumun yapay zekayı hangi amaçlarla kullanacağını, hangi kullanımları yasakladığını ve hangi ilkelere uyacağını yazılı olarak belirler.
2. **Sistem envanteri:** Kurumda kullanılan bütün yapay zeka sistemlerinin listesi. Neyin kullanıldığını bilmeyen bir kurum riskini de yönetemez. Envanter, dışarıdan satın alınan ve çalışanların kendi başına kullandığı araçları da kapsamalıdır.
3. **Risk sınıflandırması:** Her sistem için risk düzeyi belirlenir. AB'de faaliyet gösteren bir kurum bu sınıflandırmayı Yasa'nın basamaklarına göre yapar.
4. **Gözden geçirme kurulu:** Yüksek riskli sistemleri yayından önce inceleyen, hukuk, risk, teknik ve etik uzmanlarından oluşan bir grup.
5. **Tedarikçi yönetimi:** Dışarıdan alınan yapay zeka sistemleri için sağlayıcıdan belgeler, test sonuçları ve sözleşmede sorumluluk paylaşımı istenir.
6. **Olay bildirimi:** Bir yapay zeka sistemi zarar verdiğinde ya da ciddi bir hata yaptığında bunun kime, ne kadar sürede bildirileceği ve nasıl araştırılacağı önceden bellidir.
7. **Eğitim:** Yapay zeka sistemlerini kullanan çalışanların bu sistemlerin yeteneklerini ve sınırlarını anlaması sağlanır. AB Yapay Zeka Yasası da sağlayıcı ve uygulayıcılardan, personelinin **yapay zeka okuryazarlığını** (**AI literacy**) desteklemek için önlem almalarını ister.

::: danger Gölge yapay zeka
Çalışanların kurumun haberi olmadan, kendi başlarına kullandığı yapay zeka araçlarına **gölge yapay zeka** (**shadow AI**) denir. Örneğin bir çalışan, müşteri sözleşmesini özetletmek için kişisel hesabıyla halka açık bir sohbet asistanına yapıştırabilir. Bu durumda gizli bilgi kurumun denetimi dışına çıkar. Yasaklamak tek başına çoğu zaman işe yaramaz; kurumun onaylı ve güvenli bir alternatif sunması, neyin paylaşılamayacağını açıkça yazması ve çalışanları eğitmesi gerekir.
:::

::: tip Akılda tutun
Kurum içi yönetişim envanterle başlar: kullandığınız sistemleri bilmeden risklerini sınıflandıramaz, yasal yükümlülüklerinizi de belirleyemezsiniz.
:::

## Süren tartışmalar

Yapay zeka yönetişimi yeni bir alandır ve pek çok soru hala tartışılıyor. Bu tartışmalarda tarafların argümanlarını ayırarak tanımak yararlıdır:

- **Ne zaman düzenlemeli?** Bazıları zararlar ortaya çıkmadan önlem alınması gerektiğini savunur. Bazıları ise teknolojinin nereye gideceği bilinmeden konan kuralların yanlış hedefe yöneleceğini düşünür. 2026'daki Dijital Omnibus değişikliği, bir yasanın uygulamada karşılaşılan güçlüklere göre yeniden ayarlanabileceğini de gösterir.
- **Neyi düzenlemeli?** Kurallar modelin kendisine mi, yoksa modelin kullanıldığı uygulamaya mı odaklanmalı? AB Yasası çoğunlukla kullanıma odaklanır, ama çok büyük genel amaçlı modeller için model düzeyinde kurallar da koyar.
- **Açık kaynak:** Ağırlıkları herkese açık modeller, araştırmayı ve rekabeti destekler. Öte yandan kötüye kullanım riskini artırabileceği de savunulur. Düzenlemelerin açık kaynaklı modellere nasıl davranması gerektiği tartışmalıdır.
- **Uluslararası uyum:** Farklı ülkelerin farklı kuralları, birden çok pazarda çalışan şirketler için uyum yükünü artırır. Standartlar ve uluslararası ilkeler bu farkları azaltmaya çalışır.

::: tip Akılda tutun
Yönetişim tartışmalarında "kural iyi mi, kötü mü?" yerine "bu kural hangi riski, hangi bedelle azaltıyor?" diye sorun. Bu soru, farklı görüşleri karşılaştırmanın en sağlam yoludur.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yönetişim | Governance | Kararların, kuralların ve denetimin nasıl işlediğini belirleyen düzenlemelerin bütünü. |
| Tüzük (AB) | Regulation (EU) | Üye devletlerde doğrudan uygulanan AB hukuk işlemi. |
| Sağlayıcı | Provider | Bir yapay zeka sistemini geliştirip kendi adıyla piyasaya süren taraf. |
| Uygulayıcı | Deployer | Bir yapay zeka sistemini kendi işinde, kendi yetkisi altında kullanan taraf. |
| Yüksek riskli sistem | High-risk AI system | Sağlık, güvenlik ya da temel hakları önemli ölçüde etkileyebilen ve sıkı kurallara tabi sistem. |
| Uygunluk değerlendirmesi | Conformity assessment | Bir sistemin yasal gerekliliklere uyduğunun piyasaya sürülmeden önce doğrulanması. |
| Genel amaçlı yapay zeka modeli | General-purpose AI (GPAI) model | Çok farklı işlerde kullanılabilen model, örneğin büyük dil modelleri. |
| Sistemik risk | Systemic risk | Çok büyük modellerin toplum çapında yol açabileceği risk. |
| Onaylama | Ratification | Bir devletin imzaladığı antlaşmayı iç hukukuna göre bağlayıcı olarak kabul etmesi. |
| Risk yönetimi çerçevesi | Risk management framework | Riskleri belirleme, ölçme ve yönetme için gönüllü rehber. |
| Yönetim sistemi standardı | Management system standard | Bir kurumun belirli bir konuyu nasıl yönettiğine ilişkin belgelendirilebilir standart. |
| Belgelendirme | Certification | Bağımsız bir kuruluşun bir standarda uygunluğu denetleyip onaylaması. |
| Yapay zeka okuryazarlığı | AI literacy | Yapay zeka sistemlerinin yeteneklerini ve sınırlarını anlayabilme. |
| Gölge yapay zeka | Shadow AI | Kurumun haberi ve denetimi dışında kullanılan yapay zeka araçları. |

## Özet

::: tip Özet
- Yapay zeka yönetişimi dört katmandan oluşur: uluslararası ilkeler, yasa ve antlaşmalar, standart ve çerçeveler, kurum içi yönetişim.
- Ülkeler farklı yaklaşımlar izler: AB'nin risk temelli yatay yasası, ABD'nin sektörel ve gönüllü çerçeveleri, Çin'in teknolojiye özgü kuralları.
- OECD ilkeleri (2019, güncelleme 2024) ve UNESCO tavsiyesi (2021) bağlayıcı değildir, ama ortak bir dil oluşturur.
- AB Yapay Zeka Yasası (Tüzük (AB) 2024/1689) 1 Ağustos 2024'te yürürlüğe girdi. Sistemleri dört risk basamağına ayırır; basamağı teknoloji değil, kullanım belirler.
- Yüksek riskli sistemler risk yönetimi, veri yönetişimi, belgeleme, kayıt, şeffaflık, insan gözetimi ve doğruluk yükümlülüklerine uyar. Çok büyük genel amaçlı modeller ek kurallara tabidir.
- 2026'da yürürlüğe giren Dijital Omnibus değişikliği (Tüzük (AB) 2026/1744), yüksek risk kurallarını Ek III için 2 Aralık 2027'ye, Ek I için 2 Ağustos 2028'e erteledi ve yeni bir yasak ekledi.
- Avrupa Konseyi Çerçeve Sözleşmesi 5 Eylül 2024'te imzaya açıldı; bir devlet için ancak onaylandıktan ve yürürlüğe girdikten sonra bağlayıcıdır.
- NIST AI RMF 1.0 (2023) gönüllü bir çerçevedir ve Yönet (Govern), Haritala, Ölç, Yönet (Manage) işlevlerine dayanır.
- ISO/IEC 42001:2023, belgelendirilebilir bir yapay zeka yönetim sistemi standardıdır; belge süreci gösterir, her sistemin güvenli olduğunu değil.
- Kurum içi yönetişim politikayla ve sistem envanteriyle başlar; gölge yapay zeka bu envanterin en sık gözden kaçan parçasıdır.
:::

## Kaynaklar

- [Avrupa Komisyonu: AI Act, regulatory framework for AI](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [AI Act Explorer: Digital Omnibus on AI, Regulation (EU) 2026/1744](https://artificialintelligenceact.eu/ai-act-explorer/digital-omnibus/)
- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [IEC Webstore: ISO/IEC 42001:2023](https://webstore.iec.ch/publication/90574)
- [OECD.AI: OECD AI Principles](https://oecd.ai/en/ai-principles)
- [Wikipedia: Framework Convention on Artificial Intelligence](https://en.wikipedia.org/wiki/Framework_Convention_on_Artificial_Intelligence)
