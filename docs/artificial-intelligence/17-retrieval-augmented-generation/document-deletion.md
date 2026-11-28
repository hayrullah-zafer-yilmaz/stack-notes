---
title: Belge silme (Document Deletion)
description: Silinen bir belgenin RAG sistemindeki bütün kopyalarını bulmak ve temizlemek; indeksler, eski indeksler, kayıt defteri, gömme ve cevap önbellekleri, yedekler ve loglar, mezar taşının indeks yapısındaki ve hattaki iki anlamı, silinen belgenin geri dönmesini önlemek, Qdrant'ta filtreyle silme, yumuşak ve kalıcı silme, doğrulama ve denetim kaydı, KVKK ve GDPR açısından dikkat edilecekler, tuzaklar ve güvenlik.
---

# Belge silme (Document Deletion)

Bir belgeyi kaynak sistemden silmek kolaydır. RAG sisteminden silmek ise o belgenin hat boyunca bıraktığı bütün izleri bulmayı gerektirir: parçalar, vektörler, önbellekteki cevaplar, eski indeksler, yedekler. Bu sayfada bir belgenin kaç yerde durduğunu, hepsinden nasıl silineceğini ve silinen belgenin bir yerden geri dönmesinin nasıl önleneceğini göreceksiniz.

::: info Bu konuda
- Bir belge kaç yerde durur?
- Yalnızca indeksten silmek yetmez
- Bütün kopyalardan silmek
- Mezar taşının iki anlamı
- Silinen belgenin geri dönmesini önlemek
- Hazır sistemlerde filtreyle silme
- Yumuşak silme ve kalıcı silme
- Doğrulama ve denetim kaydı
- Kişisel veri, KVKK ve GDPR
- Tuzaklar ve güvenlik
:::

## Bir belge kaç yerde durur?

Bir belge veri alımından geçtiğinde kopyaları çoğalır. Aşağıdaki tablo, bir RAG sisteminde silinen bir belgenin izinin kalabileceği yerleri listeliyor:

| Yer | Ne tutar? | Nasıl temizlenir? |
| --- | --- | --- |
| Kaynak sistem | Özgün belge | Kaynağın kendi silme süreci; hattın başlangıç noktası |
| Vektör indeksi | Parça vektörleri ve yükteki metin | Belge kimliğiyle filtreli silme |
| Anahtar sözcük indeksi | Parça metni ve ters indeks girdileri | Aynı belge kimliğiyle |
| Eski indeksler | Mavi-yeşil geçişten kalan indeks, deneme indeksleri | Her indekse ayrı ayrı ([Yeniden indeksleme](./re-indexing)) |
| Kayıt defteri | Parça kimlikleri, parça özetleri, parmak izi | Kaydı silip yerine bir mezar taşı bırakmak |
| Gömme önbelleği | `(model, metin özeti)` anahtarıyla vektörler | Defterdeki parça özetleriyle |
| Cevap ve anlamsal önbellek | Üretilmiş cevaplar, atıflar, soru vektörleri | Kaynağında silinen parça olan cevapları atmak ([RAG'de önbellekleme](./rag-caching)) |
| Türetilmiş metinler | Bağlam önekleri, RAPTOR gibi yapılardaki özetler | Belgeyle birlikte silmek; birden çok belgeyi özetleyen düğümleri yeniden üretmek |
| Loglar ve izleme kayıtları | Prompt'lar, getirilen parçalar, cevaplar | Saklama süresi, maskeleme |
| Değerlendirme kümeleri | Belgeden üretilmiş sorular ve altın cevaplar | Elle gözden geçirme |
| Yedekler ve anlık görüntüler | Yukarıdakilerin hepsi | Saklama süresi; geri yüklemede silme listesini yeniden uygulamak |

<RagDocumentDeletionCopiesDiagram />

Tablonun son üç satırı indeksleme hattının dışındadır ve en kolay unutulanlardır. Bir silme süreci tasarlarken önce bu tabloyu kendi sisteminiz için doldurun: her satır için kimin sorumlu olduğunu ve silmenin nasıl doğrulanacağını yazın.

## Yalnızca indeksten silmek yetmez

Aşağıdaki kod [Belge indeksleme](./document-indexing) sayfasındaki oyuncak indeksi ve [Artımlı indeksleme](./incremental-indexing) sayfasındaki `parcala` ve `artimli_indeksle` fonksiyonlarını kullanır; önce o iki koddaki tanımları aynı dosyaya koyun. İki belgelik bir sistem kuruyoruz: üretimdeki indeks (`oyuncak-v2`), geri dönüş için saklanan eski indeks (`oyuncak-v1`), bir gömme önbelleği ve bir cevap önbelleği. Sonra `masraf.md`'yi yalnızca üretim indeksinden siliyoruz.

```python
erisim = {"erisim": "tum-calisanlar"}
kaynak = {
    "izin.md": ("Yıllık izin 14 ile 26 gün arasındadır.\nİzin devredilebilir.", 100, erisim),
    "masraf.md": ("Yol masrafı fişle ödenir.\nForm ay sonunda teslim edilir.", 100, erisim),
}
indeks, defter = OyuncakIndeks("oyuncak-v2"), {}
artimli_indeksle(indeks, defter, kaynak)
eski_indeks, eski_defter = OyuncakIndeks("oyuncak-v1"), {}
artimli_indeksle(eski_indeks, eski_defter, kaynak)

gomme_onbellegi = {(indeks.model, ozet(k["metin"])): indeks.vektorler[kimlik]
                   for kimlik, k in indeks.kayitlar.items()}
masraf_kimligi = indeks.sozcuk_ara("yol masrafı", k=1)[0][1]
cevap_onbellegi = {"masraf nasıl ödenir": {"cevap": "Yol masrafı fişle ödenir.",
                                            "kaynaklar": [masraf_kimligi]}}


def kalinti_ara(belge, metinler):
    bulunan = []
    for ad, ind in [("indeks", indeks), ("eski indeks", eski_indeks)]:
        if any(k["belge"] == belge for k in ind.kayitlar.values()):
            bulunan.append(ad)
    if belge in defter:
        bulunan.append("kayıt defteri")
    if any((indeks.model, ozet(m)) in gomme_onbellegi for m in metinler):
        bulunan.append("gömme önbelleği")
    if any(m in c["cevap"] for c in cevap_onbellegi.values() for m in metinler):
        bulunan.append("cevap önbelleği")
    return bulunan


masraf_metinleri = parcala(kaynak["masraf.md"][0])
for kimlik in [k for k, kayit in indeks.kayitlar.items() if kayit["belge"] == "masraf.md"]:
    indeks.sil(kimlik)
print("yalnızca indeksten silindi:", kalinti_ara("masraf.md", masraf_metinleri))
```

```text
yalnızca indeksten silindi: ['eski indeks', 'kayıt defteri', 'gömme önbelleği', 'cevap önbelleği']
```

Üretim indeksi temiz, ama belge dört yerde daha duruyor:

- **Eski indeks** hala iki parçayı içeriyor. Bir sorun çıkıp takma ad geri çevrilirse belge aramaya geri döner.
- **Kayıt defteri** belgeyi hala tanıyor. Bir sonraki tam liste karşılaştırması onu "kaynaktan kalkmış" diye bulur ve parçalarını tekrar silmeye çalışır; daha kötüsü, defter başka bir amaçla okunuyorsa belge var sanılır.
- **Gömme önbelleği** parçaların vektörlerini tutuyor. Vektörler metin hakkında bilgi taşır (aşağıda KVKK bölümünde).
- **Cevap önbelleği**, silinen belgeden üretilmiş cevabı aynen saklıyor. "Masraf nasıl ödenir?" diye soran bir kullanıcı, belge silindiği halde bu cevabı alır.

`kalinti_ara` burada bir doğrulama aracı olarak kullanılıyor: silme işleminden sonra her depoya ayrı ayrı bakıp belgeden iz kalıp kalmadığını söylüyor.

## Bütün kopyalardan silmek

Aşağıdaki kod önceki kodun devamıdır. `belgeyi_sil`, belgeyi iki indeksten ve iki defterden siler, gömme önbelleğini temizler, kaynağında silinmiş bir parça olan cevapları atar ve bir mezar taşı bırakır. Kodun ikinci yarısı, mezar taşının ne işe yaradığını gösteriyor; onu sonraki bölümde inceleyeceğiz.

```python
mezar_taslari = {}


def belgeyi_sil(belge, silme_zamani):
    ozetler = defter.get(belge, {}).get("ozetler", set())
    for ind, dft in [(indeks, defter), (eski_indeks, eski_defter)]:
        for kimlik in [k for k, kayit in ind.kayitlar.items() if kayit["belge"] == belge]:
            ind.sil(kimlik)
        dft.pop(belge, None)
    for parca_ozeti in ozetler:
        gomme_onbellegi.pop((indeks.model, parca_ozeti), None)
    for soru in [s for s, c in cevap_onbellegi.items()
                 if any(k not in indeks.kayitlar for k in c["kaynaklar"])]:
        del cevap_onbellegi[soru]
    mezar_taslari[belge] = silme_zamani


def mezar_tasi_suzgeci(kaynak):
    return {belge: deger for belge, deger in kaynak.items()
            if deger[1] > mezar_taslari.get(belge, -1)}


belgeyi_sil("masraf.md", silme_zamani=300)
print("tam silme sonrası:", kalinti_ara("masraf.md", masraf_metinleri) or "kalıntı yok")

eski_goruntu = {"masraf.md": kaynak["masraf.md"]}
sonuc = artimli_indeksle(indeks, defter, mezar_tasi_suzgeci(eski_goruntu), tam_liste=False)
print("eski görüntüden geri dönüş:", sonuc)
yeniden = {"masraf.md": ("Masraflar artık uygulamadan girilir.", 400, erisim)}
sonuc = artimli_indeksle(indeks, defter, mezar_tasi_suzgeci(yeniden), tam_liste=False)
print("sonradan yeniden oluşturma:", sonuc)
```

```text
tam silme sonrası: kalıntı yok
eski görüntüden geri dönüş: {}
sonradan yeniden oluşturma: {'parça yazıldı': 1, 'yeni': 1}
```

Birkaç ayrıntı:

- **Parça özetleri defterden okunur.** Gömme önbelleğinin anahtarı parça metninin özetidir. Önceki örnekte olduğu gibi indeks önce silinirse metinler kaybolur ve hangi önbellek girdilerinin bu belgeye ait olduğu bilinemez. Bu yüzden [Artımlı indeksleme](./incremental-indexing) sayfasındaki defter, her belgenin parça özetlerini de (`ozetler`) saklıyordu. `belgeyi_sil` özetleri ilk satırda, hiçbir şeyi silmeden önce okur.
- **Önbellek girdisi paylaşılıyor olabilir.** Aynı cümle başka bir belgede de geçiyorsa (örneğin her politikanın sonundaki standart bir uyarı), gömme önbelleğindeki vektörü o belge de kullanır. Girdiyi silmek zararsızdır: öteki belge yeniden indekslenirken vektör tekrar hesaplanır.
- **Cevap önbelleği kaynak kimliğiyle temizlenir.** Her önbellekli cevap, dayandığı parça kimliklerini taşıyor. Kaynaklarından biri artık indekste olmayan cevap atılıyor. Bu, önbelleğe yazarken atıfları da saklamayı gerektirir ([Kaynak gösterme](./source-attribution)).

## Mezar taşının iki anlamı

"Mezar taşı" (**tombstone**) RAG sistemlerinde iki farklı şey için kullanılır ve ikisini karıştırmak tehlikelidir.

**İndeks yapısındaki mezar taşı.** Bölüm 16'da gördüğünüz gibi birçok vektör indeksi silmeyi bir işaretle yapar: kayıt yapıda kalır, "silindi" diye işaretlenir ve sonuçlardan atılır ([Vektör indeksleme](../16-embeddings-and-vector-databases/vector-indexing), [HNSW](../16-embeddings-and-vector-databases/hnsw)). Veri, sıkıştırma (**compaction**) ya da yeniden kurma çalışana kadar bellekte ve diskte durmaya devam eder. Arama açısından silinmiştir; depolama açısından silinmemiştir.

**Hattaki mezar taşı.** Bu sayfadaki `mezar_taslari` başka bir şeydir: indeksleme hattının "bu belge şu zamanda silindi" diye tuttuğu kayıttır. Amacı, silinen belgenin bir yerden geri gelmesini önlemektir. İçerik taşımaz; yalnızca belge kimliğini ve silme zamanını (ya da kaynaktaki son sürümü) tutar.

Birincisi silinen verinin fiziksel olarak hala durduğu anlamına gelir; ikincisi verinin geri gelmesini önleyen bir kayıttır. Bir silme talebini karşılarken ikisine de ihtiyacınız vardır: hattaki mezar taşı belgenin geri dönmesini önler, indeks yapısındaki mezar taşlarının sıkıştırmayla temizlenmesi ise verinin gerçekten diskten kalkmasını sağlar.

## Silinen belgenin geri dönmesini önlemek

Silinen bir belge birçok yoldan geri gelebilir:

- **Eski bir anlık görüntü:** Yeniden indekslemede doldurma, silmeden önce alınmış bir listeyle çalışıyor olabilir ([Yeniden indeksleme](./re-indexing)).
- **Gecikmiş bir olay:** Kuyrukta bekleyen eski bir "belge güncellendi" olayı, silmeden sonra işlenebilir ([Belge güncelleme](./document-updates)).
- **Geri yüklenen bir yedek:** İndeks ya da kaynak sistem bir yedekten geri yüklenirse, silmeden önceki hali geri gelir.
- **Başka bir kopya:** Aynı belge başka bir klasörde, bir e-posta ekinde ya da bir önbellekte durabilir ve yeniden taranabilir ([Belge tekilleştirme](./document-deduplication)).

Kodun ikinci yarısı ilk durumu deniyor. `eski_goruntu`, `masraf.md`'nin zaman 100'lü sürümünü içeren eski bir listedir. `mezar_tasi_suzgeci`, kaynaktan gelen her belgenin zamanını mezar taşındaki silme zamanıyla karşılaştırır ve yalnızca silmeden sonra oluşturulmuş sürümleri geçirir. 100, 300'den büyük olmadığı için belge süzüldü ve artımlı tur hiçbir şey yapmadı (`{}`). Zaman 400'de aynı adla oluşturulan yeni belge ise geçti ve yazıldı: mezar taşı bir adı sonsuza kadar yasaklamaz, yalnızca silinmiş sürümün geri gelmesini önler.

<RagDocumentDeletionTombstoneDiagram />

Hattaki mezar taşlarını, silinen belgenin herhangi bir eski kopyasının geri gelebileceği süre boyunca saklayın. Bu süre en az yedeklerinizin saklama süresi kadardır. Yedekten geri yükleme yaptığınızda, mezar taşı listesini geri yüklenen veriye yeniden uygulayın.

## Hazır sistemlerde filtreyle silme

Bir belgenin bütün parçalarını kimlikleri tek tek vermeden silmek için vektör veritabanları filtreyle silme sunar. Qdrant'ın belgelerine göre (Aralık 2026), silinecek noktalar kimlik listesi yerine bir filtreyle de belirtilebilir. Belgelerdeki Python örneği, yükünde `color` alanı `red` olan bütün noktaları siler:

```python
client.delete(
    collection_name="{collection_name}",
    points_selector=models.FilterSelector(
        filter=models.Filter(
            must=[
                models.FieldCondition(
                    key="color",
                    match=models.MatchValue(value="red"),
                ),
            ],
        )
    ),
)
```

Örnek belgelerden alındı ve bu sayfada çalıştırılmadı. Bir RAG indeksinde `key` belge kimliği alanınız (örneğin `belge`), `value` silinecek belgenin kimliği olur. Çok kiracılı bir sistemde filtreye kiracı koşulunu da ekleyin. Silmenin aramaya yansıdığından emin olmak için yazma sonucunu bekleyin; Qdrant'ta bu `wait=true` seçeneğidir ([Belge indeksleme](./document-indexing)).

Silinen bir kaydın diskten ve bellekten ne zaman fiziksel olarak kalktığı veritabanına ve ayarlarına bağlıdır. Kullandığınız sistemin belgelerinde silinen kayıtların ne zaman ve hangi işlemle temizlendiğini bulun ve silme talepleri için bu süreyi hesaba katın.

## Yumuşak silme ve kalıcı silme

İki tür silme vardır:

- **Yumuşak silme** (**soft delete**): Kayıt yerinde kalır, `silindi` alanı işaretlenir ve getirme bu alanla süzer. Geri almak kolaydır: yanlışlıkla silinen bir belge bir alanı değiştirerek geri gelir. Ama veri durmaya devam eder ve süzgeci unutan her sorgu yolu (bir yönetim ekranı, bir dışa aktarma, yeni yazılmış bir getirici) silinmiş içeriği gösterir.
- **Kalıcı silme** (**hard delete**): Kayıt indeksten, defterden ve önbelleklerden çıkarılır. Geri almak için belgeyi kaynaktan yeniden indekslemek gerekir.

Sıradan belgeler için kısa bir bekleme süresiyle yumuşak silme makul olabilir: belge önce gizlenir, örneğin yedi gün sonra kalıcı olarak silinir. Kişisel veri içeren bir belgenin silinmesi istendiğinde ise yumuşak silme yeterli değildir; kalıcı silme, sıkıştırma ve yukarıdaki tablodaki bütün kopyalar gerekir.

## Doğrulama ve denetim kaydı

Silmenin gerçekten yapıldığını doğrulayın. `kalinti_ara` gibi bir araç her depoya belge kimliğiyle bakar. Buna ek olarak belgeye özgü birkaç ifadeyle anahtar sözcük araması yapın: belge kimliği alanı eksik ya da yanlış yazılmış parçalar kimlikle bulunamaz ama metinle bulunur.

Her silme işlemini bir denetim kaydına (**audit log**) yazın: hangi belge, ne zaman, kimin isteğiyle, hangi depolardan silindi ve doğrulama sonucu ne oldu. Denetim kaydına silinen içeriği yazmayın; belge kimliği ve parça sayısı yeterlidir. İçeriği denetim kaydına yazmak, silinmesi gereken veriyi yeni bir yere kopyalamak demektir.

## Kişisel veri, KVKK ve GDPR

::: danger Silme talebi indeksten silmekle bitmez
Bir RAG sistemi kişisel veri içeren belgeleri indeksliyorsa, silme talepleri yasal bir yükümlülük olabilir. Aşağıdaki bilgiler hukuki tavsiye değildir; metinler Aralık 2026 itibarıyla okunan kaynaklardan alındı ve değişmiş olabilir. Kendi durumunuz için kurumunuzun hukuk birimine ve veri koruma sorumlusuna danışın.

- **GDPR (AB):** Madde 17, ilgili kişiye kişisel verilerinin gecikmeksizin (**without undue delay**) silinmesini isteme hakkı tanır. Madde 17(2)'ye göre veriyi kamuya açmış bir veri sorumlusu, mevcut teknolojiyi ve uygulama maliyetini dikkate alarak, veriyi işleyen diğer sorumluları bu verinin bağlantılarının, kopyalarının ve çoğaltmalarının silinmesinin istendiği konusunda bilgilendirmek için makul adımlar atar. Madde 17(3) ifade özgürlüğü, hukuki yükümlülük, halk sağlığı, arşiv ve araştırma ile hukuki taleplerle ilgili istisnalar sayar.
- **KVKK (Türkiye):** 28 Ekim 2017 tarihli ve 30224 sayılı Resmi Gazete'de yayımlanan "Kişisel Verilerin Silinmesi, Yok Edilmesi veya Anonim Hale Getirilmesi Hakkında Yönetmelik" (1 Ocak 2018'de yürürlüğe girdi), silmeyi kişisel verilerin "ilgili kullanıcılar için hiçbir şekilde erişilemez ve tekrar kullanılamaz hale getirilmesi" olarak tanımlar (Madde 8); yok etmeyi ise verinin "hiç kimse tarafından hiçbir şekilde erişilemez, geri getirilemez ve tekrar kullanılamaz hale getirilmesi" olarak (Madde 9). İşleme şartlarının tamamı ortadan kalkmışsa ilgili kişinin talebi en geç otuz gün içinde sonuçlandırılır; veri üçüncü kişilere aktarılmışsa veri sorumlusu bunu üçüncü kişiye bildirir (Madde 12). Silme, yok etme ve anonim hale getirmeyle ilgili bütün işlemler kayıt altına alınır ve bu kayıtlar en az üç yıl saklanır (Madde 7). Saklama ve imha politikası olan veri sorumluları için periyodik imha aralığı altı ayı geçemez (Madde 11).
- **Vektörler de kişisel veri taşıyabilir:** Gömme vektörlerinden özgün metnin önemli bir kısmı geri elde edilebilir; Morris ve arkadaşlarının 2023 çalışması, 32 token'lık metinlerin yüzde 92'sini yalnızca vektörlerinden birebir geri üretti. "Metni sildik, vektör kaldı" bir silme değildir.

Somut olarak:

1. Yukarıdaki kopya tablosunu kendi sisteminiz için doldurun ve bir silme talimatı (**runbook**) yazın: her depo için silme komutu, sorumlu kişi ve doğrulama adımı.
2. Kişisel veri içeren belgeler için kalıcı silme kullanın; yumuşak silmede veri, süzgeci unutan her yoldan erişilebilir kalır.
3. İndeks yapısındaki mezar taşlarının sıkıştırmayla ya da yeniden kurmayla fiziksel olarak temizlenmesini planlayın ve bu sürenin yasal süre içinde kaldığını doğrulayın.
4. Yedekler için bir saklama süresi belirleyin ve geri yüklemede mezar taşı listesini yeniden uygulayın.
5. Logları ve izleme kayıtlarını prompt ve parça içeriğiyle saklıyorsanız, onları da silme kapsamına alın ya da kişisel veriyi maskeleyin.
6. Her silmeyi içerik içermeyen bir denetim kaydına yazın ve doğrulama sonucunu ekleyin.
:::

## Tuzaklar ve güvenlik

::: warning Filtre hiçbir şeyi eşleştirmezse
Filtreyle silmede alan adı yanlış yazılmışsa (`belge` yerine `belge_kimligi`) ya da belge kimliğinin biçimi değişmişse, filtre hiçbir kaydı eşleştirmez ve silme "başarıyla" sıfır kayıt siler. Silmeden önce ve sonra o belgeye ait kayıt sayısını sayın; sonrasında sıfır değilse ya da öncesinde sıfırsa uyarı verin.
:::

::: warning Birden çok belgeden üretilmiş metinler
[RAPTOR](./raptor) gibi yapılarda bir üst düğüm birden çok belgenin parçalarını özetler. Bir belge silindiğinde onu içeren özetler silinen belgenin bilgisini taşımaya devam eder. Her özetin hangi belgelerden üretildiğini kaydedin ve silinen belgeyi içeren özetleri kalan belgelerle yeniden üretin.
:::

::: warning Tekilleştirilmiş parçalar
[Belge tekilleştirme](./document-deduplication) aynı metni tek kayıt olarak saklıyorsa, bir parça birden çok belgeye ait olabilir. Belge kimliğiyle silmek ya öteki belgenin ihtiyaç duyduğu parçayı siler ya da parça tek bir belge kimliği taşıyorsa öteki belgenin silinmesinde unutulur. Her parçanın ait olduğu belgelerin listesini tutun ve parçayı ancak liste boşalınca silin.
:::

::: danger Silme isteğini yetkilendirin
Silme uç noktası bir belge kimliği alıp o kimliğe ait bütün parçaları siliyorsa, kimliği gönderen kullanıcının o belgeyi silme yetkisi olduğunu denetleyin. Yoksa bir kullanıcı, başka bir kiracının belge kimliğini tahmin ederek onun belgelerini silebilir. Silme filtresine her zaman isteği yapan kullanıcının kiracı koşulunu ekleyin; kimliği istemciden gelen değere değil, sunucudaki yetki kaydına dayandırın ([Çok kiracılı RAG](./multi-tenant-rag)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Belge silme | Document deletion | Bir belgenin RAG sistemindeki bütün kopyalarını temizlemek. |
| Mezar taşı | Tombstone | İndekste silinmiş kaydı işaretleyen ya da hatta silinen belgeyi hatırlatan kayıt. |
| Sıkıştırma | Compaction | İşaretlenmiş kayıtları indeks yapısından fiziksel olarak temizleyen işlem. |
| Yumuşak silme | Soft delete | Kaydı yerinde bırakıp silindi diye işaretlemek. |
| Kalıcı silme | Hard delete | Kaydı depodan çıkarmak. |
| Silme hakkı | Right to erasure | İlgili kişinin kişisel verilerinin silinmesini isteme hakkı (GDPR Madde 17). |
| Yok etme | Destruction | KVKK yönetmeliğinde verinin hiç kimse için erişilemez ve geri getirilemez hale getirilmesi. |
| Denetim kaydı | Audit log | Hangi işlemin ne zaman ve kimin isteğiyle yapıldığını tutan kayıt. |
| Silme talimatı | Runbook | Bir işlemin adımlarını, sorumlularını ve doğrulamasını yazan belge. |
| Saklama süresi | Retention period | Bir verinin ya da yedeğin silinmeden önce tutulduğu süre. |

## Özet

::: tip Özet
- Bir belge indekslerde, eski indekslerde, kayıt defterinde, gömme ve cevap önbelleklerinde, türetilmiş metinlerde, loglarda, değerlendirme kümelerinde ve yedeklerde iz bırakır. Silme süreci bu kopyaların listesiyle başlar.
- Örnekte yalnızca üretim indeksinden silmek dört kalıntı bıraktı: eski indeks, kayıt defteri, gömme önbelleği ve cevap önbelleği.
- Gömme önbelleğini temizlemek için parça özetleri defterde saklanmalı ve silmeden önce okunmalıdır.
- Mezar taşının iki anlamı vardır: indeks yapısında silinen verinin fiziksel olarak durduğunu gösteren işaret, hatta ise silinen belgenin geri gelmesini önleyen kayıt.
- Hattaki mezar taşı eski anlık görüntüleri, gecikmiş olayları ve geri yüklenen yedekleri süzer; aynı adla sonradan oluşturulan yeni belgeyi engellemez.
- Qdrant (Aralık 2026) filtreyle silmeyi destekler; filtrenin gerçekten kayıt eşleştirdiğini sayarak doğrulayın.
- Kişisel veri için kalıcı silme, sıkıştırma, yedek politikası ve içerik taşımayan bir denetim kaydı gerekir; vektörler de metin kadar hassastır. KVKK yönetmeliği, işleme şartları ortadan kalkmışsa talebin en geç otuz günde sonuçlandırılmasını ve silme işlemlerinin kayıtlarının en az üç yıl saklanmasını ister.
:::

## Kaynaklar

- [Qdrant belgeleri: Points](https://qdrant.tech/documentation/manage-data/points/)
- [GDPR Madde 17: Right to erasure (gdpr-info.eu)](https://gdpr-info.eu/art-17-gdpr/)
- [Resmi Gazete, 28 Ekim 2017, Sayı 30224: Kişisel Verilerin Silinmesi, Yok Edilmesi veya Anonim Hale Getirilmesi Hakkında Yönetmelik](https://www.resmigazete.gov.tr/eskiler/2017/10/20171028-10.htm)
- [Morris ve arkadaşları (2023): Text Embeddings Reveal (Almost) As Much As Text (arXiv)](https://arxiv.org/abs/2310.06816)
