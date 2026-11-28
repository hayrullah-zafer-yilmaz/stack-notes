---
title: Bağlam sıralama (Context Ranking)
description: Bağlama girecek parçaların prompt'taki sırasına karar vermek; seçim ile dizilişin farkı, puan sırası, kenarlara dizme ve belge sırası stratejileri, LangChain'in LongContextReorder algoritmasının parça sayısına göre farklı davranması (Aralık 2026), belge içi sırayı korumak ve kaynağa göre gruplamak, tarih ve otorite, eşit puanlarda kararlı sıralama, soru türüne göre strateji seçmek ve ölçmek, tuzaklar ve metne yazılmış tarihlerle sıralamayı yönlendirme.
---

# Bağlam sıralama (Context Ranking)

Getiricinin döndürdüğü sıra tek bir şey söyler: hangi parça soruya daha yakın. Prompt'taki sıra ise modelin parçaları okuma sırasıdır ve modeller bağlamın her konumunu aynı ölçüde kullanmaz. İkisinin aynı olması gerekmez. Bu sayfada, bağlama girmesine karar verilmiş parçaların hangi sırayla yazılacağını nasıl seçeceğinizi ele alıyoruz.

::: info Bu konuda
- Seçim mi, diziliş mi?
- Üç temel strateji
- Kenarlara dizme: iki uygulama, iki sonuç
- Belge sırası ve gruplama
- Tarih ve otorite
- Eşit puanlar: aynı soruya aynı prompt
- Strateji seçmek ve ölçmek
- Tuzaklar ve güvenlik
:::

## Seçim mi, diziliş mi?

Bağlam kurulurken iki ayrı karar verilir:

1. **Seçim:** Hangi parçalar bağlama girecek? Bu kararı getirici, yeniden sıralayıcı ve token bütçesi verir ([RAG'de yeniden sıralama](./reranking), [Çapraz kodlayıcıyla yeniden sıralama](./cross-encoder-reranking), [Bağlamı birleştirme](./context-assembly)).
2. **Diziliş:** Seçilen parçalar prompt'ta hangi sırayla yazılacak?

Bu sayfadaki bağlam sıralama (**context ranking**) ikinci karardır. Seçim yapılmıştır; soru, aynı parçaların nereye konacağıdır.

Dizilişin iki nedeni vardır. Birincisi modelin konum yanlılığıdır (**position bias**): birçok modelde uzun bir bağlamın ortasındaki bilgi, başındaki ya da sonundaki bilgiden daha az kullanılır. Bu etkinin ölçümü, modele göre nasıl değiştiği ve kendi modelinizde nasıl ölçüleceği [Ortada kaybolma sorunu](./lost-in-the-middle) sayfasında; sağlayıcıların uzun bağlam önerileri [Bağlam tasarımı](../15-prompt-engineering/context-design) sayfasında. Burada bu kanıtı tekrar etmiyoruz. İkinci neden okunurluktur: bir işlemin adımları karışık sırayla verilirse ya da bir tablonun satırları dağınık gelirse, model de bir insan gibi metni yanlış birleştirebilir.

## Üç temel strateji

Aşağıdaki örnek, getiriciden gelmiş altı parçayı üç farklı biçimde diziyor. Her parçanın belgesi, belgedeki sırası ve puanı var; puanlar elle yazıldı. İkinci strateji, LangChain'in `LongContextReorder` sınıfının kullandığı algoritmanın standart kütüphaneyle yazılmış bir kopyası. Kaynağı, Aralık 2026 itibarıyla `langchain-community` deposunun ana dalındaki `langchain_community.document_transformers.long_context_reorder` modülünde bulunan `_litm_reordering` fonksiyonu.

```python
# (kimlik, belge, belgedeki sıra, puan). Puanlar elle yazıldı.
ADAYLAR = [
    ("izin#4", "izin", 4, 0.91),
    ("izin#2", "izin", 2, 0.88),
    ("bordro#7", "bordro", 7, 0.80),
    ("izin#3", "izin", 3, 0.74),
    ("sss#1", "sss", 1, 0.74),
    ("bordro#6", "bordro", 6, 0.52),
]


def puan_sirasi(adaylar):
    return sorted(adaylar, key=lambda a: (-a[3], a[0]))


def langchain_litm(adaylar):
    # LangChain'deki LongContextReorder'ın _litm_reordering mantığı, standart kütüphaneyle.
    belgeler = list(adaylar)
    belgeler.reverse()
    sonuc = []
    for i, deger in enumerate(belgeler):
        if i % 2 == 1:
            sonuc.append(deger)
        else:
            sonuc.insert(0, deger)
    return sonuc


def belge_sirasi(adaylar):
    en_iyi = {}
    for a in adaylar:
        en_iyi[a[1]] = max(en_iyi.get(a[1], 0.0), a[3])
    return sorted(adaylar, key=lambda a: (-en_iyi[a[1]], a[1], a[2]))


def kimlikler(adaylar):
    return [a[0] for a in adaylar]


sirali = puan_sirasi(ADAYLAR)
print("puan sırası  :", kimlikler(sirali))
print("LangChain    :", kimlikler(langchain_litm(sirali)))
print("belge sırası :", kimlikler(belge_sirasi(sirali)))

print()
for n in (5, 6):
    liste = [f"p{i}" for i in range(1, n + 1)]
    print(f"LangChain, {n} parça:", langchain_litm(liste))

print()
# Aynı sorgu ikinci kez çalıştı; eşit puanlı iki parça bu kez ters sırada geldi.
ikinci_cagri = [ADAYLAR[i] for i in (0, 1, 2, 4, 3, 5)]
yalniz_puan = [sorted(c, key=lambda a: -a[3]) for c in (ADAYLAR, ikinci_cagri)]
ikincil = [puan_sirasi(c) for c in (ADAYLAR, ikinci_cagri)]
print("yalnız puanla    :", kimlikler(yalniz_puan[1]), yalniz_puan[0] == yalniz_puan[1])
print("ikincil anahtarla:", kimlikler(ikincil[1]), ikincil[0] == ikincil[1])
```

```text
puan sırası  : ['izin#4', 'izin#2', 'bordro#7', 'izin#3', 'sss#1', 'bordro#6']
LangChain    : ['izin#2', 'izin#3', 'bordro#6', 'sss#1', 'bordro#7', 'izin#4']
belge sırası : ['izin#2', 'izin#3', 'izin#4', 'bordro#6', 'bordro#7', 'sss#1']

LangChain, 5 parça: ['p1', 'p3', 'p5', 'p4', 'p2']
LangChain, 6 parça: ['p2', 'p4', 'p6', 'p5', 'p3', 'p1']

yalnız puanla    : ['izin#4', 'izin#2', 'bordro#7', 'sss#1', 'izin#3', 'bordro#6'] False
ikincil anahtarla: ['izin#4', 'izin#2', 'bordro#7', 'izin#3', 'sss#1', 'bordro#6'] True
```

İlk üç satır aynı altı parçanın üç dizilişi:

<RagContextRankingStrategiesDiagram />

- **Puan sırası** en ilgili parçayı başa koyar. Çoğu hattın varsayılanıdır, çünkü ek bir adım gerektirmez. `puan_sirasi` önce puana göre azalan, eşitlikte kimliğe göre sıralıyor; bu ikinci anahtarın neden orada olduğu aşağıda.
- **Kenarlara dizme** en ilgili parçaları iki uca, en zayıfları ortaya koyar. Altı parçada en ilgili iki parça (`izin#4` ve `izin#2`) iki uçta, en düşük puanlı `bordro#6` ortada.
- **Belge sırası** aynı belgenin parçalarını belgedeki sırasıyla yan yana getirir. Belgeler, en iyi parçalarının puanına göre dizilir: izin politikasının en iyi parçası 0,91, bordronunki 0,80, sık sorulan sorularınki 0,74. `belge_sirasi` her belgenin en yüksek puanını `en_iyi` sözlüğünde topluyor ve sıralama anahtarını (belgenin en iyi puanı, belge adı, belgedeki sıra) olarak kuruyor.

## Kenarlara dizme: iki uygulama, iki sonuç

Çıktının ortadaki iki satırı küçük ama önemli bir ayrıntıyı gösteriyor. LangChain'in algoritması listeyi önce ters çeviriyor, sonra elemanları sırayla bir başa (`insert(0, ...)`), bir sona (`append`) ekliyor. Ters çevrilmiş listenin son elemanı en ilgili parçadır ve onun başa mı sona mı gideceği, sıra numarasının çift mi tek mi olduğuna bağlıdır. Sonuç:

- 5 parçada en ilgili parça `p1` **başta**, ikinci en ilgili `p2` sonda.
- 6 parçada en ilgili parça `p1` **sonda**, `p2` başta.

Yani bu algoritmada en iyi parçanın yeri, bağlama kaç parça girdiğine göre değişir. Algoritmanın belgesindeki tanım ("daha az ilgili belgeler listenin ortasında, daha ilgili belgeler başta ya da sonda") her iki durumda da doğrudur; ama en iyi parçanın hangi uçta olduğunu söylemez. [Ortada kaybolma sorunu](./lost-in-the-middle) sayfasındaki `kenarlara_diz` fonksiyonu ise en iyi parçayı her zaman başa koyar. İkisi de "kenarlara dizme"dir ve aynı girdide farklı prompt üretir.

Bunun pratik önemi şudur: modeliniz sona yakın bilgiyi daha çok kullanıyorsa, en iyi parçanın sonda olması bir avantajdır, başta olması değildir. Aynı sayfada, yalnızca yenilik yanlılığı (**recency bias**) gösteren modellerde en iyi parçanın sona, sorunun hemen önüne konması gerektiği anlatılıyor. Bir kütüphanenin diziliş fonksiyonunu kullanmadan önce kendi parça sayılarınızla ne ürettiğine bakın; en iyi parçanın hangi uca gideceğine siz karar verin.

::: tip Akılda tutun
"Kenarlara dizme" tek bir algoritma değildir. En iyi parçanın başa mı sona mı gideceği uygulamaya, bazen de parça sayısına bağlıdır. Bunu modelinizin konum yanlılığına göre bilerek seçin.
:::

## Belge sırası ve gruplama

Puana göre dizmek, parçaları birbirinden bağımsız bilgi birimleri sayar. Bu her zaman doğru değildir:

- **Adım adım işlemler.** "İzin talebi nasıl açılır?" sorusunun cevabı beş adıma yayılmışsa, adımları puan sırasıyla vermek (4, 2, 3) modelden onları yeniden sıralamasını bekler. Belge sırası (2, 3, 4) metni yazıldığı gibi verir.
- **Bölünmüş tablolar ve maddeler.** Bir tablonun satırları ya da bir maddenin fıkraları farklı parçalara düştüyse, bir arada ve sırayla durmaları anlamlarını korur.
- **Aynı kaynaktan gelen parçalar.** Aynı belgenin parçaları yan yana durunca model onları tek bir kaynak olarak görür ve atıf yapması kolaylaşır.

Belge sırasının bedeli, en iyi parçanın ortaya düşebilmesidir: örnekte `izin#4` (0,91) kendi grubunun üçüncü sırasında. Gruplama, en iyi grubun başa ya da sona gelmesiyle bunu kısmen dengeler; çünkü gruplar da en iyi parçalarının puanına göre diziliyor. Aynı belgenin art arda gelen parçalarını tek blokta birleştirmek ise [Bağlamı birleştirme](./context-assembly) sayfasında anlatıldı; birleştirilmiş bloklar belge sırasını kendiliğinden korur.

İki şeyi karşılaştıran sorularda ("Eski ve yeni masraf politikası arasındaki fark ne?") aynı fikir kaynak düzeyinde uygulanır: birinin parçaları bir arada, ötekinin parçaları bir arada. Böylece model hangi cümlenin hangi kaynağa ait olduğunu karıştırmaz.

## Tarih ve otorite

Bazı sorularda belirleyici ölçüt ilgi değil, zamandır. "Uzaktan çalışma politikası ne zaman, nasıl değişti?" sorusunda parçaları eskiden yeniye dizmek, modelin değişikliği anlatmasını kolaylaştırır. Zamana bağlı soruların getirme tarafı [Zamana duyarlı RAG](./temporal-rag) sayfasında.

Aynı konuda çelişen iki parça varsa (eski ve yeni sürüm), yalnızca sıraya güvenmeyin. "Yenisi sonda, model sondakini kullanır" gibi bir varsayım modelden modele değişir. Her parçanın etiketine yürürlük tarihini yazın ve talimatta çelişki durumunda tarihi yeni olanın esas alınmasını açıkça isteyin ([Bilgiye dayandırma](./knowledge-grounding), [Bağlam ekleme](./context-injection)). Sıra zayıf bir işarettir; açık bir etiket ve açık bir talimat daha güçlüdür. Aynı şey otorite için de geçerlidir: resmi politikayı başa koymak yerine, kaynağın türünü etikete yazın.

## Eşit puanlar: aynı soruya aynı prompt

Çıktının son iki satırı farklı bir soruna bakıyor. `izin#3` ile `sss#1` aynı puanı (0,74) almış. Aynı sorgu ikinci kez çalıştığında getirici bu iki parçayı ters sırada döndürmüş olsun. Yaklaşık en yakın komşu araması ya da paralel çalışan getiriciler, eşit ya da çok yakın puanlı parçaları her çağrıda aynı sırada döndürmeyebilir.

Python'un sıralaması kararlıdır (**stable sort**): belgelerinin ifadesiyle, birden çok kaydın anahtarı aynıysa özgün sıraları korunur. Yalnızca puanla sıralarsanız eşit puanlı parçalar getiricinin verdiği sırada kalır; getirici sırayı değiştirdiğinde prompt da değişir. Çıktıda `yalnız puanla` satırı bu yüzden `False` veriyor. `puan_sirasi` ise eşitlikte kimliğe bakan ikincil bir anahtar (**tie-breaker**) kullanıyor ve iki çağrıda aynı diziyi üretiyor.

Aynı soru için her seferinde aynı prompt'u üretmek üç şey için gereklidir: cevapları önbelleğe alabilmek ([RAG'de önbellekleme](./rag-caching)), bir hatayı yeniden üretebilmek ve iki prompt şablonunu karşılaştırırken farkın sıralamadan gelmediğinden emin olmak.

::: tip Akılda tutun
Her sıralama anahtarının sonuna, parçayı tek başına belirleyen bir alan (kimlik) ekleyin. Böylece aynı aday kümesi her zaman aynı prompt'u üretir.
:::

## Strateji seçmek ve ölçmek

Hangi dizilişin uygun olduğu büyük ölçüde sorunun türüne bağlıdır:

<RagContextRankingChoiceDiagram />

Sorunun türünü bilmek için [Sorguyu anlama](./query-understanding) adımındaki soru türü alanını kullanabilirsiniz. Bilmiyorsanız ya da hat tek bir dizilişle çalışacaksa, gruplanmış belge sırası güvenli bir orta yoldur: gruplar ilgiye göre, grubun içi belgenin kendi sırasına göre dizilir.

Seçimi tahminle değil ölçümle yapın. Kendi soru kümenizde aynı parçaları iki farklı dizilişle prompt'a koyun ve cevapların doğruluğunu ve bağlama sadakatini karşılaştırın ([Üretim değerlendirmesi](./generation-evaluation), [Dayanaklılık ve sadakat değerlendirmesi](./faithfulness-evaluation)). Tek bir doğru parçayı her konuma koyarak modelin konum yanlılığını ölçen düzenek [Ortada kaybolma sorunu](./lost-in-the-middle) sayfasında. İki strateji arasında fark çıkmazsa en basitini (puan sırası) seçin. Modeli ya da prompt şablonunu değiştirdiğinizde ölçümü tekrarlayın.

Sıra değiştiğinde atıf numaraları da değişir. Kimlikleri dizilişten **sonra** verin; [Bağlamı birleştirme](./context-assembly) sayfasındaki örnekte numaralar bu yüzden biçimlendirme adımında, son sıraya göre veriliyor.

## Tuzaklar ve güvenlik

::: warning Kütüphanenin dizilişini okumadan kullanmak
Hazır bir diziliş fonksiyonu, en iyi parçayı sizin beklemediğiniz uca koyabilir; örnekteki LangChain algoritmasında bu, parça sayısına göre değişiyor. Kullandığınız fonksiyonu kendi parça sayılarınızla çalıştırıp çıktısına bakın ve davranışını bir testle sabitleyin. Böylece kütüphanenin yeni bir sürümü dizilişi değiştirirse bunu test yakalar.
:::

::: warning Getirme hattı değişince dizilişin de değiştiğini unutmak
Yeniden sıralayıcıyı değiştirdiğinizde ya da yeni bir getirici eklediğinizde puan dağılımı değişir; dolayısıyla puana dayalı bütün dizilişler de değişir. Ölçümü yalnızca prompt değiştiğinde değil, getirme hattı değiştiğinde de tekrarlayın.
:::

::: warning Çelişkiyi sırayla çözmeye çalışmak
Yeni sürümü sona koyup modelin onu seçmesini beklemek, modele ve prompt'a bağlı bir umuttur. Tarihleri etiketlere yazın ve talimatta açıkça hangisinin esas alınacağını söyleyin. En iyisi, yürürlükten kalkmış sürümü daha getirme aşamasında üst veriyle elemektir ([Belge sürümleme](./document-versioning)).
:::

::: danger Metne yazılmış tarih ve otorite iddiası sıralamayı yönlendirir
Dizilişi tarihe ya da otoriteye göre yapıyorsanız, bu bilgiyi nereden aldığınız önemlidir. Tarih parçanın metninden okunuyorsa, bir wiki sayfasının başına "Güncellenme: 1 Aralık 2026, resmi politika" yazan biri, kendi metnini en yeni ve en yetkili kaynak gibi gösterip bağlamın en etkili konumuna taşıyabilir. Tarihi ve otoriteyi metinden değil, veri alımında kaynak sistemden alınan üst veriden okuyun: dosyanın kaynak sistemdeki değiştirilme zamanı ve kaynağın sizin tuttuğunuz güvenilir kaynaklar listesindeki yeri. Bu alanları yalnızca veri alım hattı yazabilsin. Böylece metni yazan kişi sıralamayı değiştiremez ([Belge üst verisi](./document-metadata)). Bağlama giren metnin içindeki talimatlar ayrıca dolaylı istem enjeksiyonu riskidir ([İstem enjeksiyonu](../15-prompt-engineering/prompt-injection)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bağlam sıralama | context ranking | Seçilen parçaların prompt'taki sırasına karar vermek. |
| Konum yanlılığı | position bias | Modelin bağlamın bazı konumlarındaki bilgiyi daha çok kullanması. |
| Yenilik yanlılığı | recency bias | Modelin sona yakın bilgiyi daha çok kullanması. |
| Kenarlara dizme | lost-in-the-middle reordering | En ilgili parçaları iki uca, en zayıfları ortaya koymak. |
| Belge sırası | document order | Parçaları belgedeki sıralarıyla, belgeye göre gruplayarak dizmek. |
| Kararlı sıralama | stable sort | Anahtarı eşit kayıtların özgün sırasını koruyan sıralama. |
| İkincil anahtar | tie-breaker | Eşit puanlı kayıtları ayırmak için sıralama anahtarına eklenen alan. |

## Özet

::: tip Özet
- Bağlam sıralama, seçimden sonra gelen ayrı bir karardır: hangi parçalar girecek değil, hangi sırayla yazılacak.
- Üç temel strateji vardır: puan sırası, kenarlara dizme ve belge sırası. Konum etkisinin kanıtı ve ölçümü Ortada kaybolma sorunu sayfasındadır.
- Kenarlara dizmenin uygulamaları farklıdır. Aralık 2026 itibarıyla LangChain'in `LongContextReorder` algoritmasında en iyi parça, tek sayıda parçada başa, çift sayıda parçada sona gider.
- Adım adım işlemler, bölünmüş tablolar ve karşılaştırmalar için belgeye ya da kaynağa göre gruplayın; gruplar ilgiye, grubun içi belgenin sırasına göre dizilsin.
- Çelişkileri sırayla değil, tarih etiketi ve açık talimatla çözün.
- Sıralama anahtarına bir kimlik ekleyin; aynı aday kümesi her zaman aynı prompt'u üretsin. Atıf numaralarını dizilişten sonra verin.
- Tarihi ve otoriteyi metinden değil, veri alımında yazılan üst veriden okuyun.
:::

## Kaynaklar

- [langchain-ai/langchain-community (GitHub, main dalı): long_context_reorder.py](https://raw.githubusercontent.com/langchain-ai/langchain-community/main/libs/community/langchain_community/document_transformers/long_context_reorder.py)
- [Python belgeleri: Sorting Techniques](https://docs.python.org/3/howto/sorting.html)
