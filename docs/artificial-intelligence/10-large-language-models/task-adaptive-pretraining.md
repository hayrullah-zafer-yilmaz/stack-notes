---
title: Göreve uyarlanmış ön eğitim (Task-Adaptive Pretraining)
description: Göreve uyarlanmış ön eğitimin (TAPT) tanımı, DAPT ile farkı ve eğitim hattındaki yeri, Gururangan ve arkadaşlarının 2020 tarihli sonuçları ve maliyet karşılaştırması, DAPT ile TAPT'nin birleştirilmesi, seçilmiş TAPT ve en yakın komşu seçimi, Python ile benzer cümle seçimi, LLM'lerde karşılığı ve test verisi sızıntısı riski.
---

# Göreve uyarlanmış ön eğitim (Task-Adaptive Pretraining)

Bir ürün yorumlarını sınıflandıracak modeliniz var ve elinizde bin tane etiketli yorum, on bin tane de etiketsiz yorum duruyor. Etiketsiz yorumlar boşa mı gidecek? Göreve uyarlanmış ön eğitim, modeli tam da bu metinlerle, yani hedef görevin kendi etiketsiz verisiyle kısa bir süre daha eğitir. Bu sayfada bu ucuz adımın neden işe yaradığını, alana uyarlanmış ön eğitimle nasıl birleştiğini ve hangi tuzaklara dikkat etmeniz gerektiğini göreceksiniz.

::: info Bu konuda
- TAPT'nin tanımı ve eğitim hattındaki yeri
- TAPT ile DAPT arasındaki fark: alan mı, görev mi?
- Gururangan ve arkadaşlarının (2020) sonuçları ve maliyet karşılaştırması
- DAPT ile TAPT'yi birleştirmek
- Görev verisini büyütmek: seçilmiş TAPT ve en yakın komşu seçimi
- Python ile görev cümlelerine benzeyen metinleri seçmek
- LLM'lerde TAPT'nin karşılığı, test verisi sızıntısı ve gizlilik riskleri
:::

## Tanım

**Göreve uyarlanmış ön eğitim** (**task-adaptive pretraining**, kısaca **TAPT**), hazır bir modelin ön eğitimine hedef görevin **etiketsiz** metniyle devam etmektir. Bu metin genellikle iki kaynaktan gelir:

- Etiketli eğitim örneklerinin **etiketleri atılmış** halleri. Bin yorumu "olumlu" ya da "olumsuz" diye etiketlediyseniz, TAPT için yalnızca yorum metinlerini kullanırsınız.
- Görevle aynı kaynaktan gelen ama hiç etiketlenmemiş metinler. Örneğin aynı siteden toplanmış, kimsenin etiketlemediği on bin yorum.

Eğitimin kendisi ön eğitimle aynıdır: model metindeki gizlenmiş ya da sıradaki parçaları tahmin eder, **kayıp** (**loss**) ile ne kadar yanıldığını ölçer ve parametrelerini **gradyan** (**gradient**) yönünde biraz düzeltir. Bu mekanizma [Ön eğitim](./pretraining) konusunda bir benzetme ve Python örneğiyle anlatılır. TAPT'de etiketler hiç kullanılmaz. Etiketler, bir sonraki aşamada, yani [denetimli ince ayarda](./supervised-fine-tuning) devreye girer.

Eğitim hattında TAPT, ön eğitimle ince ayar arasındaki isteğe bağlı ara aşamanın bir parçasıdır:

<LlmPretrainToSftPipelineDiagram />

::: tip Akılda tutun
TAPT, modeli görevin etiketsiz metniyle bir süre daha eğitmektir. Etiketler bu adımda kullanılmaz; yalnızca metnin kendisi kullanılır.
:::

## DAPT ile farkı: alan mı, görev mi?

[Alana uyarlanmış ön eğitim](./domain-adaptive-pretraining) (**DAPT**), modeli bir alanın, örneğin bütün biyomedikal makalelerin, büyük derlemiyle eğitir. TAPT ise o alanın içinde, yalnızca görevinizin metinlerinin bulunduğu dar bir köşeye odaklanır:

<LlmDaptDomainTaskNestingDiagram />

Bir benzetmeyle: bir hastanede çalışmaya başlayan bir tercüman, DAPT ile genel tıp terminolojisini öğrenir. TAPT ile ise o hastanenin kardiyoloji servisinin yazdığı raporları okur: aynı kısaltmalar, aynı rapor şablonu, aynı ilaç adları. İkincisi çok daha dar ama işe çok daha yakındır.

| | DAPT | TAPT |
| --- | --- | --- |
| Veri | Alanın büyük derlemi | Görevin kendi etiketsiz metni |
| Tipik boyut (Gururangan ve ark.) | Milyarlarca token, 11–48 GB | Birkaç bin ile birkaç on bin metin |
| Veri görevle ne kadar örtüşür? | Kısmen | Tam |
| Maliyet | Yüksek | Düşük |

## Gururangan ve arkadaşlarının sonuçları

TAPT adı, DAPT ile aynı makaleden gelir: Gururangan ve arkadaşlarının ACL 2020'de yayımladığı "Don't Stop Pretraining". Çalışmada başlangıç modeli, BERT ailesinden bir kodlayıcı olan RoBERTa'dır. Bu model, sonraki token yerine metinde rastgele gizlenmiş token'ları tahmin ederek eğitilir. Makaleye göre TAPT'de her görevin etiketsiz metni üzerinden 100 tur (**epoch**) geçildi ve her turda token'ların %15'i gizlendi. Gizlenen token'lar her turda farklı seçildiği için model aynı metni her seferinde biraz farklı bir bulmaca olarak gördü. **Epoch**, eğitim verisinin tamamı üzerinden bir kez geçmek demektir.

Sonuçlar, dört alandaki sekiz görevde F1 puanı ile ölçüldü. F1, 0 ile 100 arasında bir başarı puanıdır; yüksek olması iyidir.

| Görev | Alan | Hazır RoBERTa | DAPT | TAPT | DAPT + TAPT |
| --- | --- | --- | --- | --- | --- |
| ChemProt | Biyomedikal | 81.9 | 84.2 | 82.6 | **84.4** |
| RCT | Biyomedikal | 87.2 | 87.6 | 87.7 | **87.8** |
| ACL-ARC | Bilgisayar bilimi | 63.0 | 75.4 | 67.4 | **75.6** |
| SciERC | Bilgisayar bilimi | 77.3 | 80.8 | 79.3 | **81.3** |
| HyperPartisan | Haber | 86.6 | 88.2 | **90.4** | 90.0 |
| AGNews | Haber | 93.9 | 93.9 | 94.5 | **94.6** |
| Helpfulness | Yorumlar | 65.1 | 66.5 | 68.5 | **68.7** |
| IMDB | Yorumlar | 95.0 | 95.4 | 95.5 | **95.6** |

Tablodan üç sonuç çıkıyor:

1. **TAPT tek başına her görevde hazır modeli geçti.** Üstelik beş görevde (RCT, HyperPartisan, AGNews, Helpfulness, IMDB) çok daha büyük veriyle yapılan DAPT'den de iyi sonuç verdi.
2. **DAPT'nin büyük kazandırdığı yerlerde TAPT geride kaldı.** ACL-ARC'de DAPT 75.4, TAPT 67.4. Görev verisi küçük olduğunda model alanın genel dilini o kadar az metinden öğrenemez.
3. **En iyi sonuç çoğunlukla ikisinin birleşimi.** Önce DAPT, sonra TAPT uygulanan model sekiz görevin yedisinde en yüksek puanı aldı. Tek istisna HyperPartisan'dı; orada TAPT tek başına 90.4, birleşim 90.0 aldı.

Sıra önemlidir: önce geniş alan, sonra dar görev. Bu, [sürdürülen ön eğitimin](./continued-pretraining) art arda uygulanmasıdır. Her adımda model hedefine biraz daha yaklaşır.

::: tip Akılda tutun
TAPT ucuzdur ve neredeyse her zaman kazandırır. DAPT'nin yerine geçmez, onu tamamlar: en iyi sonuç genellikle önce DAPT, sonra TAPT uygulandığında alınır.
:::

## Maliyet farkı

TAPT'nin asıl çekiciliği maliyetidir. Makale, 500 etiketli örnekli bir biyomedikal görev (RCT-500) için üç yöntemin maliyetini karşılaştırır:

<LlmTaptCostDiagram />

Makaleye göre aynı donanımda (tek bir Google Cloud TPU v3-8) TAPT, DAPT'den yaklaşık 60 kat daha hızlı eğitildi. DAPT'nin gerektirdiği depolama ise TAPT'ninkinin 5.8 milyon katıydı: 47 GB'a karşılık 80 KB. 80 KB, kabaca 40 sayfalık düz metin kadardır. Ortadaki "seçilmiş TAPT" satırını bir sonraki bölümde açıklıyoruz.

## Görev verisi azsa: seçilmiş TAPT ve en yakın komşular

TAPT'nin zayıf yanı, görev verisinin çoğu zaman küçük olmasıdır. Makale bu verinin nasıl büyütülebileceğine dair iki yol dener.

**Seçilmiş TAPT** (**curated TAPT**): Görevi hazırlayanların topladığı ama etiketlemediği daha büyük bir metin havuzu varsa onu kullanmak. Örneğin IMDB veri kümesi etiketli yorumların yanında 50 bin etiketsiz yorum da içerir. Bu havuz, görevle aynı kaynaktan geldiği için görevin dağılımına çok yakındır. Makalede IMDB için bu yöntem 95.7 puan aldı; bu, yukarıdaki tablodaki bütün sonuçlardan yüksektir.

**En yakın komşu seçimi** (**kNN-TAPT**): Böyle bir havuz yoksa, alanın büyük derleminden görev cümlelerine en çok benzeyen cümleleri seçip TAPT verisine eklemek. Bunun için her cümle, anlamını özetleyen bir sayı listesine çevrilir ve sayı listeleri birbirine yakın olan cümleler "benzer" sayılır. Bu sayı listelerine gömme vektörü (**embedding**) denir ve ilerideki bir bölümde ayrıntılı anlatılacak. Makalede bu yöntem, bilgisayar bilimindeki ACL-ARC görevinde TAPT'nin 67.4 olan sonucunu her görev cümlesi için 500 komşu seçildiğinde 75.5'e çıkardı. Bu, bütün alan derlemini kullanan DAPT'nin 75.4'lük sonucuyla neredeyse aynıdır.

Yani alanın tamamını okumak yerine, yalnızca görevinize benzeyen kısmını okumak çoğu zaman yeterlidir.

### Python ile benzer cümle seçimi

Gömme vektörleri yerine çok daha basit bir benzerlik ölçüsüyle aynı fikri deneyelim. **Jaccard benzerliği**, iki cümlenin kelime kümelerinin kesişiminin birleşimine oranıdır. Hiç ortak kelime yoksa 0, iki cümle aynı kelimelerden oluşuyorsa 1 olur.

Kod, iki görev cümlesinin her biri için alan havuzundan en benzer iki cümleyi buluyor. Benzerliği 0.2'nin altında kalanları ise almıyor:

```python
gorev_metinleri = [
    "kargo çok geç geldi paket ezikti",
    "ürün sağlam ama fotoğraftakinden küçük",
]

alan_havuzu = [
    "kargo iki günde geldi paket sağlamdı",
    "ürün fotoğraftakinden küçük çıktı",
    "otelin kahvaltısı çok zengindi",
    "paket ezik geldi kargo firması ilgilenmedi",
    "telefonun bataryası bir gün dayanıyor",
    "kargo takip numarası çalışmıyor",
]

def benzerlik(a, b):
    a, b = set(a.split()), set(b.split())
    return len(a & b) / len(a | b)              # ortak kelime / toplam farklı kelime

tapt_derlemi = list(gorev_metinleri)
for cumle in gorev_metinleri:
    sirali = sorted(alan_havuzu, key=lambda h: -benzerlik(cumle, h))
    print(cumle)
    for komsu in sirali[:2]:                    # en benzer iki komşu
        if benzerlik(cumle, komsu) < 0.2:       # yeterince benzemiyorsa alma
            continue
        print(f"   {benzerlik(cumle, komsu):.2f}  {komsu}")
        if komsu not in tapt_derlemi:
            tapt_derlemi.append(komsu)

print(len(tapt_derlemi), "cümlelik TAPT derlemi")
```

```text
kargo çok geç geldi paket ezikti
   0.33  kargo iki günde geldi paket sağlamdı
   0.33  paket ezik geldi kargo firması ilgilenmedi
ürün sağlam ama fotoğraftakinden küçük
   0.50  ürün fotoğraftakinden küçük çıktı
5 cümlelik TAPT derlemi
```

`set(a.split())` cümleyi bir kelime kümesine çevirir. `&` kesişimi, `|` birleşimi verir. Birinci görev cümlesinin "kargo", "geldi" ve "paket" kelimeleri iki havuz cümlesinde de geçtiği için ikisi de 0.33 benzerlikle seçildi. İkinci görev cümlesine yalnızca "ürün fotoğraftakinden küçük çıktı" yeterince benziyor (0.50). İkinci sıradaki aday 0.2 eşiğinin altında kaldığı için alınmadı. Otel ve telefon cümleleri hiç seçilmedi; görevle ilgisizler. Sonuçta iki görev cümlesi, havuzdan seçilen üç cümleyle beş cümlelik bir TAPT derlemine dönüştü.

Kelime örtüşmesi kaba bir ölçüdür: "ezikti" ile "ezik" farklı kelime sayılır, eş anlamlılar hiç yakalanmaz. Gerçek sistemler bu yüzden gömme vektörleri kullanır. Ama mantık aynıdır: görev verisini, alandaki en benzer metinlerle büyütmek.

::: tip Akılda tutun
Görev veriniz küçükse, alan derleminin tamamını kullanmak yerine görev metinlerine en çok benzeyen kısmını seçin. Bu, DAPT'nin kazancının büyük kısmını çok daha düşük maliyetle verebilir.
:::

## LLM'lerde TAPT'nin karşılığı

Gururangan ve arkadaşlarının çalışması, bugünkü LLM'lerden çok daha küçük bir kodlayıcı modelle yapıldı. LLM çağında "TAPT" adı daha az kullanılır, ama fikir yaşamaya devam eder. Bir uygulamanın kendi etiketsiz metni, örneğin bir destek ekibine gelen soruların arşivi ya da bir şirketin iç belgeleri, modeli o uygulamanın diline alıştırmak için kullanılabilir.

LLM'lerde iki fark vardır. Birincisi, modeller çok daha büyük olduğu için küçük bir görev metni modeli anlamlı ölçüde değiştirmeyebilir ya da tersine, birçok kez tekrar edildiğinde ezberlenebilir. İkincisi, bugün aynı ihtiyaç çoğu zaman başka yollarla karşılanır: görev örneklerini prompt'a koymak ([bağlam içi öğrenme](./in-context-learning)) ya da doğrudan etiketli örneklerle [denetimli ince ayar](./supervised-fine-tuning) yapmak. TAPT, elinizde bol etiketsiz ama az etiketli görev verisi olduğunda hala değerlendirilecek bir adımdır.

::: warning Küçük veride çok tur, ezber demektir
Makalede TAPT için 100 tur kullanıldı ve bu, o çalışmadaki model ve veri için işe yaradı. Aynı ayarı birkaç bin cümlelik bir veride milyarlarca parametreli bir LLM'e uygularsanız model metinleri kelimesi kelimesine ezberleyebilir. Tur sayısını ve öğrenme oranını küçük bir doğrulama verisiyle sınayarak seçin. Doğrulama kaybı düşmeyi bırakıp yükselmeye başladığında durun. Bu izleme [Kayıp izleme](./loss-monitoring) konusunda anlatılır.
:::

::: danger Test verisini TAPT'ye karıştırmayın
TAPT etiket kullanmadığı için test örneklerinin metnini de eğitime eklemek cazip görünebilir: "Etiketlerini görmüyor ki." Ama model test metinlerini önceden görmüş olur ve sonuçlar gerçek başarıyı abartır. Bu bir **veri kirlenmesi** örneğidir. TAPT derlemine yalnızca eğitim tarafındaki metinleri ve görevle aynı kaynaktan gelen ayrı metinleri koyun. Test ve doğrulama metinlerini eğitimin her aşamasından uzak tutun. Ayrıntılar [Veri kirlenmesi](./data-contamination) konusunda.
:::

::: danger Görev verisi gerçek kullanıcılardan gelir
TAPT için en değerli metinler, uygulamanızın gerçek kullanıcılarının yazdıklarıdır: destek talepleri, yorumlar, mesajlar. Bu metinler ad, adres, sipariş numarası gibi kişisel bilgiler içerebilir ve model bunları ezberleyip başka bir kullanıcıya gösterebilir. Kişisel bilgileri eğitimden önce ayıklayın ve kullanıcı verisini eğitimde kullanma izniniz olduğundan emin olun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Göreve uyarlanmış ön eğitim | Task-adaptive pretraining (TAPT) | Hazır bir modelin ön eğitimine hedef görevin etiketsiz metniyle devam etmek. |
| Alana uyarlanmış ön eğitim | Domain-adaptive pretraining (DAPT) | Hazır bir modelin ön eğitimine bir alanın büyük etiketsiz derlemiyle devam etmek. |
| Tur | Epoch | Eğitim verisinin tamamı üzerinden bir kez geçmek. |
| Seçilmiş TAPT | Curated TAPT | Görevle aynı kaynaktan toplanmış daha büyük etiketsiz bir havuzla yapılan TAPT. |
| En yakın komşu seçimi | k-nearest neighbors (kNN) | Görev cümlelerine en çok benzeyen cümleleri büyük bir derlemden seçmek. |
| Jaccard benzerliği | Jaccard similarity | İki kümenin kesişiminin birleşimine oranı. |
| Gömme vektörü | Embedding | Bir metnin anlamını özetleyen sayı listesi. |
| Veri kirlenmesi | Data contamination | Test verisinin eğitim verisine karışması. |

## Özet

::: tip Özet
- TAPT, hazır bir modelin ön eğitimine hedef görevin etiketsiz metniyle devam etmektir. Etiketler bu adımda kullanılmaz.
- DAPT bir alanın geniş derlemini, TAPT ise o alanın içinde yalnızca görevinizin dar köşesini kullanır.
- Gururangan ve arkadaşlarının (2020) deneyinde TAPT tek başına her görevde hazır modeli geçti. Önce DAPT, sonra TAPT uygulamak sekiz görevin yedisinde en iyi sonucu verdi.
- TAPT çok ucuzdur: RCT-500 görevinde DAPT'den yaklaşık 60 kat hızlı eğitildi ve 47 GB yerine 80 KB veri kullandı.
- Görev verisi azsa, görevle aynı kaynaktan gelen etiketsiz bir havuz ya da alan derleminden seçilen en benzer cümleler TAPT verisini büyütebilir.
- Küçük veride çok sayıda tur ezbere yol açabilir. Test metinlerini TAPT'ye asla karıştırmayın ve kullanıcı verisindeki kişisel bilgileri ayıklayın.
:::

## Kaynaklar

- [Gururangan ve ark. (2020): Don't Stop Pretraining: Adapt Language Models to Domains and Tasks](https://arxiv.org/abs/2004.10964)
- [Gururangan ve ark. (2020), HTML sürümü: TAPT ayarları, sonuç tabloları ve maliyet karşılaştırması](https://ar5iv.labs.arxiv.org/html/2004.10964)
- [Wikipedia: Jaccard index](https://en.wikipedia.org/wiki/Jaccard_index)
