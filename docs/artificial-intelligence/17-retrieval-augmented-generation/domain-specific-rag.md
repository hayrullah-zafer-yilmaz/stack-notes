---
title: Alana özgü RAG (Domain-Specific RAG)
description: Hukuk, sağlık, finans ve teknik belgeler için RAG; alanların farkları, RAG'in bu alanlarda hatayı azaltıp yok etmediğini gösteren çalışmalar (hukuk araçları, FinanceBench, MIRAGE), kısaltma sözlüğüyle sorgu genişletme, madde sınırlarından parçalama ve atıf tanıma, alana özgü gömme modelleri, zorunlu atıf ve sayıların kodla denetimi, risk tabanlı insan incelemesi ve onaylı kaynaklar.
---

# Alana özgü RAG (Domain-Specific RAG)

Genel amaçlı bir RAG hattı, bir şirketin iç wiki'si için çoğu zaman yeterince iyi çalışır. Aynı hattı bir hukuk bürosunun içtihat arşivine, bir hastanenin klinik rehberlerine ya da bir yatırım şirketinin finansal raporlarına bağladığınızda sorunlar başlar. Bu alanların kendi dili, kendi belge yapısı ve hata için çok düşük bir toleransı vardır. Bu sayfada alanların neden farklı olduğunu, sözlükle ve yapıya göre parçalamayla getirmeyi nasıl iyileştireceğinizi, her iddiaya atıf zorunluluğunu kodla nasıl denetleyeceğinizi ve insan incelemesini hatta nereye koyacağınızı göreceksiniz.

::: info Bu konuda
- Alanlar neden farklı?
- RAG bu alanlarda hatayı azaltır ama yok etmez
- Alan sözlüğü ve kısaltmalar
- Belgenin yapısına göre parçalamak ve atıfları tanımak
- Alana özgü gömme modelleri
- Zorunlu atıf ve kodla denetim
- İnsan incelemesi
- Tuzaklar ve güvenlik
:::

## Alanlar neden farklı?

Alana özgü RAG (**domain-specific RAG**), genel RAG hattının bir alanın terimlerine, belge yapısına ve doğrulama gereksinimlerine göre uyarlanmış biçimidir. Dört alan yaygın örneklerdir:

| Alan | Terimler ve dil | Belge yapısı | Tipik hata | Ek denetim |
| --- | --- | --- | --- | --- |
| Hukuk | Kanun kısaltmaları, madde ve fıkra atıfları, Latince ifadeler | Kanun, madde, fıkra, bent; kararlar | Var olmayan bir karara ya da maddeye atıf, yürürlükten kalkmış metin | Atıfların varlığı, yürürlük tarihi |
| Sağlık | Kısaltmalar (KOAH, HT), ilaç adları, kodlar | Rehberler, prospektüsler, hasta kayıtları | Yanlış doz, başka hasta grubunun önerisi | Sayıların kaynakla eşleşmesi, uzman onayı |
| Finans | Oranlar, şirket kodları, dönemler (2025/Ç3) | Raporlar, tablolar, dipnotlar | Yanlış dönem ya da yanlış satırdan sayı | Sayı ve dönem denetimi, hesap kontrolü |
| Teknik | Sürüm numaraları, hata kodları, API adları | Kılavuzlar, sürüm notları, kod | Başka sürümün talimatı | Sürüm filtresi, kodun çalıştırılması |

Tablonun son sütunu bu sayfanın ana fikrini taşır: bu alanlarda "model iyi bir cevap yazdı mı?" sorusu yetmez. Cevabın her parçasının bir kaynağa dayandığını ve kaynağın gerçekten o şeyi söylediğini, mümkün olduğunca kodla, gerektiğinde bir uzmanla denetlemek gerekir.

## RAG bu alanlarda hatayı azaltır ama yok etmez

RAG'in uzmanlık alanlarında halüsinasyonu "ortadan kaldırdığı" sık duyulan bir iddiadır. Ölçümler daha temkinli bir tablo çizer:

- **Hukuk:** Magesh ve arkadaşları (arXiv 2024), RAG kullanan ticari hukuk araştırma araçlarını (LexisNexis'in Lexis+ AI'ı, Thomson Reuters'ın Westlaw AI-Assisted Research ve Ask Practical Law AI araçları) karşılaştırma için GPT-4 ile birlikte test etti. Araçlar genel amaçlı sohbet modellerinden daha az halüsinasyon üretti, ama her biri sorguların %17 ile %33'ünde halüsinasyon üretti. Yazarlar, satıcıların RAG'in halüsinasyonu "ortadan kaldırdığı" iddialarının abartılı olduğu sonucuna vardı.
- **Finans:** Islam ve arkadaşlarının FinanceBench çalışması (arXiv 2023), halka açık şirketler hakkında 10.231 soruluk bir test kümesi kurdu. Test edilen yapılandırmalardan birinde, bir getirme sistemiyle kullanılan GPT-4-Turbo soruların %81'ini yanlış cevapladı ya da cevaplamayı reddetti.
- **Sağlık:** Xiong ve arkadaşları (arXiv 2024), beş tıbbi soru-cevap veri kümesinden 7.663 soruluk MIRAGE adlı bir test kümesi kurdu ve 41 farklı kaynak, getirici ve model birleşimini denedi. RAG, altı modelin doğruluğunu düşünce zinciri prompt'una göre %18'e kadar artırdı. Aynı çalışma tıbbi RAG'de de ortada kaybolma etkisini gözledi.

Üç çalışmanın ortak dersi şudur: RAG bu alanlarda değerlidir, ama tek başına güvenilir bir sistem kurmaz. Kalan hataların büyük kısmı getirmenin doğru metni bulamamasından, modelin bulduğu metni yanlış okumasından ya da kaynakta olmayanı eklemesinden gelir. Bu sayfanın geri kalanı bu üç noktaya karşı alınabilecek önlemleri anlatır.

::: tip Akılda tutun
Uzmanlık alanlarında RAG hatayı azaltır, sıfırlamaz. Sistemi "doğru cevap verir" varsayımıyla değil, "her cevabı denetlenebilir kılar" hedefiyle tasarlayın.
:::

## Alan sözlüğü ve kısaltmalar

Uzmanlık alanları kısaltmalarla konuşur. Bir doktor "KOAH hastasına aşı" yazar, rehber ise "kronik obstrüktif akciğer hastalığı olan hastalarda" der. Anahtar sözcük araması bu ikisini hiç eşleştiremez. Genel amaçlı bir gömme modeli ise kısaltmayı eğitim verisinde yeterince görmediyse ilişkiyi zayıf kurar. Bunun en ucuz çözümü, kurum içinde bakımı yapılan bir alan sözlüğüyle sorguyu genişletmektir. Genel yöntemler [Sorgu genişletme](./query-expansion) konusunda.

Aşağıdaki kodda iki parçalık kurgusal bir hastane bilgi tabanı ve iki kısaltmalık bir sözlük var. Getirme, gerçek bir gömme modeli yerine sorgu ile parça arasındaki ortak sözcük sayısına bakıyor.

```python
# Kurgusal bir hastane bilgi tabanından iki parça.
parcalar = {
    "p1": "kronik obstrüktif akciğer hastalığı olan hastalarda yıllık grip aşısı önerilir",
    "p2": "hipertansiyon tanılı hastalarda tansiyon evde günde iki kez ölçülür",
}
# Alan sözlüğü: kısaltma -> açılımı (kurum içinde bakımı yapılan bir liste).
sozluk = {
    "koah": "kronik obstrüktif akciğer hastalığı",
    "ht": "hipertansiyon",
}


def genislet(sorgu):
    sozcukler = sorgu.lower().split()
    return " ".join(sozluk.get(s, s) for s in sozcukler)


def ortak_sozcuk(sorgu, metin):
    return len(set(sorgu.split()) & set(metin.split()))


for sorgu in ["KOAH hastasına aşı", "HT hastası ölçüm"]:
    for ad, s in [("ham", sorgu.lower()), ("genişletilmiş", genislet(sorgu))]:
        puanlar = {k: ortak_sozcuk(s, m) for k, m in parcalar.items()}
        print(f"{sorgu:20} {ad:14} {puanlar}")
```

```text
KOAH hastasına aşı   ham            {'p1': 0, 'p2': 0}
KOAH hastasına aşı   genişletilmiş  {'p1': 4, 'p2': 0}
HT hastası ölçüm     ham            {'p1': 0, 'p2': 0}
HT hastası ölçüm     genişletilmiş  {'p1': 0, 'p2': 1}
```

Ham sorgularda hiçbir parça tek bir ortak sözcük bile almadı; getirici iki parça arasında seçim yapamaz. Sözlükle genişletilen sorgular doğru parçayı buldu. İkinci sorguda yalnızca 1 ortak sözcük kaldığına dikkat edin: "aşı" ile "aşısı", "ölçüm" ile "ölçülür" eşleşmedi. Türkçenin ekleri anahtar sözcük aramasını ayrıca zorlaştırır; bu konu [Anahtar sözcükle getirme](./keyword-retrieval) sayfasında anlatılıyor. Gerçek bir sistemde sözlük genişletmesi, ekleri ve kökleri işleyen bir anahtar sözcük aramasıyla ve bir vektör aramasıyla birlikte kullanılır ([Hibrit getirme](./hybrid-retrieval)).

Sözlüğün bir bakım maliyeti vardır ve bu maliyet bir avantajdır: alan uzmanları sözlüğü okuyabilir, düzeltebilir ve onaylayabilir. Aynı kısaltmanın iki anlamı olabilir (tıpta "MS" hem multipl skleroz hem mitral stenoz için kullanılır); böyle durumlarda kısaltmayı iki açılımla birden genişletmek ya da kullanıcının bölümüne göre seçmek gerekir.

## Belgenin yapısına göre parçalamak ve atıfları tanımak

Hukuk metinlerinin doğal birimi maddedir. Sabit uzunlukta parçalama bir maddeyi ortasından böler ya da iki maddeyi tek parçaya koyar. Atıf yapılması gereken birim "Madde 3" iken, parça "Madde 2'nin sonu ve Madde 3'ün başı" olur. Yapıya göre parçalamanın genel yöntemi [Hiyerarşik parçalama](./hierarchical-chunking) konusunda; burada alana özgü bir adımı ekliyoruz: kullanıcının sorusundaki madde atıflarını tanımak.

Hukukçular çoğu zaman "TBK m. 344" gibi bir atıfla sorar. Bu, anlamsal arama gerektiren bir soru değildir; bilinen bir maddenin metnini istemektir. Aşağıdaki kod, kurgusal bir yönetmeliği (KKY, gerçek bir mevzuat değildir) madde sınırlarından parçalıyor ve sorgudaki farklı atıf yazımlarını bir düzenli ifadeyle (**regular expression**) tanıyor.

```python
import re

# Kurgusal bir yönetmelik; gerçek bir mevzuat değildir.
yonetmelik = """Madde 1 - Amaç
Bu yönetmelik konut kiralarının artırılmasına ilişkin usulleri düzenler.
Madde 2 - Tanımlar
Kiraya veren: konutu kiraya veren kişidir. Kiracı: konutu kullanan kişidir.
Madde 3 - Artış oranı
Yıllık kira artışı sözleşmede yazan oranı aşamaz. Oran yazılmamışsa artış yapılamaz.
Madde 4 - Bildirim
Kiraya veren artışı en az 30 gün önce yazılı olarak bildirir."""

# 1) Sabit boyut yerine madde sınırlarından parçala.
parcalar = {}
for blok in re.split(r"\n(?=Madde \d+ )", yonetmelik):
    numara = int(re.match(r"Madde (\d+)", blok).group(1))
    parcalar[("KKY", numara)] = blok
print("parçalar:", list(parcalar))

# 2) Sorgudaki atıfları tanı: "KKY m. 3", "KKY md. 3", "KKY madde 3", "KKY'nin 3. maddesi".
ATIF = re.compile(r"\b(KKY)(?:'nin)?\s*(?:m\.|md\.|madde)?\s*(\d+)(?:\.\s*maddesi)?", re.IGNORECASE)


def atif_bul(sorgu):
    return [(kod.upper(), int(no)) for kod, no in ATIF.findall(sorgu)]


for sorgu in ["KKY md. 3 ne diyor?", "kky m.4 süresi", "KKY'nin 2. maddesi", "kira artışı ne zaman bildirilir?"]:
    atiflar = atif_bul(sorgu)
    if atiflar:
        print(f"{sorgu:34} -> doğrudan: {[parcalar[a].splitlines()[0] for a in atiflar]}")
    else:
        print(f"{sorgu:34} -> atıf yok, anlamsal aramaya git")
```

```text
parçalar: [('KKY', 1), ('KKY', 2), ('KKY', 3), ('KKY', 4)]
KKY md. 3 ne diyor?                -> doğrudan: ['Madde 3 - Artış oranı']
kky m.4 süresi                     -> doğrudan: ['Madde 4 - Bildirim']
KKY'nin 2. maddesi                 -> doğrudan: ['Madde 2 - Tanımlar']
kira artışı ne zaman bildirilir?   -> atıf yok, anlamsal aramaya git
```

`re.split(r"\n(?=Madde \d+ )", ...)` metni, ardından "Madde" ve bir sayı gelen her satır sonundan böldü. `(?=...)` bir ileri bakıştır (**lookahead**): bölme noktasını bulur ama "Madde" sözcüğünü tüketmez, bu yüzden her parça kendi başlığıyla başlar. Her parça `("KKY", numara)` anahtarıyla saklandı; bu anahtar parçanın üst verisi olarak indekse yazılır ve atıf göstermenin de temeli olur.

İlk üç sorgu farklı yazımlarla yapılmış atıflar içeriyor ve üçü de doğrudan doğru maddeye gitti. Burada benzerlik araması yapılmadı; anahtarla bulundu, bu yüzden "Madde 3 yerine benzer görünen Madde 4" gibi bir hata olamaz. Son sorgu bir atıf içermiyor ve normal anlamsal getirmeye bırakıldı. Bu ayrım, [Sorgu yönlendirme](./query-routing) konusunun alana özgü bir örneğidir. Kanunlar değiştiği için madde parçalarına bir de yürürlük aralığı eklemek gerekir; bu [Zamana duyarlı RAG](./temporal-rag) konusunda anlatıldı.

Finans ve teknik belgelerde aynı fikir farklı yapılara uygulanır. Finansal raporlarda tablo satırlarını, dönemi ve birimi bir arada tutan parçalar gerekir; bir sayının hangi dönemin hangi kalemine ait olduğu kaybolursa model doğru sayıyı yanlış soruya verir. Tabloların okunması [Belge ayrıştırma](./document-parsing) konusunda anlatılıyor. Teknik belgelerde ise sürüm numarası her parçanın üst verisi olmalı ve kullanıcının sürümüne göre filtrelenmelidir.

## Alana özgü gömme modelleri

Genel amaçlı gömme modelleri, alanın uzmanca dilinde zayıf kalabilir. Bunun bir çözümü, alanın verisiyle eğitilmiş bir gömme modeli kullanmaktır. Örneğin Jin ve arkadaşlarının MedCPT modeli (arXiv 2023), PubMed'in 255 milyon kullanıcı tıklama kaydıyla karşıtsal (**contrastive**) olarak eğitilmiş bir getirici ve yeniden sıralayıcı çiftidir. Yazarlar modelin altı biyomedikal bilgi getirme görevinde en iyi sonuçları verdiğini ve kendisinden çok daha büyük genel modelleri geçtiğini bildirdi.

Alana özgü bir model her zaman genel bir modelden iyi değildir. Yeni ve büyük genel modeller birçok alanda iyi sonuç verir. Alana özgü modeller ise çoğu zaman İngilizce veriyle eğitilmiştir ve Türkçe belgelerde avantajını kaybedebilir. Tek güvenilir yol, kendi alanınızdan, kendi dilinizde, uzmanların etiketlediği bir test kümesi kurmak ve aday modelleri bu kümede karşılaştırmaktır. Model seçimi [Gömme modelleri](../16-embeddings-and-vector-databases/embedding-models), ölçme yöntemi [Gömme değerlendirme](../16-embeddings-and-vector-databases/embedding-evaluation) konusunda. Bir dil modelini alanın verisiyle eğitmeye devam etmek ise [Alana uyarlanmış ön eğitim](../10-large-language-models/domain-adaptive-pretraining) konusunda anlatılıyor.

::: tip Akılda tutun
Alanın dilini getiriciye iki yoldan öğretebilirsiniz: uzmanların bakımını yaptığı bir sözlükle ya da alanın verisiyle eğitilmiş bir modelle. Hangisinin işe yaradığını yalnızca kendi alanınızın test kümesi söyler.
:::

## Zorunlu atıf ve kodla denetim

Uzmanlık alanlarında atıf bir kolaylık değil, bir zorunluluktur. Bir avukat, kaynağı gösterilmeyen bir hukuki iddiayı kullanamaz; bir doktor, kaynağı belli olmayan bir doz bilgisine güvenemez. Bu yüzden cevap prompt'u modelden her iddiaya atıf vermesini ister ([Atıf üretme](./citation-generation)). Ama modelin atıf vermesi, atfın doğru olduğu anlamına gelmez. Atıflar kodla denetlenmelidir.

Kodla yapılabilecek en etkili denetimlerden ikisi şunlardır: her cümlenin bir atfı var mı ve cümledeki sayılar atıf verilen kaynakta geçiyor mu? Sayı denetimi özellikle değerlidir, çünkü uzmanlık alanlarındaki en zararlı hatalar sayılarda olur: süre, doz, oran, tutar. Aşağıdaki kodda modelin cevabı **elle yazıldı** ve bilerek iki hata içeriyor.

```python
import re

kaynaklar = {
    "KKY m.3": "Yıllık kira artışı sözleşmede yazan oranı aşamaz. Oran yazılmamışsa artış yapılamaz.",
    "KKY m.4": "Kiraya veren artışı en az 30 gün önce yazılı olarak bildirir.",
}

# Sahte modelin cevabı: elle yazıldı, iki hata içeriyor.
cevap = ("Kiraya veren artışı en az 30 gün önce bildirir [KKY m.4]. "
         "Artış sözleşmedeki oranı aşamaz [KKY m.3]. "
         "Kiracı 15 gün içinde itiraz edebilir [KKY m.4]. "
         "Kiracı artışı kabul etmek zorundadır.")


def denetle(cevap):
    sorunlar = []
    for cumle in re.split(r"(?<=\.)\s+", cevap.strip()):
        atiflar = re.findall(r"\[([^\]]+)\]", cumle)
        if not atiflar:
            sorunlar.append(("atıfsız cümle", cumle))
            continue
        for atif in atiflar:
            if atif not in kaynaklar:
                sorunlar.append(("bilinmeyen kaynak", cumle))
                continue
            for sayi in re.findall(r"\d+", re.sub(r"\[[^\]]+\]", "", cumle)):
                if sayi not in re.findall(r"\d+", kaynaklar[atif]):
                    sorunlar.append((f"{sayi} sayısı {atif} içinde yok", cumle))
    return sorunlar


sorunlar = denetle(cevap)
for tur, cumle in sorunlar:
    print(f"- {tur}: {cumle}")
print("karar:", "uzman incelemesine gönder" if sorunlar else "kullanıcıya göster")
```

```text
- 15 sayısı KKY m.4 içinde yok: Kiracı 15 gün içinde itiraz edebilir [KKY m.4].
- atıfsız cümle: Kiracı artışı kabul etmek zorundadır.
karar: uzman incelemesine gönder
```

`denetle` cevabı nokta ve ardından gelen boşluktan cümlelere ayırıyor. Her cümlede köşeli parantez içindeki atıfları buluyor. Atıf yoksa cümleyi "atıfsız" diye işaretliyor. Atıf varsa, atıf işaretini çıkardıktan sonra cümlede kalan her sayının, atıf verilen kaynağın metninde geçip geçmediğine bakıyor.

İlk iki cümle temiz geçti: 30 sayısı Madde 4'te gerçekten var, ikinci cümlede sayı yok. Üçüncü cümle "15 gün" diyor ve Madde 4'e atıf veriyor, ama Madde 4'te 15 diye bir sayı yok; model ya uydurdu ya da başka bir yerden karıştırdı. Dördüncü cümle hiçbir kaynağa dayanmıyor ve üstelik hukuken iddialı bir cümle. İki sorun bulunduğu için cevap kullanıcıya gitmek yerine incelemeye yönlendirildi.

Bu denetim kaba ama ucuzdur ve tam da en tehlikeli hataları yakalar. Sınırlarını da bilin: "otuz gün" gibi yazıyla yazılmış sayıları, birim farklarını ("bir ay" ile "30 gün") ve sayı içermeyen yanlış iddiaları kaçırır. Bir iddianın kaynakla desteklenip desteklenmediğini daha kapsamlı ölçmek [Dayanaklılık ve sadakat değerlendirmesi](./faithfulness-evaluation) ve [Atıf doğruluğu](./citation-accuracy) konularında anlatılıyor.

::: tip Akılda tutun
Her cümleye atıf isteyin, ama atfa güvenmeyin: var olup olmadığını ve cümledeki sayıların kaynakta geçip geçmediğini kodla denetleyin. Denetimden geçemeyen cevabı kullanıcıya değil, incelemeye gönderin.
:::

## İnsan incelemesi

Bazı cevaplar hiçbir otomatik denetimden sonra bile doğrudan kullanıcıya gitmemelidir: bir hastanın ilaç dozu, bir davanın son başvuru tarihi, bir yatırım kararı. Bu durumlarda RAG bir taslak hazırlar, bir uzman onaylar ya da düzeltir. Buna insan incelemesi (**human review**) ya da döngüde insan (**human-in-the-loop**) denir.

Her cevabı bir uzmana göstermek ölçeklenmez. Bu yüzden inceleme risk tabanlı yapılır: bir cevabın incelemeye gidip gitmeyeceğine iki şey karar verir. Birincisi konunun riskidir (doz, süre, tutar içeren sorular yüksek risklidir). İkincisi otomatik denetimlerin sonucudur (atıfsız cümle, kaynakta olmayan sayı, düşük getirme puanı). Uygun kaynak hiç bulunamadıysa sistem cevap üretmemeli, bunu açıkça söylemelidir; bilinmeyeni kabul etmek [Cevap üretme](./answer-generation) konusunda anlatıldı.

<RagDomainSpecificRagReviewFlowDiagram />

İnceleme ekranı uzmanın işini kolaylaştırmalıdır. Uzman, her cümlenin yanında atıf verilen kaynağın ilgili bölümünü görebilmeli, otomatik denetimin işaretlediği yerleri ayırt edebilmeli ve tek tıkla onaylayabilmeli ya da düzeltebilmelidir. Uzmanın yaptığı her düzeltme değerli bir veridir: yeni bir sözlük girdisine, yeni bir test örneğine ya da bir getirme hatasının tespitine dönüşür. Bu geri besleme döngüsü, sistemin zamanla daha az incelemeye ihtiyaç duymasını sağlar. Neyin iyileştiğini [RAG değerlendirmesi](./rag-evaluation) konusundaki yöntemlerle ölçün.

## Tuzaklar ve güvenlik

::: warning "Bu bir tavsiye değildir" notu yetmez
Cevabın altına konan bir uyarı notu, hatalı bir cevabın zararını ortadan kaldırmaz; kullanıcılar bu notları çoğu zaman okumaz. Uyarı notu tasarımın yerine geçmemelidir. Yüksek riskli cevapları denetimsiz göstermemek, kaynak yoksa cevap vermemek ve her iddiayı kaynağa bağlamak gerçek önlemlerdir.
:::

::: warning Genel bilgiyle doldurulan boşluklar
Bağlamda cevap yoksa model, ağırlıklarındaki genel bilgiyle makul görünen bir cevap yazabilir. Genel bir sohbette bu bazen yardımcıdır; sağlıkta ve hukukta tehlikelidir, çünkü genel bilgi başka bir ülkenin mevzuatından, eski bir rehberden ya da başka bir hasta grubundan gelebilir. Prompt'ta modelden yalnızca bağlama dayanmasını isteyin ([Bilgiye dayandırma](./knowledge-grounding)) ve atıfsız cümleleri kodla yakalayın.
:::

::: danger Onaysız kaynaklar ve zehirlenmiş bilgi tabanı
Uzmanlık alanında bir RAG sistemi, bilgi tabanına giren her belgeye uzman sözü gibi davranır. Kullanıcıların yüklediği bir belge, bir web sayfasından alınmış bir metin ya da kötü niyetle değiştirilmiş bir rehber; yanlış bir dozu, sahte bir mahkeme kararını ya da gizlenmiş bir talimatı sisteme sokabilir. Getirmeyi yalnızca onaylı kaynaklarla sınırlayın. Her parçanın üst verisine kaynağını, sürümünü ve onaylayan kişiyi yazın. Yeni bir kaynağın indekse girmesini bir onay adımına bağlayın. Böylece cevabı etkileyebilen her metnin kimden geldiği bilinir ve onaysız bir metin hiçbir zaman bağlama giremez. Bilgi tabanına gizlenen talimatların genel resmi [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) konusunda.
:::

::: danger Hasta ve müvekkil verisi
Sağlık ve hukuk alanlarında indekslenen belgeler çoğu zaman kişisel ve özel nitelikli veri içerir. Bu belgeleri harici bir gömme ya da LLM servisine göndermek bir veri aktarımıdır ve bir kullanıcının başka bir hastanın kaydını getirmesi ağır bir ihlaldir. Yetki filtrelerini, kişisel verinin maskelenmesini ve hukuki çerçeveyi [Kurumsal RAG](./enterprise-rag) konusunda anlatılan biçimde kurun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Alana özgü RAG | domain-specific RAG | Bir alanın terimlerine, belge yapısına ve doğrulama gereksinimlerine uyarlanmış RAG. |
| Alan sözlüğü | domain glossary | Alanın kısaltmalarını ve eş anlamlılarını tutan, uzmanların bakımını yaptığı liste. |
| Düzenli ifade | regular expression | Metinde bir kalıbı arayan küçük bir dil; burada madde atıflarını tanımak için kullanıldı. |
| İleri bakış | lookahead | Bir konumdan sonra gelen metne bakan ama onu tüketmeyen düzenli ifade parçası. |
| Karşıtsal eğitim | contrastive training | Benzer çiftleri yakınlaştırıp benzemeyenleri uzaklaştıran eğitim. |
| Zorunlu atıf | mandatory citation | Cevaptaki her iddianın bir kaynağa bağlanması koşulu. |
| İnsan incelemesi | human review | Bir cevabın kullanıcıya gitmeden önce bir uzman tarafından onaylanması. |
| Döngüde insan | human-in-the-loop | Kararın bir adımında insanın yer aldığı sistem tasarımı. |

## Özet

::: tip Özet
- Hukuk, sağlık, finans ve teknik belgelerin kendi dili, belge yapısı ve çok düşük bir hata toleransı vardır.
- RAG bu alanlarda hatayı azaltır ama yok etmez: hukuk araçları sorguların %17 ile %33'ünde halüsinasyon üretti (2024); FinanceBench'te getirmeyle kullanılan GPT-4-Turbo soruların %81'ini yanlış cevapladı ya da reddetti (2023); MIRAGE'de RAG doğruluğu %18'e kadar artırdı (2024).
- Kısaltmalar ve eş anlamlılar için uzmanların bakımını yaptığı bir sözlükle sorguyu genişletin.
- Belgeyi doğal birimlerinden (madde, tablo satırı, sürüm) parçalayın; "KKY m. 3" gibi açık atıfları tanıyıp doğrudan getirin.
- Alana özgü gömme modellerini kendi dilinizde, kendi test kümenizde ölçmeden seçmeyin.
- Her cümleye atıf isteyin ve atfın varlığını ve sayıların kaynakta geçtiğini kodla denetleyin.
- Riskli konuları ve denetimden geçemeyen cevapları uzman incelemesine gönderin; yalnızca onaylı kaynakları indeksleyin.
:::

## Kaynaklar

- [Magesh ve arkadaşları (2024): Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools (arXiv)](https://arxiv.org/abs/2405.20362)
- [Islam ve arkadaşları (2023): FinanceBench: A New Benchmark for Financial Question Answering (arXiv)](https://arxiv.org/abs/2311.11944)
- [Xiong ve arkadaşları (2024): Benchmarking Retrieval-Augmented Generation for Medicine (arXiv)](https://arxiv.org/abs/2402.13178)
- [Jin ve arkadaşları (2023): MedCPT: Contrastive Pre-trained Transformers with Large-scale PubMed Search Logs for Zero-shot Biomedical Information Retrieval (arXiv)](https://arxiv.org/abs/2307.00589)
