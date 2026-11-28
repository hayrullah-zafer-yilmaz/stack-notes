---
title: Belge üst verisi (Document Metadata)
description: RAG'de her parçayla birlikte saklanacak üst veri; kimlik, kaynak, bölüm yolu, sayfa, tarihler, dil, tür, yetki listesi, sürüm ve hat bilgisi; alanların atıf, filtre, bağlam birleştirme, güncelleme ve hata ayıklamadaki kullanımı; parça kaydını Python ile kurmak, gömülecek metinle saklanan alan farkı, şema ve tür kuralları, yetki üst verisinin yolu ve türetilmiş içerikte yetki sızıntısı.
---

# Belge üst verisi (Document Metadata)

Bir RAG sistemi soruya cevap verirken elinde belgelerin kendisi değil, indeksten gelen parçalar vardır. Parçanın hangi belgeden, hangi sayfadan, hangi tarihte geçerli olan hangi sürümden geldiğini ve kimin görmeye yetkili olduğunu ancak parçayla birlikte bunları da sakladıysanız bilebilirsiniz. Bu sayfada her parçaya hangi üst veriyi yazmanız gerektiğini, her alanın hattın neresinde işe yaradığını ve yetki üst verisinin neden ayrı bir özen istediğini göreceksiniz.

::: info Bu konuda
- Üst veri neden parçayla birlikte saklanır?
- Hangi alanlar?
- Alanlar nerede kullanılır?
- Parça kaydını kurmak
- Gömülecek metin ile saklanan alan
- Şema: adlar, türler ve tarihler
- Yetki üst verisi
- Tuzaklar
:::

## Üst veri neden parçayla birlikte saklanır?

Üst veri (**metadata**), bir kaydın içeriği dışındaki bilgileridir: belgenin başlığı, kaynağı, tarihi, dili, kimlerin görebileceği. Vektör veritabanlarında bu alanların vektörün yanında nasıl tutulduğunu ve aramayı nasıl daralttığını [Üst veri filtreleme](../16-embeddings-and-vector-databases/metadata-filtering) konusunda gördünüz. Bu sayfa aynı kavrama RAG hattının gözünden bakıyor: hangi alanları, neden ve nasıl yazmalısınız?

RAG'de getirmenin birimi parçadır. Getirici bir soru için on parça döndürdüğünde, sonraki her adım (bağlamı kurmak, cevabı üretmek, atıf göstermek) yalnızca bu on kayıtla çalışır. Belgenin bir özelliği parça kaydında yoksa o anda kullanılamaz: parçanın hangi sayfadan geldiğini yazmadıysanız atıfta sayfa gösteremezsiniz; yetki listesini yazmadıysanız kullanıcının bu parçayı görmeye yetkili olup olmadığını getirme sırasında denetleyemezsiniz.

Bu yüzden belge düzeyindeki bilgiler (başlık, kaynak, tarih, yetki) belgenin **her parçasına kopyalanır**. Veritabanı dilinde buna normalleştirmeyi bozmak (**denormalization**) denir: aynı bilgi birçok kayıtta tekrar eder. Bunun bir bedeli vardır; belgenin başlığı değişince bütün parçaları güncellemeniz gerekir. Ama vektör veritabanları filtreyi kayıt düzeyinde uygular ve arama sırasında başka bir tabloyla birleştirme yapmaz. Tekrar, filtrenin ve atfın tek bir kayda bakarak çalışabilmesinin bedelidir.

::: tip Akılda tutun
Getirme anında elinizde yalnızca parça kaydı vardır. Cevapta, filtrede ya da atıfta kullanacağınız her bilgiyi parçanın kendisine yazın.
:::

## Hangi alanlar?

Alanlar, cevapladıkları soruya göre gruplanabilir. Aşağıdaki tablo tipik bir parça kaydının alanlarını gösteriyor. Adlar bu sayfanın örneklerinde kullanılanlardır; kendi sisteminizde farklı adlar seçebilirsiniz, önemli olan her grubun karşılığının olmasıdır.

| Grup | Alanlar | Örnek değer | Ne için? |
| --- | --- | --- | --- |
| Kimlik ve sıra | `parca_kimligi`, `belge_kimligi`, `sira` | `ik-izin-yonetmeligi:v3:0` | Parçayı tekil tanımak, belgenin bütün parçalarını bulmak, komşu parçayı getirmek |
| Kaynak ve başlık | `baslik`, `kaynak`, `kaynak_sistem` | `İzin Yönetmeliği`, belge adresi | Atıf, kaynağa göre filtre, kullanıcıya bağlantı |
| Yapı | `bolum_yolu`, `sayfa` | `["İzin Yönetmeliği", "2. Yıllık izin"]`, `2` | Atıfta bölüm ve sayfa, bağlamda başlık |
| Zaman | `olusturulma`, `guncellenme`, `yururluk_baslangic`, `yururluk_bitis` | `2026-01-01` | Güncellik filtresi, doğru sürümü seçmek |
| Kişi | `yazar`, `sahip` | `İK Direktörlüğü` | Atıf, sorumluya ulaşmak |
| Dil ve tür | `dil`, `tur`, `gizlilik_duzeyi` | `tr`, `yonetmelik`, `ic` | Filtre, yönlendirme ([Belge sınıflandırma](./document-classification)) |
| Yetki | `izinli_gruplar`, `kiraci` | `["tum-calisanlar"]` | Kullanıcının görebileceği parçaları ayırmak |
| Sürüm ve hat | `surum`, `icerik_ozeti`, `hat_surumu`, `gomme_modeli` | `3`, `4be1b5ca...` | Değişikliği fark etmek, yeniden işlenecekleri bulmak |

Ayrıştırma kütüphaneleri bu alanların bir kısmını kendiliğinden üretir. Örneğin Unstructured belgeleri (Aralık 2026) her öğe için `filename`, `last_modified`, `page_number`, `languages` ve öğenin belge hiyerarşisindeki yerini gösteren `parent_id` gibi alanlar listeler. Bu alanlar iyi bir başlangıçtır ama yetki, sürüm ve yürürlük tarihi gibi alanları ayrıştırıcı bilemez.

Bu alanların nereden geldiği ayrı bir konudur: bir kısmını kaynak sistem verir, bir kısmı dosyanın özelliklerinden okunur, bir kısmı metinden kurallarla ya da bir LLM ile çıkarılır. Bunlar [Üst veri çıkarma](./metadata-extraction) konusunda anlatılıyor. Burada konu, ne saklanacağı ve neden.

## Alanlar nerede kullanılır?

<RagDocumentMetadataUsesDiagram />

**Atıf.** Kullanıcıya cevabın kaynağını göstermek, en az belgenin başlığını ve adresini ister. İyi bir atıf daha fazlasını gösterir: bölüm, sayfa, sürüm ve tarih. "İzin Yönetmeliği, sürüm 3 (yürürlük 2026-01-01), 2. Yıllık izin, s. 2" diye bir atıf, kullanıcının bilgiyi doğrulamasını kolaylaştırır. Ayrıntılar [Kaynak gösterme](./source-attribution) ve [Atıf üretme](./citation-generation) konularında.

**Filtre.** Tarih, dil, tür, kaynak ve yetki alanları aramayı daraltır: "yalnızca yürürlükteki yönetmelikler", "yalnızca bu kullanıcının görebildiği belgeler". RAG'de filtrenin cevap kalitesine etkisi [RAG'de üst veri filtreleme](./metadata-filtering) konusunda.

**Bağlam birleştirme.** Aynı belgeden gelen parçaları `belge_kimligi` ile gruplayıp `sira` ile doğru sıraya dizmek, birbirinden kopuk parçalar yerine okunabilir bir bağlam kurar. `sira` ayrıca bulunan parçanın bir önceki ve bir sonraki parçasını getirmeyi sağlar. Başlık ve bölüm yolu, parçayı modele verirken başına eklenebilir ([Bağlamı birleştirme](./context-assembly), [Ebeveyn-çocuk parçalama](./parent-child-chunking)).

**Güncelleme ve silme.** Bir belge değişince ya da silinince, onun bütün parçalarını `belge_kimligi` ile bulursunuz. `icerik_ozeti` bir parçanın gerçekten değişip değişmediğini söyler; değişmeyen parçanın vektörünü yeniden hesaplamazsınız ([Belge güncelleme](./document-updates), [Belge silme](./document-deletion)).

**Hata ayıklama ve ölçüm.** Kötü bir cevabı incelerken "bu parça hangi ayrıştırıcıyla, hangi temizlik kuralıyla, hangi gömme modeliyle üretildi?" sorusunun cevabı `hat_surumu` ve `gomme_modeli` alanlarındadır. Değerlendirme sonuçlarını kaynak sisteme ya da belge türüne göre kırarak hangi kaynağın kötü çalıştığını bulursunuz ([RAG değerlendirmesi](./rag-evaluation)).

## Parça kaydını kurmak

Aşağıdaki kod, iki bölümlü bir belgeden iki parça kaydı üretiyor. Belgenin ortak alanları her parçaya kopyalanıyor; her parçaya kendi bölüm yolu, sayfası, sırası ve içerik özeti ekleniyor. Sonra kayıttan bir atıf metni kuruluyor.

```python
import hashlib
import json

belge = {
    "belge_kimligi": "ik-izin-yonetmeligi",
    "baslik": "İzin Yönetmeliği",
    "kaynak": "https://intranet.ornek.com/ik/izin-yonetmeligi.pdf",
    "dil": "tr",
    "surum": 3,
    "yururluk_baslangic": "2026-01-01",
    "guncellenme": "2025-12-15T09:30:00+03:00",
    "izinli_gruplar": ["tum-calisanlar"],
    "bolumler": [
        (["İzin Yönetmeliği", "2. Yıllık izin"], 2, "Yıllık izin hakkı kıdeme göre 14 ile 26 iş günü arasındadır."),
        (["İzin Yönetmeliği", "3. Hastalık izni"], 3, "Hastalık izni için rapor ilk iş günü içinde iletilir."),
    ],
}


def parcalara_ayir(belge, hat_surumu="2026-12-04.1"):
    ortak = {k: v for k, v in belge.items() if k != "bolumler"}
    kayitlar = []
    for sira, (yol, sayfa, metin) in enumerate(belge["bolumler"]):
        kayitlar.append({
            "parca_kimligi": f"{belge['belge_kimligi']}:v{belge['surum']}:{sira}",
            "metin": metin,
            "gomulecek_metin": " > ".join(yol) + "\n" + metin,
            "bolum_yolu": yol,
            "sayfa": sayfa,
            "sira": sira,
            "icerik_ozeti": hashlib.sha256(metin.encode("utf-8")).hexdigest()[:16],
            "hat_surumu": hat_surumu,
            **ortak,
        })
    return kayitlar


def atif(kayit):
    return (f"{kayit['baslik']}, sürüm {kayit['surum']} "
            f"(yürürlük {kayit['yururluk_baslangic']}), {kayit['bolum_yolu'][-1]}, s. {kayit['sayfa']}")


kayitlar = parcalara_ayir(belge)
print(json.dumps(kayitlar[0], ensure_ascii=False, indent=1))
print(atif(kayitlar[0]))
ust_veri = {k: v for k, v in kayitlar[0].items() if k not in ("metin", "gomulecek_metin")}
print(len(json.dumps(ust_veri, ensure_ascii=False).encode("utf-8")), "bayt üst veri,",
      len(kayitlar[0]["metin"].encode("utf-8")), "bayt metin")
```

```text
{
 "parca_kimligi": "ik-izin-yonetmeligi:v3:0",
 "metin": "Yıllık izin hakkı kıdeme göre 14 ile 26 iş günü arasındadır.",
 "gomulecek_metin": "İzin Yönetmeliği > 2. Yıllık izin\nYıllık izin hakkı kıdeme göre 14 ile 26 iş günü arasındadır.",
 "bolum_yolu": [
  "İzin Yönetmeliği",
  "2. Yıllık izin"
 ],
 "sayfa": 2,
 "sira": 0,
 "icerik_ozeti": "4be1b5ca692f4099",
 "hat_surumu": "2026-12-04.1",
 "belge_kimligi": "ik-izin-yonetmeligi",
 "baslik": "İzin Yönetmeliği",
 "kaynak": "https://intranet.ornek.com/ik/izin-yonetmeligi.pdf",
 "dil": "tr",
 "surum": 3,
 "yururluk_baslangic": "2026-01-01",
 "guncellenme": "2025-12-15T09:30:00+03:00",
 "izinli_gruplar": [
  "tum-calisanlar"
 ]
}
İzin Yönetmeliği, sürüm 3 (yürürlük 2026-01-01), 2. Yıllık izin, s. 2
473 bayt üst veri, 70 bayt metin
```

`parcalara_ayir`, önce belgenin `bolumler` dışındaki bütün alanlarını `ortak` sözlüğüne alıyor. Her bölüm için bir kayıt kurup sonuna `**ortak` ekliyor; bu sözdizimi bir sözlüğün bütün anahtarlarını başka bir sözlüğün içine açar. `parca_kimligi` belge kimliğini, sürümü ve sırayı birleştiriyor: aynı belgenin 4. sürümü geldiğinde parça kimlikleri çakışmaz. `icerik_ozeti`, parça metninin SHA-256 özetinin ilk 16 karakteri; metin değişmedikçe aynı kalır.

Son satır şaşırtıcı olabilir: üst veri 473 bayt, parçanın metni 70 bayt. Kısa parçalarda üst veri metinden büyük olabilir. Bu bir sorun değildir ama bir sınırı vardır. Örneğin Pinecone belgeleri (Aralık 2026) kayıt başına 40 KB üst veri desteklediğini yazar. Parçanın tam metnini, uzun bir özeti ya da yüzlerce kişilik bir yetki listesini üst veriye koyarsanız bu tür sınırlara ve depolama maliyetine çabuk ulaşırsınız.

::: tip Akılda tutun
Parça kimliğini belge kimliği, sürüm ve sıradan kurun; belge düzeyindeki alanları her parçaya kopyalayın; her parçaya kendi bölüm yolunu, sayfasını ve içerik özetini ekleyin.
:::

## Gömülecek metin ile saklanan alan

Yukarıdaki kayıtta iki metin alanı var. `metin`, parçanın kendisidir ve modele bağlam olarak verilir. `gomulecek_metin` ise gömme modeline verilecek metindir: parçanın başına bölüm yolu eklenmiştir. "Yıllık izin hakkı kıdeme göre..." cümlesi tek başına hangi belgeden geldiğini söylemez; başına "İzin Yönetmeliği > 2. Yıllık izin" eklenince hem vektörü hem anahtar sözcük araması bu bağlamı görür. Bu fikrin bir LLM ile yapılan güçlü hali [Bağlamsal parçalama](./contextual-chunking) konusunda, gömme tarafı [Belge gömme](./document-embedding) konusunda anlatılıyor.

Her üst veri alanı gömülecek metne girmemelidir. Başlık, bölüm yolu ve belge türü aramaya yardım eder. Kimlikler, özetler, hat sürümü ve tarih damgaları ise anlam taşımaz; vektöre gürültü ekler. Yetki alanları ise hiçbir zaman ne gömülecek metne ne de modele verilen bağlama girmelidir: "izinli_gruplar: yonetim-kurulu" metni bir prompt'ta görünürse, hangi grupların var olduğu ve hangi belgenin kime açık olduğu modele ve cevaba sızar.

| Alan | Gömülecek metne | Modelin bağlamına | Yalnız alan olarak |
| --- | --- | --- | --- |
| Başlık, bölüm yolu | Evet | Evet | |
| Tarih, sürüm | Gerekirse | Evet (atıf ve güncellik için) | |
| Kimlik, içerik özeti, hat sürümü | Hayır | Hayır (atıf için kısa bir kimlik olabilir) | Evet |
| Yetki listesi, kiracı | Hayır | Hayır | Evet |

## Şema: adlar, türler ve tarihler

Üst veri, kayıttan kayda tutarlı olmazsa sessizce bozulur. Bir kayıtta `surum` sayı, ötekinde metin olarak saklanırsa `surum == 3` filtresi ikinci kaydı bulmaz ve hiçbir hata vermez ([Üst veri filtreleme](../16-embeddings-and-vector-databases/metadata-filtering) konusundaki tür uyuşmazlığı uyarısı). Üç kural bu hataların çoğunu önler.

**Alanları düz ve tek türlü tutun.** Birçok vektör veritabanı iç içe nesneleri ya da karışık türleri desteklemez. Pinecone belgeleri (Aralık 2026) üst verinin düz bir JSON nesnesi olması gerektiğini, desteklenen türlerin metin, sayı, mantıksal değer ve metin listesi olduğunu, `null` değerlerin desteklenmediğini ve bir anahtarı `null` yapmak yerine kayıttan çıkarmanız gerektiğini yazar. Kendi şemanızı bu en dar ortak paydaya göre kurarsanız veritabanı değiştirdiğinizde şemayı değiştirmeniz gerekmez.

**Tarihin anlamını adına yazın.** "Tarih" adlı bir alan, belgenin oluşturulduğu, son değiştirildiği, yürürlüğe girdiği ya da indekse alındığı anı gösterebilir ve bunlar çok farklı sorulara cevap verir. `olusturulma`, `guncellenme`, `yururluk_baslangic` ve `indekslenme` diye ayrı alanlar kullanın. Bir yönetmelikte "hangisi geçerli?" sorusunun cevabı güncellenme tarihinde değil, yürürlük tarihindedir ([Belge sürümleme](./document-versioning)).

**Tarihleri tek biçimde ve saat dilimiyle yazın.** ISO 8601 biçimi (`2025-12-15T09:30:00+03:00`) metin olarak da doğru sıralanır ve saat dilimini taşır. "15.12.2025" ve "2025-12-15" biçimleri aynı koleksiyonda karışırsa aralık filtreleri yanlış çalışır.

::: warning Belge düzeyindeki alanı tek bir parçada güncellemek
Belge düzeyindeki alanlar her parçaya kopyalandığı için, bir belgenin başlığı ya da yetki listesi değişince bütün parçaları birlikte güncellemeniz gerekir. Yalnızca yeni eklenen parçalara yeni değeri yazarsanız aynı belgenin parçaları farklı başlıklarla ve farklı yetkilerle aranır. Belge düzeyindeki bir değişikliği her zaman `belge_kimligi` ile bulunan bütün parçalara uygulayın ([Belge güncelleme](./document-updates)).
:::

## Yetki üst verisi

Yetki alanları diğer alanlardan farklıdır. Bir tarih alanındaki hata kötü bir cevaba yol açar; bir yetki alanındaki hata, bir kullanıcının görmemesi gereken bir belgeyi okumasına yol açar. Bu yüzden yetki üst verisinin yolu baştan sona tanımlı olmalıdır.

<RagDocumentMetadataAclDiagram />

Yetki listesi (**access control list**, kısaca **ACL**), bir belgeyi hangi kullanıcıların ya da grupların görebileceğini söyler. Doğru kaynağı, belgenin geldiği sistemdir: dosya sunucusunun izinleri, wikinin sayfa yetkileri, belge yönetim sisteminin paylaşım ayarları. Veri alımı bu listeyi okur ve belgenin her parçasına kopyalar. Sorgu anında sunucu, kullanıcının gruplarını kimlik sağlayıcıdan (**identity provider**) alır ve filtreyi kendisi ekler.

Microsoft'un Azure AI Search belgeleri (Kasım 2026) bu düzeni "güvenlik filtresi kalıbı" olarak anlatır ve önemli bir noktayı vurgular: indeksteki yetki alanı yalnızca bir metindir, kendi başına hiçbir kimlik doğrulaması yapmaz. Kullanıcının kimliğini doğrulamak, güvenilir grup bilgisini almak, filtreyi her sorguya eklemek ve bu filtrenin atlanmasını önlemek uygulamanın işidir. Aynı belgeler, sıradan içeriğin ve zenginleştirme adımlarının çıktısının kendiliğinden geçerli bir yetki kaynağı sayılmadığını da belirtir.

::: danger Yetkiyi getirme anında filtreyle uygulayın, prompt'la değil
"Kullanıcı İK grubunda değilse maaş bilgisini söyleme" diye bir talimatı prompt'a yazmak bir yetki denetimi değildir. Parça bağlama girdiği anda model onu okumuştur ve bir istem enjeksiyonu ya da basit bir yeniden ifade talimatı aşabilir. Yetkisiz parça bağlama hiç girmemelidir. Filtreyi sunucu tarafında, kimliği doğrulanmış oturumdan aldığınız gruplarla, getirmenin kendisinde uygulayın; istemcinin gönderdiği filtreye güvenmeyin ([Üst veri filtreleme](../16-embeddings-and-vector-databases/metadata-filtering)). Bu yöntem işe yarar, çünkü modelin hiç görmediği bir metni sızdırması mümkün değildir. Çok kiracılı sistemlerde aynı kural kiracı alanı için de geçerlidir ([Çok kiracılı RAG](./multi-tenant-rag)).
:::

### Türetilmiş içerikte yetki

RAG hatları belgelerden yeni metinler de üretir: birkaç belgeyi birleştiren özetler, sık sorulan sorular, [GraphRAG yaklaşımı](./graphrag) gibi yöntemlerin topluluk özetleri, [RAPTOR yaklaşımı](./raptor) gibi yöntemlerin özet ağaçları. Bu metinler birden çok kaynaktan bilgi taşır. Peki yetki listeleri ne olmalıdır?

Aşağıdaki kod üç belgeden üretilmiş bir ücretlendirme özetini ele alıyor. Belgelerden biri bütün çalışanlara, biri İK'ya, biri yönetim kuruluna açık. Üç farklı kuralla kimin özeti görebileceğini hesaplıyor.

```python
belgeler = {
    "izin-yonetmeligi": {"izinli": {"tum-calisanlar"}},
    "ik-maas-bantlari": {"izinli": {"ik"}},
    "yk-prim-karari": {"izinli": {"yonetim-kurulu"}},
}
ozet = {
    "kimlik": "ozet-ucretlendirme",
    "kaynaklar": ["izin-yonetmeligi", "ik-maas-bantlari", "yk-prim-karari"],
    "metin": "Ücretlendirme özeti: maaş bantları ve 2027 prim havuzu...",
}
kullanicilar = {
    "ayse": {"tum-calisanlar"},
    "mehmet": {"tum-calisanlar", "ik"},
    "zeynep": {"tum-calisanlar", "ik", "yonetim-kurulu"},
}


def gorebilir(gruplar, izinli):
    return bool(gruplar & izinli)


birlesim = set().union(*(belgeler[k]["izinli"] for k in ozet["kaynaklar"]))
kesisim = set.intersection(*(belgeler[k]["izinli"] for k in ozet["kaynaklar"]))
print("birleşim:", sorted(birlesim), "| kesişim:", sorted(kesisim))

for ad, gruplar in kullanicilar.items():
    yanlis = gorebilir(gruplar, birlesim)
    kume_kesisimi = gorebilir(gruplar, kesisim)
    dogru = all(gorebilir(gruplar, belgeler[k]["izinli"]) for k in ozet["kaynaklar"])
    print(f"{ad:6} birleşim={yanlis!s:5} kesişim={kume_kesisimi!s:5} her kaynak={dogru}")
```

```text
birleşim: ['ik', 'tum-calisanlar', 'yonetim-kurulu'] | kesişim: []
ayse   birleşim=True  kesişim=False her kaynak=False
mehmet birleşim=True  kesişim=False her kaynak=False
zeynep birleşim=True  kesişim=False her kaynak=True
```

`gorebilir`, kullanıcının gruplarıyla bir belgenin izinli grupları arasında ortak bir eleman olup olmadığına bakıyor (`&` küme kesişimidir). Üç kural deneniyor:

- **Birleşim:** Özetin izinli grupları, kaynakların izinli gruplarının birleşimi. Bu kurala göre "tum-calisanlar" grubu da özeti görebilir; yani yalnızca izin yönetmeliğini görmesi gereken Ayşe, yönetim kurulunun prim kararını içeren bir özeti okur. Bu bir sızıntıdır.
- **Grup kümelerinin kesişimi:** Üç belgenin izinli gruplarında ortak bir grup yok; kesişim boş. Bu kural güvenlidir ama işe yaramaz: üç belgeyi de görebilen Zeynep bile özeti göremez, çünkü onları farklı gruplar aracılığıyla görüyor.
- **Her kaynak kuralı:** Kullanıcı özeti ancak kaynakların **her birini** görebiliyorsa görür. Yalnızca Zeynep geçiyor; bu doğru cevaptır.

Her kaynak kuralını tek bir grup listesiyle ifade edemezsiniz. Türetilmiş kayıtta kaynakların kimliklerini saklayın ve görünürlüğü sorgu anında her kaynağın yetkisine bakarak hesaplayın; ya da her kaynağın yetki listesini ayrı bir alan olarak saklayıp filtrede hepsinin sağlanmasını isteyin.

::: danger Türetilmiş içerik, kaynaklarının yetkisini taşımalı
Birden çok belgeden üretilen özetler, graf düğümleri, sık sorulan sorular ve önbelleğe alınmış cevaplar, kaynaklarındaki bilgiyi kaynağın yetki sınırı dışına taşıyabilir. Türetilmiş her kayda kaynaklarının kimliklerini yazın ve onu yalnızca bütün kaynaklarını görebilen kullanıcılara gösterin. Bu kural işe yarar, çünkü türetilmiş metnin içerebileceği her bilgi, kullanıcının zaten görmeye yetkili olduğu belgelerden gelmiş olur. OWASP'ın LLM uygulamaları için 2025 listesindeki "vektör ve gömme zayıflıkları" maddesi de yetkiye duyarlı vektör depolarını ve veri kümeleri arasında katı mantıksal bölmeyi önerir.
:::

::: danger Yetki değişikliği, indekse gecikmeden yansımalı
Bir çalışan İK grubundan ayrıldığında ya da bir belge "herkese açık"tan "gizli"ye çekildiğinde, kaynak sistemdeki değişiklik indeksteki kopyaya ulaşana kadar eski yetki geçerlidir. Yetki değişikliklerini içerik değişikliklerinden ayrı, daha sık çalışan bir işle aktarın ve getirme ya da cevap önbelleği kullanıyorsanız etkilenen kayıtları geçersiz kılın ([RAG'de önbellekleme](./rag-caching)). Kullanıcının gruplarını ise indekse yazmayın, her sorguda kimlik sağlayıcıdan güncel olarak alın; böylece kullanıcı tarafındaki değişiklik hemen geçerli olur.
:::

## Tuzaklar

::: warning Her şeyi üst veriye yazmak
Bir gün lazım olur diye her alanı her parçaya yazmak cazip gelir. Ama her alan depolama ve aktarım maliyeti, tutarlı tutulması gereken bir değer ve yanlış olabilecek bir bilgidir. Bir alanı ancak atıfta, filtrede, bağlam kurmada, güncellemede ya da hata ayıklamada kullanacaksanız ekleyin. Filtrelemeyeceğiniz alanları vektör veritabanının alan indeksine de eklemeyin.
:::

::: warning Kaynak sistemin üst verisine körü körüne güvenmek
Dosya sistemindeki değiştirilme tarihi, dosyanın kopyalandığı anı gösterebilir. PDF'in yazar alanında çoğu zaman şablonu hazırlayanın adı ya da "Administrator" yazar. Bu alanları olduğu gibi parçaya yazmadan önce ne kadar güvenilir olduklarını ölçün ve her alanın nereden geldiğini de saklayın ([Üst veri çıkarma](./metadata-extraction)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Üst veri | metadata | Bir kaydın içeriği dışındaki başlık, kaynak, tarih, yetki gibi bilgileri. |
| Parça kaydı | chunk record | İndekste bir parçanın metni, vektörü ve üst verisinden oluşan kayıt. |
| Normalleştirmeyi bozmak | denormalization | Belge düzeyindeki bilgiyi her parçaya kopyalamak. |
| Bölüm yolu | section path | Parçanın belgedeki başlık zinciri. |
| İçerik özeti | content hash | Parça metninin özet değeri; değişikliği fark etmeye yarar. |
| Yetki listesi | access control list (ACL) | Bir belgeyi kimlerin görebileceğini söyleyen liste. |
| Kimlik sağlayıcı | identity provider | Kullanıcının kimliğini doğrulayan ve gruplarını bildiren sistem. |
| Türetilmiş içerik | derived content | Birden çok belgeden üretilen özet, SSS, graf düğümü gibi metinler. |

## Özet

::: tip Özet
- Getirme anında elinizde yalnızca parça kaydı vardır; atıfta, filtrede ve bağlam kurmada kullanacağınız her bilgiyi parçaya yazın, belge düzeyindeki alanları her parçaya kopyalayın.
- Tipik gruplar: kimlik ve sıra, kaynak ve başlık, bölüm yolu ve sayfa, tarihler, kişi, dil ve tür, yetki, sürüm ve hat bilgisi.
- Parça kimliğini belge kimliği, sürüm ve sıradan kurun; içerik özeti değişikliği fark etmeyi sağlar. Kısa parçalarda üst veri metinden büyük olabilir.
- Başlık ve bölüm yolu gömülecek metne eklenebilir; kimlikler ve özellikle yetki alanları ne gömülecek metne ne bağlama girmelidir.
- Alanları düz ve tek türlü tutun, tarihin anlamını adına yazın ve tarihleri ISO 8601 biçiminde saklayın.
- Yetki listesini kaynak sistemden alın, her parçaya kopyalayın ve sorgu anında sunucu tarafında, kimlik sağlayıcıdan alınan gruplarla filtreleyin.
- Türetilmiş içeriği yalnızca bütün kaynaklarını görebilen kullanıcılara gösterin ve yetki değişikliklerini indekse gecikmeden aktarın.
:::

## Kaynaklar

- [Pinecone belgeleri: Indexing overview (metadata)](https://docs.pinecone.io/guides/index-data/indexing-overview)
- [Microsoft Learn: Security filter pattern (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/search-security-trimming-for-azure-search)
- [OWASP Top 10 for LLM Applications 2025: LLM08 Vector and Embedding Weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/)
- [Unstructured belgeleri: Document elements and metadata](https://docs.unstructured.io/open-source/concepts/document-elements)
