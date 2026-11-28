---
title: Yeniden indeksleme (Re-Indexing)
description: Gömme modeli, parçalama ya da bağlam prompt'u değiştiğinde bütün indeksi yeniden kurmak; hangi değişikliğin neyi gerektirdiği, iki modelin vektörlerinin neden karışamayacağı, mavi-yeşil kurulum, anlık görüntüden doldurma ve silmeleri de içeren yetişme turu, doğrulama ve takma adla atomik geçiş, Qdrant ve Elasticsearch'ten tarihli örnekler, önbellekler, değerlendirme etiketlerinin karakter aralığıyla saklanması, tuzaklar ve güvenlik.
---

# Yeniden indeksleme (Re-Indexing)

Artımlı indeksleme, belgeler değiştiğinde indeksi güncel tutar. Ama bazen değişen belgeler değil, hattın kendisidir: daha iyi bir gömme modeline geçersiniz, parça boyutunu değiştirirsiniz ya da bağlam önekini üreten prompt'u düzeltirsiniz. Yeniden indeksleme (**re-indexing**), bu durumda bütün belgeleri yeni hattan geçirip yeni bir indeks kurmak ve trafiği kesintisiz biçimde ona taşımaktır.

::: info Bu konuda
- Hangi değişiklik neyi gerektirir?
- İki modelin vektörleri neden karışmaz?
- Mavi-yeşil yeniden indeksleme: doldurma, yetişme, doğrulama, geçiş
- Kod: oyuncak indeksle bütün akış
- Hazır sistemlerde takma ad
- Önbellekler ve değerlendirme etiketleri
- Tuzaklar ve güvenlik
:::

## Hangi değişiklik neyi gerektirir?

Her hat değişikliği bütün indeksi yeniden kurmayı gerektirmez. Önce değişikliğin indeksin hangi kısmına dokunduğunu belirleyin:

| Değişiklik | Gömme | Gereken iş |
| --- | --- | --- |
| Gömme modeli, boyutu ya da sorgu ve belge önekleri | Hepsi | Yeni bir vektör indeksi; bütün parçalar yeniden gömülür |
| Parçalama ayarı (boyut, örtüşme, yöntem) | Değişen parçalar | Bütün belgeler yeniden parçalanır; aynı metne düşen parçalar kimliğini korur |
| Bağlamsal parçalamadaki prompt ya da LLM | Hepsi | Bütün bağlamlar yeniden üretilir, bütün parçalar yeniden gömülür |
| Anahtar sözcük indeksinin çözümleyicisi (dil, kök bulma, durak sözcükler) | Yok | Yalnızca anahtar sözcük indeksi yeniden kurulur |
| Vektör indeksi ayarları (HNSW parametreleri, nicemleme) | Yok | Vektörler aynı kalır, indeks yapısı yeniden kurulur |
| Yeni bir üst veri alanı | Yok | Yalnızca yükler güncellenir |
| Kimlik şeması (`AD_ALANI`, özet fonksiyonu) | Yok ya da hepsi | Bütün kimlikler değişir; pratikte yeni bir indeks |
| Cevap üreten LLM | Yok | İndekse dokunulmaz |

Parçalama değişikliği aynı modelle yapılıyorsa teoride artımlı bir turla da uygulanabilir: hat sürümünü artırırsınız, her belge yeniden parçalanır, aynı metne düşen parçalar kimliğini korur ([Artımlı indeksleme](./incremental-indexing)). Ama tur sürerken indeks iki parçalama düzeninin karışımıdır ve sonuç beğenilmezse geri dönmek zordur. Büyük değişikliklerde aşağıdaki mavi-yeşil kurulumu tercih edin.

Gömme modeli değişikliği ise her zaman tam bir yeniden indekslemedir. Bölüm 16'daki [Gömme kayması](../16-embeddings-and-vector-databases/embedding-drift) sayfası bunun nedenlerini ve genel yöntemini anlattı. Bu sayfa aynı yöntemi bir RAG indeksine, yani parçalara, kayıt defterine, silmelere ve değerlendirme etiketlerine uygular.

## İki modelin vektörleri neden karışmaz?

Her gömme modeli kendi koordinat sistemini öğrenir. İki modelin vektör boyutu aynı olsa bile, birinin 17. koordinatı ötekinin 17. koordinatıyla aynı şeyi ölçmez. Eski modelle gömülmüş bir sorguyu yeni modelle kurulmuş bir indekste aramak, bir şehrin haritasındaki koordinatları başka bir şehrin haritasında aramaya benzer.

En tehlikeli yanı sessiz olmasıdır. Boyutlar aynıysa veritabanı hata vermez, arama her zamanki gibi en yakın k sonucu döndürür; yalnızca sonuçlar anlamsızdır. Aşağıdaki kodda bunu sayılarla göreceksiniz.

## Mavi-yeşil yeniden indeksleme

Mavi-yeşil (**blue-green**) kurulumda trafiğe hizmet eden mevcut indeks (mavi) yerinde kalır, yeni indeks (yeşil) yanında kurulur. Uygulama indekse doğrudan adıyla değil, bir takma adla (**alias**) erişir. Adımlar şunlardır:

1. **Yeşili oluşturun.** Yeni model, yeni parçalama ve yeni ayarlarla boş bir indeks ve boş bir kayıt defteri.
2. **Anlık görüntüden doldurun.** Kaynağın o anki belge listesini bir anlık görüntü (**snapshot**) olarak alın ve bütün belgeleri yeşile yazın. Bu adıma doldurma (**backfill**) denir ve büyük bir bilgi tabanında saatler ya da günler sürebilir. Bu sırada mavi trafiğe hizmet etmeye ve artımlı turlarla güncellenmeye devam eder.
3. **Yetişin.** Doldurma sürerken kaynakta değişen, eklenen ve **silinen** belgeleri yeşile uygulayın. Bunun en kolay yolu, yeşilin kendi kayıt defteriyle bir artımlı tur çalıştırmaktır: defter anlık görüntüdeki zamanları ve parmak izlerini taşıdığı için tur yalnızca aradaki farkı işler.
4. **Doğrulayın.** İki indeksin belge kümeleri aynı mı? Parça sayıları beklenen aralıkta mı? Değerlendirme kümesinde yeşil en az mavi kadar iyi mi ([Getirme değerlendirmesi](./retrieval-evaluation))?
5. **Takma adı geçirin.** Takma adı tek bir atomik işlemle yeşile çevirin. Sorgu gömme modeli de aynı anda değişmelidir.
6. **Maviyi bir süre saklayın.** Bir sorun çıkarsa takma adı geri çevirmek, yeniden indekslemekten çok daha hızlıdır. Bu süre boyunca kaynaktaki silmeleri maviye de uygulayın ve süre dolunca maviyi silin.

<RagReIndexingBlueGreenDiagram />

Doldurma sırasında her değişikliği hem maviye hem yeşile yazmak (**dual-write**) da bir seçenektir; Bölüm 16'daki [Gömme kayması](../16-embeddings-and-vector-databases/embedding-drift) sayfası bu yolu anlatır. Yetişme turunun üstünlüğü, ek bir yazma yolu gerektirmemesi ve doldurma ne kadar sürerse sürsün aradaki farkı kayıt defterinden çıkarabilmesidir.

## Kod: oyuncak indeksle bütün akış

Aşağıdaki kod [Belge indeksleme](./document-indexing) sayfasındaki oyuncak indeksi ve [Artımlı indeksleme](./incremental-indexing) sayfasındaki `artimli_indeksle` fonksiyonunu kullanır; önce o iki koddaki tanımları aynı dosyaya koyun. Oyuncak indekste vektörler model adıyla özetlendiği için `oyuncak-v1` ve `oyuncak-v2` iki ayrı model gibi davranır: aynı sözcüğü farklı koordinatlara atarlar. `takma_ad` sözlüğü, uygulamanın kullandığı takma adı temsil eder.

```python
erisim = {"erisim": "tum-calisanlar"}
kaynak = {
    "izin.md": ("Yıllık izin 14 ile 26 gün arasındadır.\nİzin devredilebilir.", 100, erisim),
    "uzaktan.md": ("Haftada iki gün uzaktan çalışılabilir.\n"
                   "Günler yöneticiyle planlanır.", 100, erisim),
    "masraf.md": ("Yol masrafı fişle ödenir.\nForm ay sonunda teslim edilir.", 100, erisim),
}
mavi, mavi_defter = OyuncakIndeks("oyuncak-v1"), {}
artimli_indeksle(mavi, mavi_defter, kaynak)
takma_ad = {"uretim": mavi}

anlik_goruntu = dict(kaynak)
yesil, yesil_defter = OyuncakIndeks("oyuncak-v2"), {}
print("doldurma :", artimli_indeksle(yesil, yesil_defter, anlik_goruntu))

kaynak["uzaktan.md"] = ("Haftada üç gün uzaktan çalışılabilir.\n"
                        "Günler yöneticiyle planlanır.", 200, erisim)
kaynak["egitim.md"] = ("Yılda iki eğitim hakkı vardır.", 200, erisim)
del kaynak["masraf.md"]
artimli_indeksle(mavi, mavi_defter, kaynak)

print("yetişme  :", artimli_indeksle(yesil, yesil_defter, kaynak))
print("belgeler aynı mı:", set(mavi_defter) == set(yesil_defter),
      "| parça:", len(mavi.kayitlar), len(yesil.kayitlar))

testler = [("haftada kaç gün uzaktan çalışılır", "uzaktan.md"),
           ("yıllık eğitim hakkı", "egitim.md"),
           ("yıllık izin kaç gün", "izin.md")]


def isabet(indeks):
    return sum(indeks.kayitlar[indeks.vektor_ara(soru, k=1)[0][1]]["belge"] == beklenen
               for soru, beklenen in testler)


print("ilk 1 isabet: mavi", isabet(mavi), "/ yeşil", isabet(yesil), "/", len(testler))

takma_ad["uretim"] = yesil
print("takma ad:", takma_ad["uretim"].model)


def karisik_isabet(sorgu_modeli, indeks):
    dogru = 0
    for soru, beklenen in testler:
        q = oyuncak_gomme(soru, sorgu_modeli)
        _, kimlik = max((sum(a * b for a, b in zip(q, v)), k) for k, v in indeks.vektorler.items())
        dogru += indeks.kayitlar[kimlik]["belge"] == beklenen
    return dogru


print("v1 sorgu + v2 indeks:", karisik_isabet("oyuncak-v1", yesil), "/", len(testler))
print("v2 sorgu + v2 indeks:", karisik_isabet("oyuncak-v2", yesil), "/", len(testler))
```

```text
doldurma : {'parça yazıldı': 6, 'yeni': 3}
yetişme  : {'atlandı (zaman aynı)': 1, 'parça yazıldı': 2, 'parça silindi': 3, 'güncellendi': 1, 'yeni': 1, 'kaynaktan kalkmış': 1}
belgeler aynı mı: True | parça: 5 5
ilk 1 isabet: mavi 3 / yeşil 3 / 3
takma ad: oyuncak-v2
v1 sorgu + v2 indeks: 0 / 3
v2 sorgu + v2 indeks: 3 / 3
```

Çıktıyı adım adım okuyalım:

- **Doldurma:** Yeşil, anlık görüntüdeki üç belgeyle dolduruldu: 6 parça. Bu sırada kaynakta üç şey oldu: `uzaktan.md` değişti, `egitim.md` eklendi, `masraf.md` silindi. Mavi bunları kendi artımlı turuyla aldı.
- **Yetişme:** Yeşilin kendi defteriyle çalışan artımlı tur yalnızca farkı işledi: `izin.md`'yi atladı, `uzaktan.md`'nin değişen parçasını yazdı, `egitim.md`'yi ekledi ve `masraf.md`'nin iki parçasını sildi (toplam 3 silinen parça: biri `uzaktan.md`'nin eski cümlesi, ikisi `masraf.md`).
- **Doğrulama:** İki defterin belge kümeleri aynı, iki indekste de 5 parça var. Üç soruluk küçük bir değerlendirme kümesinde iki indeks de 3/3 isabet aldı. Gerçek bir geçişte bu küme yüzlerce soru içerir ve yeşilin maviden kötü olmadığını gösterir.
- **Geçiş:** Takma ad yeşile çevrildi.
- **Karışık sorgu:** Son iki satır, sorgu modelini değiştirmeyi unutmanın sonucudur. `oyuncak-v1` ile gömülen sorgular `oyuncak-v2` indeksinde 3 sorunun hiçbirinde doğru belgeyi bulamadı. Boyutlar aynı (64) olduğu için hiçbir hata oluşmadı. Sorgu doğru modelle gömülünce isabet 3/3'e döndü.

Oyuncak indekste her indeks kendi modelini taşır ve `vektor_ara` sorguyu o modelle gömer; takma adı değiştirmek sorgu modelini de değiştirir. Gerçek sistemlerde de model adını koleksiyonun yanında saklayın ve sorgu servisinin modeli takma adın gösterdiği koleksiyondan okumasını sağlayın. Böylece takma ad ile sorgu modeli ayrı ayrı yapılandırılıp birbirinden kopamaz.

## Hazır sistemlerde takma ad

Qdrant'ın belgelerine göre (Aralık 2026) takma adlar, var olan koleksiyonlar için ek adlardır ve vektörlerin farklı sürümleri arasında kesintisiz geçiş için önerilir. Koleksiyona yapılan bütün sorgular takma adla da yapılabilir. Belgeler, takma ad değişikliklerinin hepsinin atomik olduğunu, bu yüzden geçiş sırasında eşzamanlı isteklerin etkilenmediğini söyler. Python istemcisinde geçiş, belgelerdeki örnekte şöyledir:

```python
client.update_collection_aliases(
    change_aliases_operations=[
        models.DeleteAliasOperation(
            delete_alias=models.DeleteAlias(alias_name="production_collection")
        ),
        models.CreateAliasOperation(
            create_alias=models.CreateAlias(
                collection_name="example_collection", alias_name="production_collection"
            )
        ),
    ]
)
```

Burada `client` bir `QdrantClient` nesnesi, `models` ise istemcinin model modülüdür; örneği bu sayfada çalıştırmadık. Eski takma adı silme ve yeni koleksiyona bağlama tek bir çağrıda gönderilir. İki ayrı çağrı yapsaydınız, aradaki anda `production_collection` adı hiçbir koleksiyonu göstermezdi ve gelen sorgular hata alırdı.

Elasticsearch'te de aynı fikir vardır. Belgelerine göre (Aralık 2026) bir takma ad bir ya da daha çok indeksi gösterir ve `_aliases` API'siyle birden çok işlem tek bir atomik işlem olarak yapılabilir. Bir takma adı bir indeksten kaldırıp başka bir indekse ekleyen istek, belgelerdeki örneğin yapısıyla şöyledir (indeks adları bu sayfa için seçildi):

```json
{
  "actions": [
    { "remove": { "index": "rag-v1", "alias": "rag-uretim" } },
    { "add": { "index": "rag-v2", "alias": "rag-uretim" } }
  ]
}
```

Bu gövde `POST _aliases` isteğiyle gönderilir. Bir vektör veritabanı ile ayrı bir arama motoru kullanıyorsanız, iki takma adı aynı anda çeviremezsiniz. Bu durumda geçişi uygulamanın yapılandırmasında yapın: sorgu servisi tek bir "indeks sürümü" ayarını okur ve iki sistemdeki koleksiyon adlarını bu ayardan türetir.

## Önbellekler ve değerlendirme etiketleri

İndeksin yanında, indeksin eski haline bağlı başka yapılar da vardır. Yeniden indekslemede bunları da ele alın:

- **Gömme önbelleği:** Aynı metni tekrar gömmemek için tutulan önbellek, anahtarında model adını taşımalıdır: `(model, metin özeti)`. Anahtar yalnızca metin özetiyse yeni hat eski modelin vektörlerini önbellekten okur ve sonuç yukarıdaki karışık sorgu durumudur.
- **Anlamsal önbellek:** Sorgu vektörüne göre benzer soruları eşleştiren bir önbellek, eski modelin sorgu vektörlerini saklar. Yeni modelin vektörleriyle karşılaştırılamaz; geçişte boşaltılmalı ya da yeni modelle yeniden kurulmalıdır.
- **Cevap önbelleği:** Önceki indeksle üretilmiş cevaplar ve atıfları, yeni indeksteki parça kimliklerini göstermeyebilir. Geçişte geçersiz kılın ([RAG'de önbellekleme](./rag-caching)).
- **Değerlendirme etiketleri:** "Bu sorunun doğru cevabı şu parçada" diye tutulan etiketler, parçalama değiştiğinde anlamını yitirir.

Son madde en çok gözden kaçan maddedir. Etiketi parça kimliğiyle ya da parça numarasıyla değil, belgedeki karakter aralığıyla saklarsanız her yeni parçalamada yeniden eşleyebilirsiniz: o aralıkla örtüşen bütün parçalar doğru parçalardır. Aşağıdaki kod bağımsız çalışır.

```python
import re

metin = ("Yıllık izin 14 ile 26 gün arasındadır. Kullanılmayan izin devredilebilir. "
         "Hastalık izninde rapor zorunludur.")


def cumle_araliklari(metin):
    return [(m.start(), m.end()) for m in re.finditer(r"[^.]+\.", metin)]


def sabit_araliklar(metin, boy):
    return [(bas, min(bas + boy, len(metin))) for bas in range(0, len(metin), boy)]


def etiketi_esle(etiket, araliklar):
    bas, son = etiket
    return [i for i, (p_bas, p_son) in enumerate(araliklar) if p_bas < son and bas < p_son]


cevap = "Hastalık izninde rapor zorunludur"
etiket = (metin.index(cevap), metin.index(cevap) + len(cevap))
print("etiket (karakter):", etiket)
print("eski parçalama (cümle) :", etiketi_esle(etiket, cumle_araliklari(metin)))
print("yeni parçalama (40 kar.):", etiketi_esle(etiket, sabit_araliklar(metin, 40)))
```

```text
etiket (karakter): (74, 107)
eski parçalama (cümle) : [2]
yeni parçalama (40 kar.): [1, 2]
```

Cümle parçalamasında cevap tek bir parçadaydı. 40 karakterlik yeni parçalamada cevap iki parçaya bölündü. Etiket "parça 2" olarak saklansaydı, yeni parçalamada parça 2 artık cevabın yalnızca son kısmını içerir ve parça 1 hiç sayılmazdı; iki parçalamanın değerlendirme sonuçları karşılaştırılamazdı.

<RagReIndexingLabelRemapDiagram />

## Tuzaklar ve güvenlik

::: warning Aynı anda iki şeyi değiştirmek
Gömme modelini ve parçalamayı aynı yeniden indekslemede değiştirirseniz, değerlendirme sonucu iyileştiğinde ya da kötüleştiğinde hangisinin etkisi olduğunu bilemezsiniz. Mümkünse değişiklikleri ayrı ayrı deneyin; değerlendirme kümesinde ikisini ayrı ayrı ölçün.
:::

::: warning Eşik değerlerini taşımak
Getirmede bir benzerlik eşiği kullanıyorsanız ("puanı 0,75'in altındaki parçaları at"), bu eşik eski modelin puan dağılımına göre seçilmiştir. Yeni modelin puanları başka bir aralıkta toplanabilir. Eşiği, yeniden sıralayıcı eşiklerini ve hibrit birleştirmedeki ağırlıkları yeni indeksle yeniden ayarlayın ([Hibrit getirme](./hybrid-retrieval)).
:::

::: warning Doldurmanın maliyetini ve hızını hesaplamamak
Doldurma, bütün parçaları yeniden gömer; bağlamsal parçalama kullanıyorsanız her parça için bir de LLM çağrısı yapar. Başlamadan önce parça sayısını, sağlayıcının hız sınırlarını ve tahmini maliyeti hesaplayın. Doldurmayı yarıda kalırsa kaldığı yerden devam edebilecek biçimde kurun: kararlı kimlikler ve yeşilin kendi kayıt defteri bunu sağlar ([Belge indeksleme](./document-indexing)).
:::

::: warning Model bilgisini kaydetmemek
Her koleksiyonun hangi modelle, hangi parçalamayla ve hangi bağlam prompt'uyla kurulduğunu koleksiyonun yanında saklayın. Sorgu servisi bu bilgiyi okuyup kendi modeliyle karşılaştırmalı ve uyuşmazlıkta sorgu yapmak yerine hata vermelidir. Yukarıdaki karışık sorgu deneyi, bu denetim olmadan hatanın hiç görünmediğini gösteriyor.
:::

::: danger Anlık görüntüden doldurmak silinen belgeleri geri getirir
Anlık görüntü, doldurma başladığı andaki belge listesidir. Doldurma sürerken kaynaktan silinen bir belge yeşile yine de yazılır. Yetişme turu silmeleri uygulamazsa, takma ad geçtiği anda bu belge aramada yeniden görünür. Silinen belge geri çekilmiş bir politika, yanlışlıkla paylaşılmış gizli bir dosya ya da silinmesi istenmiş kişisel veri olabilir; silme talebi yerine getirilmiş gibi görünürken veri geri dönmüş olur.

Düzeltme: Yetişme turunu kaynağın tam listesiyle ve silmeleri de içerecek biçimde çalıştırın (örnekte `masraf.md` bu sayede yeşilden silindi). Geçişten önce yeşilin belge kümesini mavininkiyle ve kaynağın o anki listesiyle karşılaştırın; fazladan belge varsa geçişi durdurun. Doldurma sırasında gelen silme taleplerini ayrıca kaydedin ve geçişten sonra yeşilde olmadıklarını doğrulayın. Geri dönüş için saklanan maviye de bütün silmeleri uygulayın ([Belge silme](./document-deletion)).
:::

::: danger Yeni indeks eski yetkileri taşımayabilir
Yeşil, kaynaktan yeniden okunarak kurulur. Erişim alanlarını kaynaktan okuyan kod yeni hatta değiştirildiyse ya da yeni bir alan adı kullanıyorsa, yeşildeki parçalar eksik ya da yanlış erişim bilgisiyle yazılabilir. Doğrulama adımına yetki testleri ekleyin: farklı rollerden kullanıcılar adına aynı soruları sorun ve her rolün yalnızca görmesi gereken belgeleri aldığını denetleyin ([Çok kiracılı RAG](./multi-tenant-rag)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yeniden indeksleme | Re-indexing | Bütün belgeleri yeni hattan geçirip yeni bir indeks kurmak. |
| Mavi-yeşil kurulum | Blue-green deployment | Mevcut indeks çalışırken yenisini yanında kurup trafiği bir anda taşımak. |
| Takma ad | Alias | Bir ya da daha çok indeksi ya da koleksiyonu gösteren, değiştirilebilir ek ad. |
| Anlık görüntü | Snapshot | Kaynağın belirli bir andaki belge listesi. |
| Doldurma | Backfill | Yeni indeksi bütün belgelerle ilk kez doldurmak. |
| Yetişme turu | Catch-up pass | Doldurma sırasında kaynakta olan değişiklikleri ve silmeleri yeni indekse uygulamak. |
| Çift yazma | Dual-write | Geçiş süresince her değişikliği iki indekse birden yazmak. |
| Çözümleyici | Analyzer | Anahtar sözcük indeksinde metni sözcüklere ayıran ve normalleştiren bileşen. |
| Anlamsal önbellek | Semantic cache | Benzer sorguları sorgu vektörüne göre eşleştiren önbellek. |
| Geri dönüş | Rollback | Sorun çıkınca eski sürüme dönmek. |

## Özet

::: tip Özet
- Gömme modeli, sorgu ve belge önekleri ya da bağlam prompt'u değiştiğinde bütün parçalar yeniden gömülür; çözümleyici, indeks ayarı ya da yeni bir üst veri alanı daha küçük işler gerektirir; cevap üreten LLM indekse dokunmaz.
- İki modelin vektörleri aynı indekste karışamaz. Boyutlar aynıysa hata oluşmaz; örnekte eski modelle gömülen sorgular yeni indekste 0/3 isabet aldı.
- Mavi-yeşil kurulum: yeşili oluştur, anlık görüntüden doldur, silmeler dahil yetiş, doğrula, takma adı atomik olarak geçir, maviyi bir süre sakla.
- Qdrant ve Elasticsearch (Aralık 2026) takma ad değişikliklerini atomik yapar; silme ve ekleme tek bir istekte gönderilmelidir.
- Sorgu modeli takma adla birlikte değişmeli; model bilgisini koleksiyonun yanında saklayın.
- Gömme önbelleğinin anahtarında model olmalı; anlamsal önbellek ve cevap önbelleği geçişte temizlenmeli.
- Değerlendirme etiketlerini karakter aralığıyla saklayın; örnekte aynı cevap eski parçalamada [2], yeni parçalamada [1, 2] parçalarına düştü.
- Yetişme turu silmeleri uygulamazsa silinen belgeler yeni indekste geri gelir.
:::

## Kaynaklar

- [Qdrant belgeleri: Collections (Collection aliases)](https://qdrant.tech/documentation/manage-data/collections/)
- [Elasticsearch belgeleri: Aliases](https://www.elastic.co/docs/manage-data/data-store/aliases)
