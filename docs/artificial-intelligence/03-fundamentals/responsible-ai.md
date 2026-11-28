---
title: Sorumlu yapay zeka (Responsible AI)
description: Etik ilkeleri yapay zeka geliştirmenin her adımına taşıyan uygulamalar; güvenilir yapay zekanın özellikleri, yaşam döngüsü boyunca etki değerlendirmesi, veri kartları, grup bazında test ve Python ile bir yayın kontrolü, kırmızı takım, model kartları, insan gözetimi düzeyleri, otomasyon yanlılığı, izleme ve sık yapılan hatalar.
---

# Sorumlu yapay zeka (Responsible AI)

[Yapay zeka etiği](./ethics) konusunda "ne doğru, ne yanlış?" sorularını gördünüz. Sorumlu yapay zeka bu soruların cevabını günlük mühendislik işine çevirir: hangi adımda kim neyi kontrol eder, hangi belge yazılır, hangi sonuç çıkarsa sistem yayına alınmaz? Bu sayfa, bir yapay zeka sisteminin fikirden izlemeye kadar her adımında uygulanan somut pratikleri anlatır.

::: info Bu konuda
- İlke ile uygulama arasındaki fark ve güvenilir yapay zekanın özellikleri
- Yaşam döngüsünün her adımında yapılan işler
- Etki değerlendirmesi ve veri kartları
- Grup bazında test: Python ile basit bir yayın kontrolü
- Kırmızı takım testi
- Model kartları ve belgeleme
- İnsan gözetiminin üç düzeyi ve otomasyon yanlılığı
- İzleme, olay kaydı ve geri çekme
- Sık yapılan hatalar
:::

## İlkeden uygulamaya

Bir kurumun "yapay zekayı adil ve şeffaf kullanırız" demesi kolaydır. Zor olan, bu cümlenin bir geliştiricinin salı sabahı ne yapacağını belirlemesidir. **Sorumlu yapay zeka** (**responsible AI**), etik ilkeleri ölçülebilir hedeflere, açık sorumluluklara ve tekrarlanabilir süreçlere dönüştüren uygulamaların bütünüdür.

Farkı bir örnekle görelim:

| İlke | Uygulamaya dönüşmüş hali |
| --- | --- |
| "Sistemimiz adil olmalı." | "Yayından önce doğruluk her yaş ve cinsiyet grubunda ayrı ölçülür. Gruplar arasındaki fark 10 puanı geçerse sistem yayına alınmaz. Bu kontrolü kalite ekibi onaylar." |
| "Kararlarımız şeffaf olmalı." | "Her reddedilen başvuruya, kararı en çok etkileyen üç etken ve itiraz yolu yazılı olarak bildirilir." |
| "İnsan denetimi olmalı." | "Model yalnızca öneri verir. 50.000 TL üzerindeki her karar bir uzmanın onayından geçer ve onaylayanın adı kaydedilir." |

Sağdaki sütundaki her cümle denetlenebilir: yapılıp yapılmadığı, kimin yaptığı ve sonucun ne olduğu kontrol edilebilir. Sorumlu yapay zekanın bütün işi, soldaki sütundan sağdakine geçmektir.

### Güvenilir yapay zekanın özellikleri

ABD Ulusal Standartlar ve Teknoloji Enstitüsü (NIST), 26 Ocak 2023'te yayımladığı Yapay Zeka Risk Yönetimi Çerçevesi'nde (AI RMF 1.0) **güvenilir yapay zekanın** (**trustworthy AI**) yedi özelliğini sayar. Bu liste, sorumlu yapay zekanın neyi hedeflediğini iyi özetler:

| Özellik | Kısaca anlamı |
| --- | --- |
| Geçerli ve güvenilir (valid and reliable) | Sistem amaçlandığı işi, farklı koşullarda da tutarlı biçimde yapıyor. |
| Emniyetli (safe) | İnsan hayatına, sağlığına, malına ya da çevreye zarar vermiyor. |
| Güvenli ve dayanıklı (secure and resilient) | Saldırılara karşı korunuyor, beklenmedik durumlarda çökmeden toparlanabiliyor. |
| Hesap verebilir ve şeffaf (accountable and transparent) | Sistem hakkında bilgi paylaşılıyor, sonuçlardan birileri sorumlu tutulabiliyor. |
| Açıklanabilir ve yorumlanabilir (explainable and interpretable) | Bir kararın nasıl ve neden verildiği anlaşılabiliyor. |
| Mahremiyeti güçlendirilmiş (privacy-enhanced) | Kişisel veriler korunuyor, gereğinden fazla veri toplanmıyor. |
| Adil, zararlı önyargısı yönetilen (fair, with harmful bias managed) | Gruplar arasındaki haksız farklar ölçülüyor ve azaltılıyor. |

NIST bu özelliklerin birbirini etkilediğini de vurgular. Örneğin bir modeli daha açıklanabilir yapmak bazen doğruluğundan biraz ödün vermek demektir. Mahremiyeti korumak için veriyi azaltmak, bazı grupların adilliğini ölçmeyi zorlaştırabilir. Sorumlu yapay zeka, bu dengeleri bilinçli ve kayıtlı biçimde kurmaktır.

::: tip Akılda tutun
Bir ilke, kim tarafından, hangi ölçütle ve ne zaman kontrol edileceği yazılana kadar yalnızca bir niyettir. Sorumlu yapay zeka, niyetleri denetlenebilir kontrollere dönüştürmektir.
:::

## Yaşam döngüsü boyunca sorumluluk

Sorumluluk tek bir adımda, örneğin yayından hemen önce yapılan bir kontrolle sağlanamaz. Her adımın kendine özgü riskleri ve kontrolleri vardır. [Yapay zeka uygulamaları](./applications) konusunda gördüğünüz yaşam döngüsünü bu gözle yeniden düşünelim:

<AiResponsibleLifecycleDiagram />

### Tasarım: etki değerlendirmesi

İlk ve en ucuz kontrol, tek satır kod yazılmadan yapılır. **Etki değerlendirmesi** (**impact assessment**), bir sistemin kimleri, nasıl etkileyebileceğini ve neyin ters gidebileceğini önceden düşünmektir. Tipik sorular şunlardır:

- Bu sistem hangi sorunu çözüyor? Bu sorun yapay zeka olmadan çözülebilir mi?
- Kararlardan kimler etkilenecek? Bunlar arasında çocuklar, yaşlılar ya da başka savunmasız gruplar var mı?
- En kötü hata nedir? Yanlış alarm mı daha ağırdır, gözden kaçan vaka mı?
- Etkilenen kişiler karara itiraz edebilecek mi?

Bu soruların cevabı bazen "bu sistemi hiç yapmayalım" olabilir. Bu da geçerli ve sorumlu bir sonuçtur.

### Veri: köken, izin ve temsil

Öğrenen bir sistem, verisinden öğrendiği kadar iyidir. Bu adımda üç soru sorulur:

1. **Köken:** Veri nereden geldi? Kim topladı, hangi amaçla?
2. **İzin:** Bu veriyi bu amaçla kullanma hakkımız var mı? Kişisel veri içeriyor mu?
3. **Temsil:** Sistemin kullanılacağı bütün gruplar veride yeterince var mı?

2018'de Timnit Gebru ve arkadaşlarının önerdiği **veri kartları** (**datasheets for datasets**), bu soruların cevaplarını standart bir belgede toplar. Fikir elektronik parçalardan gelir: her elektronik parça, çalışma koşullarını, test sonuçlarını ve önerilen kullanımlarını anlatan bir bilgi sayfasıyla satılır. Veri kartı da bir veri kümesinin neden oluşturulduğunu, neler içerdiğini, nasıl toplandığını ve hangi işler için önerildiğini anlatır. Makale 2021'de Communications of the ACM dergisinde yayımlandı.

::: warning Büyük veri, temsil edici veri demek değildir
Milyonlarca kayıttan oluşan bir veri kümesi de bir grubu neredeyse hiç içermeyebilir. Örneğin bir hastanenin kayıtları, o hastaneye ulaşamayan kırsal kesim hastalarını içermez. Verinin büyüklüğüne değil, sistemin kullanılacağı nüfusu ne kadar iyi yansıttığına bakın.
:::

### Geliştirme ve test: grup bazında ölçüm

Bir modelin başarısı genellikle tek bir sayıyla raporlanır: "doğruluk %87". Ama bu ortalama, bazı gruplarda çok daha kötü sonuçları gizleyebilir. Bu yüzden sorumlu bir ekip sonuçları gruplara ayırarak ölçer. Buna **ayrıştırılmış değerlendirme** (**disaggregated evaluation**) denir.

Aşağıdaki örnekte, bir modelin test sonuçları üç grup için ayrı ayrı tutuluyor. Önce herkesin baktığı genel doğruluğu hesaplayalım:

```python
sonuclar = {
    "kadın": {"dogru": 172, "toplam": 200},
    "erkek": {"dogru": 188, "toplam": 200},
    "65 yaş üstü": {"dogru": 33, "toplam": 50},
}

dogru = sum(s["dogru"] for s in sonuclar.values())     # 172 + 188 + 33 = 393
toplam = sum(s["toplam"] for s in sonuclar.values())   # 200 + 200 + 50 = 450
print(f"Genel doğruluk: {dogru / toplam:.2f}")         # → Genel doğruluk: 0.87
```

%87 iyi bir sonuç gibi görünür. Şimdi aynı veriyi gruplara ayırıp, yayından önce çalışan basit bir **yayın kontrolü** yazalım. Kontrol iki kural uygular: her grubun doğruluğu en az 0.80 olmalı ve en iyi grupla en kötü grup arasındaki fark 0.10'u geçmemeli.

```python
ESIK_DOGRULUK = 0.80   # her grup için en düşük kabul edilebilir doğruluk
ESIK_FARK = 0.10       # gruplar arasında izin verilen en büyük fark

def yayin_kontrolu(sonuclar):
    oranlar = {g: s["dogru"] / s["toplam"] for g, s in sonuclar.items()}
    sorunlar = []
    for grup, oran in oranlar.items():
        if oran < ESIK_DOGRULUK:
            sorunlar.append(f"{grup}: doğruluk {oran:.2f}, eşik {ESIK_DOGRULUK}")
    fark = max(oranlar.values()) - min(oranlar.values())
    if fark > ESIK_FARK:
        sorunlar.append(f"gruplar arası fark {fark:.2f}, eşik {ESIK_FARK}")
    return oranlar, sorunlar

oranlar, sorunlar = yayin_kontrolu(sonuclar)
print({g: round(o, 2) for g, o in oranlar.items()})
print("YAYINA HAZIR" if not sorunlar else "YAYIN DURDURULDU")
for s in sorunlar:
    print("-", s)
# → {'kadın': 0.86, 'erkek': 0.94, '65 yaş üstü': 0.66}
# → YAYIN DURDURULDU
# → - 65 yaş üstü: doğruluk 0.66, eşik 0.8
# → - gruplar arası fark 0.28, eşik 0.1
```

Fonksiyon önce her grubun doğruluğunu ayrı hesaplar. Sonra iki kuralı sırayla dener ve ihlal edilen her kural için okunabilir bir sorun mesajı ekler. Sorun listesi boş değilse yayın durdurulur.

Sonuç çarpıcıdır. Genel doğruluk %87 iken 65 yaş üstü grupta doğruluk yalnızca %66'dır. Bu grup test verisinin sadece 50/450'sini, yani yaklaşık %11'ini oluşturduğu için kötü sonucu genel ortalamada neredeyse kaybolmuştu. Erkekler ile 65 yaş üstü arasındaki fark 28 puandır.

Bu kontrolün değeri kodun kendisinde değil, iki şeydedir. Birincisi, eşikler **önceden** ve yazılı olarak belirlenmiştir; sonuçları gördükten sonra "bu kadarı da kabul edilebilir" demek zorlaşır. İkincisi, kontrol her sürümde otomatik çalışır; birinin hatırlamasına bağlı değildir.

::: warning Eşikleri sonuçları gördükten sonra değiştirmeyin
Bir test başarısız olduğunda eşiği gevşetmek cazip gelebilir: "0.80 yerine 0.65 diyelim, nasılsa çoğu grup iyi". Bu, kontrolü anlamsız hale getirir. Eşikler değişecekse bunun gerekçesi yazılmalı, yetkili bir kişi onaylamalı ve değişiklik kaydedilmelidir. Aksi halde yayın kontrolü yalnızca bir formalite olur.
:::

::: tip Akılda tutun
Tek bir ortalama, küçük grupların kötü sonuçlarını gizler. Sonuçları her zaman gruplara ayırarak ölçün ve kabul eşiklerini sonuçları görmeden önce yazın.
:::

### Kırmızı takım testi

Normal testler sistemin olağan kullanımda nasıl davrandığını ölçer. **Kırmızı takım testi** (**red teaming**) ise sistemi bilerek zorlamaktır: bir grup kişi saldırgan gibi düşünüp sistemi yanıltmaya, kurallarını aşmaya ya da zararlı çıktı üretmeye çalışır. Terim askeri tatbikatlardan gelir; "kırmızı takım" düşmanı oynayan taraftır.

Bir sohbet asistanı için kırmızı takım şu soruları dener: Asistan, kurallarını unutması için kandırılabilir mi? Kişisel bilgileri sızdırabilir mi? Tehlikeli bir işin talimatlarını verebilir mi? Bulunan her açık kaydedilir, düzeltilir ve düzeltmenin işe yarayıp yaramadığı yeniden test edilir.

### Dağıtım: belgeleme ve itiraz yolu

Sistem yayına alınırken, onu kullanacak kişilerin bilmesi gerekenler yazılı hale getirilir. Bunun en yaygın aracı **model kartıdır** (**model card**). Margaret Mitchell ve arkadaşları bu fikri 2019'da FAT* konferansında yayımlanan bir makalede önerdi. Model kartı, bir modelin yanında duran kısa bir belgedir ve şunları anlatır:

| Bölüm | İçerik örneği |
| --- | --- |
| Model ayrıntıları | Kim geliştirdi, hangi sürüm, ne zaman? |
| Amaçlanan kullanım | "Kredi başvurularının ön değerlendirmesi için, uzman onayıyla." |
| Amaçlanmayan kullanım | "İşe alım ya da sigorta kararlarında kullanılmamalıdır." |
| Değerlendirme verisi | Hangi verilerle test edildi? |
| Grup bazında sonuçlar | Yaş, cinsiyet ve bölgeye göre ayrı ayrı doğruluk ve hata oranları |
| Etik değerlendirme ve sınırlılıklar | Bilinen zayıf noktalar, örneğin "65 yaş üstü başvurularda doğruluk düşüktür." |

Belgelemenin yanında, kararlardan etkilenen kişilere bir **itiraz yolu** sunmak da dağıtımın parçasıdır. Kişi bir yapay zeka sistemiyle muhatap olduğunu bilmeli, kararın gerekçesini öğrenebilmeli ve bir insana başvurabilmelidir.

::: tip Akılda tutun
Bir modelin ne yapabildiği kadar ne için kullanılmaması gerektiği de yazılmalıdır. Model kartındaki "amaçlanmayan kullanım" satırı, gelecekteki kötü kullanımın önündeki ilk engeldir.
:::

### İzleme: olay kaydı ve geri çekme

Yayına alınan bir sistem izlenmeye devam eder. Gerçek dünyadaki veri, eğitim verisinden zamanla uzaklaşabilir. Kullanıcılar sistemi beklenmedik biçimlerde kullanabilir. İzleme adımında üç pratik öne çıkar:

- **Performans takibi:** Doğruluk ve hata oranları, gruplara göre ayrılmış halde düzenli olarak ölçülür.
- **Olay kaydı** (**incident log**): Sistemin yol açtığı her zarar ya da ciddi hata kaydedilir, nedeni araştırılır ve benzerinin tekrarlanmaması için önlem alınır.
- **Geri çekme planı:** Sistem ciddi bir sorun çıkarırsa onu kimin, nasıl kapatacağı önceden bellidir. Kapatıldığında işin nasıl süreceği de (örneğin insanlara geri dönmek) planlanmıştır.

::: danger Kapatılamayan sistem
Bir yapay zeka sistemi bir işin tek yürütücüsü haline gelmişse ve onu kapatınca iş tamamen duruyorsa, ciddi bir sorun çıktığında kurum onu kapatmakta tereddüt eder. Bu yüzden kritik işlerde her zaman çalışan bir yedek süreç tutulmalı ve sistemi durdurma yetkisi açıkça birine verilmelidir.
:::

## İnsan gözetimi

"Son karar insanda" sözü sık duyulur, ama insanın süreçte nerede durduğu çok farklı olabilir. Üç temel düzen vardır:

<AiHumanOversightDiagram />

- **İnsan döngüde** (**human-in-the-loop**): Model yalnızca öneri verir; her karar bir insanın onayından geçer. Tıbbi tanı önerileri ve büyük tutarlı kredi kararları için uygundur.
- **İnsan döngünün üstünde** (**human-on-the-loop**): Sistem kararları kendisi verir, bir insan süreci izler ve gerektiğinde müdahale edip durdurabilir. Kararların sayısı çok, tek tek etkisi görece küçükse uygundur.
- **İnsan döngü dışında** (**human-out-of-the-loop**): Sistem kendi başına çalışır; insan yalnızca tasarlar ve sonradan denetler. Spam filtresi gibi, hatanın bedeli düşük ve kolayca düzeltilebilir olduğu işler için uygundur.

Hangi düzenin seçileceği, bir hatanın ne kadar zarar verdiğine ve ne kadar kolay geri alınabildiğine bağlıdır.

::: warning Otomasyon yanlılığı: onay düğmesine basmak gözetim değildir
İnsan döngüde olsa bile, sistem çoğu zaman haklı çıkıyorsa insan zamanla önerileri sorgulamadan onaylamaya başlar. Bu eğilime **otomasyon yanlılığı** (**automation bias**) denir. Günde yüzlerce öneriyi birkaç saniyede onaylayan bir çalışan, kağıt üzerinde "döngüde" olsa da gerçekte gözetim yapmıyordur. Gerçek gözetim için onaylayan kişinin yeterli zamanı, eğitimi, kararı değiştirme yetkisi ve modelin gerekçesini görebileceği bir arayüzü olmalıdır. AB Yapay Zeka Yasası da yüksek riskli sistemlerde insan gözetimini düzenlerken bu eğilime açıkça dikkat çeker.
:::

::: tip Akılda tutun
İnsan gözetimini, insanın süreçte nerede durduğuna ve kararı gerçekten değiştirebilip değiştiremediğine bakarak değerlendirin. Göstermelik bir onay adımı, hiç onay olmamasından daha tehlikeli olabilir; çünkü sorumluluğu insana yükler ama denetimi sağlamaz.
:::

## Kurumda sorumluluk kimde?

Sorumlu yapay zeka yalnızca mühendislerin işi değildir. İyi işleyen bir kurumda roller açıkça dağıtılır:

- **Geliştirme ekibi** testleri yazar, model kartını hazırlar, grup bazında sonuçları raporlar.
- **Ürün sahibi** sistemin hangi amaçla kullanılacağına ve kabul eşiklerine karar verir.
- **Bağımsız bir gözden geçirme grubu** (risk, hukuk, etik uzmanları) yüksek riskli sistemleri yayından önce inceler ve gerekirse durdurur.
- **Üst yönetim** kurumun yapay zeka politikasını onaylar ve kaynak ayırır.

Bu rollerin kurum düzeyinde nasıl örgütlendiği, NIST'in çerçevesi ve ISO/IEC 42001 gibi standartlarla birlikte [Yapay zeka yönetişimi](./governance) konusunda anlatılır.

## Sık yapılan hatalar

::: warning Etiği sona bırakmak
Etik ve adillik kontrollerini yayından bir hafta önceye bırakmak, sorunları bulduğunuzda düzeltmenin en pahalı olduğu ana bırakmak demektir. Veri toplanıp model eğitildikten sonra temsil sorunu çıkarsa, çoğu zaman en baştan başlamak gerekir. Kontroller, yaşam döngüsünün her adımına dağıtılmalıdır.
:::

::: warning Kontrol listesini doldurmak için doldurmak
Her soruya "evet" yazılan bir kontrol listesi, sorunları bulmak yerine gizler. Bir kontrol listesi, her cevabın bir kanıta (bir test sonucuna, bir belgeye, bir onaya) bağlandığı ölçüde işe yarar.
:::

::: warning Etik süsleme
Bir kurumun gerçekte uygulamadığı ilkeleri tanıtım amacıyla yayımlamasına İngilizcede **ethics washing** denir. Bunu ayırt etmenin yolu, ilkelerin yanında somut kontrollerin, sorumlu kişilerin ve yayımlanmış sonuçların olup olmadığına bakmaktır.
:::

::: tip Akılda tutun
Sorumlu yapay zeka bir kez yapılan bir onay değil, her sürümde tekrarlanan bir alışkanlıktır: önceden yazılmış eşikler, kanıta bağlı kontroller ve adı belli sorumlular.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sorumlu yapay zeka | Responsible AI | Etik ilkeleri ölçülebilir hedeflere, sorumluluklara ve süreçlere dönüştüren uygulamalar. |
| Güvenilir yapay zeka | Trustworthy AI | Geçerli, emniyetli, güvenli, şeffaf, açıklanabilir, mahremiyete saygılı ve adil sistem. |
| Etki değerlendirmesi | Impact assessment | Bir sistemin kimleri nasıl etkileyebileceğinin önceden incelenmesi. |
| Veri kartı | Datasheet for datasets | Bir veri kümesinin amacını, içeriğini, toplanışını ve önerilen kullanımını anlatan belge. |
| Ayrıştırılmış değerlendirme | Disaggregated evaluation | Sonuçların gruplara ayrılarak ayrı ayrı ölçülmesi. |
| Kırmızı takım testi | Red teaming | Sistemi bilerek yanıltmaya ve kurallarını aşmaya çalışan test. |
| Model kartı | Model card | Bir modelin amacını, sınırlarını ve grup bazında sonuçlarını anlatan kısa belge. |
| İnsan döngüde | Human-in-the-loop | Her kararın bir insanın onayından geçtiği düzen. |
| İnsan döngünün üstünde | Human-on-the-loop | Sistemin karar verdiği, insanın izleyip durdurabildiği düzen. |
| Otomasyon yanlılığı | Automation bias | Otomatik önerilere gereğinden fazla güvenip sorgulamadan onaylama eğilimi. |
| Olay kaydı | Incident log | Sistemin yol açtığı zarar ve ciddi hataların kaydı. |
| Etik süsleme | Ethics washing | Uygulanmayan etik ilkelerin tanıtım amacıyla yayımlanması. |

## Özet

::: tip Özet
- Sorumlu yapay zeka, etik ilkeleri kimin, neyi, hangi ölçütle ve ne zaman kontrol edeceğini belirleyen somut uygulamalara dönüştürür.
- NIST AI RMF 1.0 (2023) güvenilir yapay zekanın yedi özelliğini sayar. Bu özellikler arasında dengeler vardır ve bu dengeler bilinçli kurulmalıdır.
- Sorumluluk yaşam döngüsünün her adımına dağıtılır: tasarımda etki değerlendirmesi, veride köken ve temsil, testte grup bazında ölçüm, dağıtımda belgeleme ve itiraz yolu, izlemede olay kaydı ve geri çekme.
- Genel ortalama küçük grupların kötü sonuçlarını gizler. Sonuçları gruplara ayırın ve kabul eşiklerini önceden yazın.
- Veri kartları (2018) ve model kartları (2019) bir veri kümesinin ve bir modelin ne olduğunu, ne için kullanılmaması gerektiğini belgeler.
- İnsan gözetimi üç düzende olabilir. Seçim, hatanın büyüklüğüne ve geri alınabilirliğine bağlıdır. Otomasyon yanlılığı göstermelik onayları gerçek gözetimden ayırır.
- Etiği sona bırakmak, kontrol listesini kanıtsız doldurmak ve etik süsleme en sık yapılan hatalardır.
:::

## Kaynaklar

- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [NIST AIRC: AI RMF, Trustworthy AI characteristics](https://airc.nist.gov/airmf-resources/airmf/3-sec-characteristics/)
- [Mitchell ve arkadaşları (2019): Model Cards for Model Reporting](https://arxiv.org/abs/1810.03993)
- [Gebru ve arkadaşları (2018, 2021): Datasheets for Datasets](https://arxiv.org/abs/1803.09010)
- [OECD.AI: OECD AI Principles](https://oecd.ai/en/ai-principles)
