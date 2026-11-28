---
title: Getirme hattı (Retrieval Pipeline)
description: Getirme hattının girdisi, çıktısı ve hedefi; sorgu işleme, arama, filtreleme, birleştirme, tekilleştirme, yeniden sıralama ve kesme adımlarına genel bakış; Python'da her adımda aday sayısını gösteren küçük bir hat; aday hunisi ve kaç parçanın bağlama gireceği; her adımı ayrı ölçmek; sonradan filtrelemenin, aynı belgeden gelen parçaların ve filtresiz bir aramanın tuzakları.
---

# Getirme hattı (Retrieval Pipeline)

Getirme hattı, kullanıcının sorusunu alır ve modelin okuyacağı, sıralanmış birkaç parçayı verir. Arada birkaç adım vardır: soruyu aramaya hazırlamak, bir ya da birkaç aramayı çalıştırmak, kullanıcının göremeyeceği sonuçları elemek, listeleri birleştirmek, tekrarları atmak, yeniden sıralamak ve kaç parçanın bağlama gireceğine karar vermek. Bu sayfada bu adımları sırayla, birbirine nasıl bağlandıklarını görmek için genel düzeyde ele alıyoruz; her birinin ayrıntısı kendi sayfasında.

::: info Bu konuda
- Getirme hattının görevi
- Adımlar: sorgu işlemeden kesmeye
- Python ile küçük bir getirme hattı
- Aday hunisi: her adımda kaç aday?
- Her adımı ayrı ölçmek
- Tuzaklar ve güvenlik
:::

## Getirme hattının görevi

Getirme hattının girdisi kullanıcının sorusu ve kullanıcının kim olduğudur (hangi belgeleri görebileceği). Çıktısı, puanlarıyla ve üst verileriyle birlikte sıralanmış birkaç parçadır. Bu çıktıyı [Üretim hattı](./generation-pipeline) alır ve prompt'a yerleştirir.

Hattın iki hedefi vardır ve bu iki hedef farklı adımlarda öne çıkar:

- **Duyarlılık (recall):** İlgili parçaları kaçırmamak. Hattın ilk adımları (arama, birleştirme) bu hedef için çalışır ve bilerek geniş tutulur. Bir parça burada kaçarsa, sonraki hiçbir adım onu geri getiremez.
- **Kesinlik (precision):** Modele giden birkaç parçanın gerçekten ilgili olması. Hattın son adımları (yeniden sıralama, kesme) bu hedef için çalışır. Bağlama giren ilgisiz parçalar hem token harcar hem de modelin dikkatini dağıtır (bkz. [Bağlam tasarımı](../15-prompt-engineering/context-design)).

Bu iki aşamalı yapı Bölüm 16'daki [Yeniden sıralama](../16-embeddings-and-vector-databases/reranking) sayfasından tanıdık gelecektir. RAG'de farkı, son listenin bir insana değil bir modele gitmesidir: bağlam penceresinde yer sınırlıdır ve her parça bir maliyettir.

::: tip Akılda tutun
Getirme hattının başı geniş, sonu dar olmalıdır. Başta ilgili parçayı kaçırmamaya, sonda yalnızca en iyilerini modele vermeye çalışın.
:::

## Adımlar: sorgu işlemeden kesmeye

<RagRetrievalPipelineStagesDiagram />

**1. Sorgu işleme ve dönüştürme.** Kullanıcının yazdığı soru her zaman iyi bir arama sorgusu değildir. "Peki ya stajyerler?" gibi sohbete bağlı bir soru, önceki mesajlar olmadan anlaşılmaz. Bu adımda soru temizlenir, gerekirse tek başına anlaşılır bir sorguya yeniden yazılır ya da birkaç farklı sorguya çevrilir. Seçenekler [Sorgu işleme](./query-processing), [Sorguyu yeniden yazma](./query-rewriting), [Çoklu sorguyla getirme](./multi-query-retrieval), [Varsayımsal belge gömme vektörleri](./hyde) ve [Sorgu yönlendirme](./query-routing) sayfalarında.

**2. Arama.** Sorgu indekste aranır. Anlama göre arayan yoğun getirme (vektör araması) ve sözcük eşleşmesine göre arayan seyrek getirme (BM25 gibi) en yaygın iki yoldur; ikisini birlikte kullanmaya hibrit getirme denir. Bu yöntemlerin kendisi Bölüm 16'da anlatıldı ([Yoğun getirme](../16-embeddings-and-vector-databases/dense-retrieval), [Seyrek getirme](../16-embeddings-and-vector-databases/sparse-retrieval), [Hibrit arama](../16-embeddings-and-vector-databases/hybrid-search)). RAG'e özgü yanları [RAG'de yoğun getirme](./dense-retrieval), [RAG'de seyrek getirme](./sparse-retrieval) ve [Hibrit getirme](./hybrid-retrieval) sayfalarında.

**3. Filtreleme.** Kullanıcının görmeye yetkisi olmayan parçalar ve üst veri koşuluna uymayanlar (yanlış tarih aralığı, yanlış ürün, eski sürüm) elenir. Filtre, en iyi sonucu aramanın içinde, aramayla birlikte uygulandığında verir ([RAG'de üst veri filtreleme](./metadata-filtering)).

**4. Birleştirme.** Birden çok arama ya da birden çok sorgu varsa, sonuç listeleri tek listede birleştirilir. Farklı aramaların puanları aynı ölçekte olmadığı için genellikle puan yerine sıra kullanan karşılıklı sıra birleştirme (**reciprocal rank fusion**, RRF) tercih edilir ([RAG'de karşılıklı sıra birleştirme](./reciprocal-rank-fusion)).

**5. Tekilleştirme.** Aynı metin birden çok belgede geçebilir (aynı paragrafın el kitabında ve politika dosyasında kopyası) ya da aynı belgeden birbirine çok benzeyen parçalar gelebilir. Tekrarları atmak, bağlamdaki yeri yeni bilgiye açar. Sonuçta aynı belgeden kaç parça kalacağı da burada sınırlanabilir (bkz. [Vektör getirme](../16-embeddings-and-vector-databases/vector-retrieval)).

**6. Yeniden sıralama.** Birleştirilmiş adaylar, soruyu ve parçayı birlikte okuyan daha doğru bir modelle yeniden puanlanır ([RAG'de yeniden sıralama](./reranking), [Çapraz kodlayıcıyla yeniden sıralama](./cross-encoder-reranking)).

**7. Kesme.** Kaç parçanın bağlama gireceğine karar verilir: sabit bir k, bir puan eşiği ya da token bütçesine göre. Bu karar getirme hattının son adımı ve [Bağlamı birleştirme](./context-assembly) adımının başlangıcıdır.

Her hatta bu yedi adımın hepsi bulunmaz. En basit RAG yalnızca bir arama ve sabit bir k kullanır (bkz. [Basit RAG](./naive-rag)). Ama bir adımı atladığınızda, onun çözdüğü sorunu da kabul etmiş olursunuz: tekilleştirme yoksa bağlamda aynı paragraf iki kez yer kaplar, yeniden sıralama yoksa ilgili parça k'nin hemen altında kalabilir.

## Python ile küçük bir getirme hattı

Aşağıdaki program, yedi adımı sekiz parçalık bir koleksiyonda çalıştırıyor ve her adımdan sonra elde kalan adayları yazdırıyor. Gerçek bir hatta arama adımında BM25 ve vektör araması olurdu. Burada iki oyuncak arama var: biri sözcükleri tam eşleşmeyle, öteki yalnızca ilk dört harfiyle karşılaştırıyor. İkincisi, Türkçenin eklerini kabaca yok saymanın bir yolu: "izinden" ile "izin" ilk dört harfte buluşur. Yeniden sıralayıcı puanları bir modelden gelmiyor, **elle yazıldı**.

```python
import re

parcalar = {
    "c1": ("izin_politikasi.md", "herkes", "Yıllık izin talepleri en az üç iş günü önce sisteme girilir."),
    "c2": ("izin_politikasi.md", "herkes", "Yıllık izin hakkı kıdeme göre yılda 20 ile 26 iş günü arasındadır."),
    "c3": ("izin_politikasi.md", "herkes", "Kullanılmayan izinden en fazla 5 gün sonraki yıla devreder."),
    "c4": ("el_kitabi.pdf", "herkes", "Yıllık izin hakkı kıdeme göre yılda 20 ile 26 iş günü arasındadır."),
    "c5": ("ik_notlari.docx", "ik", "Yönetici onayı olmadan izin süresi uzatılamaz."),
    "c6": ("masraf.md", "herkes", "Masraf talepleri ay sonuna kadar sisteme girilir."),
    "c7": ("takvim.md", "herkes", "Resmi tatiller iş günü sayılmaz ve izinden düşülmez."),
    "c8": ("uzaktan.md", "herkes", "Haftada en fazla iki gün uzaktan çalışılabilir."),
}


def sorgu_isle(soru):  # 1. sorgu işleme
    return re.findall(r"\w+", soru.replace("I", "ı").replace("İ", "i").lower())


def ara(sozcukler, donustur, n):  # 2. arama: ortak sözcük sayısına göre ilk n
    s = {donustur(w) for w in sozcukler}
    puanlar = {}
    for k, (_, _, metin) in parcalar.items():
        ortak = len(s & {donustur(w) for w in sorgu_isle(metin)})
        if ortak:
            puanlar[k] = ortak
    return sorted(puanlar, key=lambda k: -puanlar[k])[:n]


def yetki_filtresi(liste, gruplar):  # 3. filtreleme
    return [k for k in liste if parcalar[k][1] in gruplar]


def rrf(listeler, sabit=60):  # 4. birleştirme
    puan = {}
    for liste in listeler:
        for sira, k in enumerate(liste, start=1):
            puan[k] = puan.get(k, 0) + 1 / (sabit + sira)
    return sorted(puan, key=lambda k: -puan[k])


def tekillestir(liste):  # 5. aynı metni bir kez tut
    gorulen, sonuc = set(), []
    for k in liste:
        if parcalar[k][2] not in gorulen:
            gorulen.add(parcalar[k][2])
            sonuc.append(k)
    return sonuc


# 6. yeniden sıralama: puanlar bir modelden gelmiyor, ELLE YAZILDI.
yeniden_siralayici = {"c1": 0.35, "c2": 0.92, "c3": 0.61, "c7": 0.40, "c8": 0.05}

soru = "Yıllık izin hakkım kaç gün?"
sozcukler = sorgu_isle(soru)
tam = ara(sozcukler, lambda w: w, n=6)
kok = ara(sozcukler, lambda w: w[:4], n=6)
print("sorgu        :", sozcukler)
print("tam eşleşme  :", tam)
print("ilk 4 harf   :", kok)
tam, kok = yetki_filtresi(tam, {"herkes"}), yetki_filtresi(kok, {"herkes"})
print("yetkiden sonra:", tam, kok)
birlesik = rrf([tam, kok])
print("RRF          :", birlesik)
tekil = tekillestir(birlesik)
print("tekilleştirme:", tekil)
sirali = sorted(tekil, key=lambda k: -yeniden_siralayici[k])
print("yeniden sıra :", sirali)
print("bağlama giden:", sirali[:3])  # 7. kesme
```

```text
sorgu        : ['yıllık', 'izin', 'hakkım', 'kaç', 'gün']
tam eşleşme  : ['c1', 'c2', 'c4', 'c3', 'c5', 'c8']
ilk 4 harf   : ['c2', 'c4', 'c1', 'c3', 'c5', 'c7']
yetkiden sonra: ['c1', 'c2', 'c4', 'c3', 'c8'] ['c2', 'c4', 'c1', 'c3', 'c7']
RRF          : ['c2', 'c1', 'c4', 'c3', 'c8', 'c7']
tekilleştirme: ['c2', 'c1', 'c3', 'c8', 'c7']
yeniden sıra : ['c2', 'c3', 'c7', 'c1', 'c8']
bağlama giden: ['c2', 'c3', 'c7']
```

Çıktıyı adım adım okuyalım:

- **Arama.** Tam eşleşme araması "hakkım" ile "hakkı"yı, "gün" ile "günü"yü eşleştiremedi; `c2`'yi `c1` ile aynı puanda buldu ve `c7`'yi hiç bulamadı. İlk dört harf araması ise "hakk", "izin" ve "yıll" üzerinden `c2` ve `c4`'ü öne aldı ve "izinden" sözcüğü sayesinde `c7`'yi de yakaladı. İki arama farklı parçaları buldu; birleştirmenin değeri buradan gelir.
- **Filtreleme.** Kullanıcı yalnızca "herkes" grubunda. İK'ya özel `c5` iki listeden de çıktı ve her liste beş adaya indi. Bu programda filtre, okunması kolay olsun diye aramadan sonra uygulandı. Bunun bedeli, listenin kısalmasıdır: altı aday istedik, beş tane kaldı. Gerçek sistemlerde filtre aramanın içine konur, böylece arama zaten yalnızca izinli parçalar arasından k sonuç döndürür.
- **Birleştirme.** RRF iki listeyi sıralara göre birleştirdi. `c2` iki listede de üst sıralarda olduğu için birinci oldu. RRF formülü ve k = 60 sabiti [Karşılıklı sıra birleştirme](../16-embeddings-and-vector-databases/reciprocal-rank-fusion) sayfasında anlatıldı.
- **Tekilleştirme.** `c4`, `c2`'nin el kitabındaki birebir kopyasıydı ve atıldı. Atılmasaydı bağlamdaki üç yerden ikisini aynı cümle kaplayacaktı.
- **Yeniden sıralama ve kesme.** Elle yazılmış puanlara göre `c2` (izin hakkı), `c3` (devreden izin) ve `c7` (resmi tatiller izinden düşülmez) ilk üçe girdi. Soruyla "yıllık izin" sözcüklerini paylaşan ama aslında izin talebinin ne zaman girileceğini anlatan `c1` dördüncü sıraya indi ve bağlama giremedi.

Her adım bir öncekinin çıktısını aldı ve kendi işini yaptı. Bu yüzden bir adımı değiştirmek (örneğin ilk dört harf aramasını gerçek bir vektör aramasıyla değiştirmek) diğerlerine dokunmayı gerektirmez.

## Aday hunisi: her adımda kaç aday?

Getirme hattı bir huni gibi çalışır: başta çok aday, sonda az parça. Huninin genişliği iki yerde belirlenir.

**İlk aramanın getirdiği aday sayısı.** Bu sayı duyarlılığı belirler. Anthropic'in Eylül 2024 tarihli "Introducing Contextual Retrieval" yazısındaki denemede ilk getirme 150 aday getirdi, yeniden sıralayıcı bunlardan en iyi 20'sini seçti ve bu 20 parça modele verildi. Sayıyı büyütmek ilgili parçayı yakalama olasılığını artırır, ama yeniden sıralayıcının işini ve gecikmeyi de büyütür. Gecikme bütçesine göre aday sayısı seçmenin yolu Bölüm 16'daki [Yeniden sıralama](../16-embeddings-and-vector-databases/reranking) sayfasında.

**Bağlama giren parça sayısı.** Bu sayı kesinliği ve maliyeti belirler. Aynı yazıda yazarlar modele 5, 10 ve 20 parça vermeyi denedi ve bu üç seçenek arasında en iyi sonucu 20 parçanın verdiğini bildirdi. Bu bir genel kural değildir: sonuç kullandıkları modele, parça boyutuna ve verilerine bağlıdır. Daha az parça daha ucuz ve daha odaklı bir bağlam demektir; daha fazla parça, cevabın birden çok parçaya dağıldığı sorularda gerekebilir. Doğru sayıyı kendi test kümenizde birkaç değeri deneyerek bulursunuz. Parçaların bağlamda nasıl sıralanacağı ve token bütçesine nasıl sığdırılacağı [Bağlamı birleştirme](./context-assembly) ve [Bağlam sıralama](./context-ranking) sayfalarında.

::: tip Akılda tutun
Huninin ağzını (ilk aday sayısını) duyarlılığa ve gecikmeye göre, ucunu (bağlama giren parça sayısını) cevap kalitesine ve maliyete göre seçin. İki sayı da ölçülerek belirlenir, tahminle değil.
:::

## Her adımı ayrı ölçmek

Getirme hattının sonunda kötü bir liste çıktığında, hangi adımın bozduğunu bilmeniz gerekir. Bunun için her adımın çıktısını ayrı ayrı ölçün. Etiketli bir test kümesinde (her soru için hangi parçaların ilgili olduğu bilinir) şu soruları sorun:

- **Aramadan sonra:** İlgili parçalar ilk 150 aday arasında mı? (Recall@150 gibi.) Değilse sorun arama ya da sorgu işleme adımındadır; yeniden sıralama bu kaybı telafi edemez.
- **Birleştirme ve tekilleştirmeden sonra:** Birleştirme, aramalardan birinin bulduğu ilgili parçayı listenin altına itiyor mu?
- **Yeniden sıralamadan sonra:** İlgili parçalar ilk 20'de mi, ve ne kadar üstte? (nDCG@20 ya da MRR gibi.)
- **Kesmeden sonra:** Bağlama giren parçaların kaçı ilgili?

Bir adımın kazancını, o adım varken ve yokken aynı ölçüye bakarak görürsünüz. Anthropic'in yazısı bunu adım adım yaptı: ilk 20 parçada ilgili parçayı kaçırma oranı, bağlamsal gömme vektörleriyle %5,7'den %3,7'ye, bunlara bağlamsal BM25 eklenince %2,9'a, yeniden sıralama da eklenince %1,9'a düştü. Her adımın katkısı ayrı ayrı görülebiliyor. Bu ölçüler [Getirme değerlendirmesi](./retrieval-evaluation) sayfasında ayrıntılı anlatılıyor; kullanılan bağlamsal yöntemler [Bağlamsal getirme](./contextual-retrieval) sayfasında.

Ölçmek için kayıt da gerekir: her istek için hangi adımın hangi parçaları ve puanları ürettiğini saklayın. Kullanıcı kötü bir cevap bildirdiğinde, bu kayıtlarla parçanın hangi adımda kaybolduğunu doğrudan görürsünüz.

## Tuzaklar ve güvenlik

::: warning Sonradan filtreleme listeyi sessizce kısaltır
Aramayı yapıp sonra filtrelerseniz, filtre sonuçların çoğunu eleyebilir ve modele beklediğinizden çok daha az parça gider. Kullanıcının görebildiği belgeler koleksiyonun küçük bir kısmıysa liste tamamen boşalabilir ve sistem "belgelerde cevap yok" der, oysa cevap kullanıcının görebildiği bir belgededir. Filtreyi aramanın içine koyun ya da filtreden sonra hedeflenen sayıya ulaşana kadar daha fazla aday isteyin. Filtreleme yöntemleri [Üst veri filtreleme](../16-embeddings-and-vector-databases/metadata-filtering) sayfasında karşılaştırıldı.
:::

::: warning Aynı belgeden gelen parçalar bağlamı doldurur
Uzun bir belge birbirine benzeyen birçok parçaya bölündüyse, ilk k sonucun hepsi o belgeden gelebilir. Bu durumda başka belgelerdeki tamamlayıcı bilgi bağlama giremez. Belge başına parça sayısını sınırlayın ya da çeşitliliği gözeten bir seçim kullanın (MMR, bkz. [Vektör getirme](../16-embeddings-and-vector-databases/vector-retrieval)).
:::

::: danger Filtresiz kalan tek bir arama bütün filtreyi boşa çıkarır
Hibrit bir hatta vektör aramasına yetki filtresi koyup BM25 aramasını filtresiz bırakmak kolay yapılan bir hatadır, çünkü iki arama çoğu zaman farklı sistemlerde çalışır. Filtresiz arama kullanıcının göremeyeceği bir parçayı listeye sokar, birleştirme onu taşır ve parça prompt'a girer. Yetki filtresini her aramaya ayrı ayrı uygulayın ve bağlam kurulmadan önce son listedeki her parçanın erişim alanını bir kez daha kodla denetleyin. İkinci denetim, ilk filtrelerden biri unutulsa bile sızıntıyı durdurur. Konu [Çok kiracılı RAG](./multi-tenant-rag) sayfasında derinleşiyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Getirme hattı | retrieval pipeline | Sorudan sıralı parçalara uzanan adımlar dizisi. |
| Aday | candidate | İlk aramanın sonraki adımlara gönderdiği parça. |
| Duyarlılık | recall | İlgili parçaların ne kadarının bulunduğu. |
| Kesinlik | precision | Bulunan parçaların ne kadarının ilgili olduğu. |
| Karşılıklı sıra birleştirme | reciprocal rank fusion (RRF) | Listeleri puan yerine sıralara göre birleştiren yöntem. |
| Tekilleştirme | deduplication | Aynı ya da neredeyse aynı parçaları bir kez tutmak. |
| Önce filtreleme | pre-filtering | Filtreyi aramanın içinde, aramayla birlikte uygulamak. |
| Sonra filtreleme | post-filtering | Önce aramak, sonra filtreye uymayanları atmak. |
| İlk k | top-k | Bir adımın döndürdüğü en iyi k sonuç. |

## Özet

::: tip Özet
- Getirme hattı soruyu ve kullanıcıyı alır, sıralanmış birkaç parça verir. Başı duyarlılık, sonu kesinlik için çalışır.
- Adımlar: sorgu işleme, arama, filtreleme, birleştirme, tekilleştirme, yeniden sıralama ve kesme. Her adımın ayrıntısı kendi sayfasındadır.
- Bir adımın kaçırdığı parçayı sonraki adımlar geri getiremez; ilk aramanın duyarlılığı bütün hattın tavanıdır.
- Anthropic'in 2024 denemesinde 150 aday yeniden sıralanıp 20 parça modele verildi ve 5, 10, 20 arasında en iyi sonucu 20 verdi; kendi sayılarınızı ölçerek seçin.
- Her adımı ayrı ölçün ve her istekte adımların çıktısını kaydedin; böylece kötü bir cevabın hangi adımda bozulduğunu bulursunuz.
- Filtreyi aramanın içine koyun, belge başına parça sayısını sınırlayın ve yetki filtresini hibrit hattaki her aramaya ayrı ayrı uygulayın.
:::

## Kaynaklar

- [Anthropic (2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [Gao ve arkadaşları (2023): Retrieval-Augmented Generation for Large Language Models: A Survey (arXiv)](https://arxiv.org/abs/2312.10997)
- [LlamaIndex: Introduction to RAG](https://developers.llamaindex.ai/python/framework/understanding/rag/)
