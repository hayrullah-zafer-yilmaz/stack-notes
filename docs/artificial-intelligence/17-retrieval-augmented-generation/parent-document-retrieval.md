---
title: Ebeveyn belge getirme (Parent Document Retrieval)
description: Küçük parçalarla arayıp onları içeren büyük parçaları ya da belgeleri bağlama vermek; sorgu anındaki adımlar (çocuk araması, ebeveyne çevirme, tekilleştirme, puan toplama, token bütçesine sığdırma), kaç çocuk getirileceği, sığmayan ebeveyn için geri dönüş, yeniden sıralamayla birlikte kullanım, LangChain ve LlamaIndex'teki karşılıkları, ölçme, tuzaklar ve güvenlik.
---

# Ebeveyn belge getirme (Parent Document Retrieval)

Parça boyutunda iki istek birbiriyle çatışır. Arama için küçük parçalar iyidir: tek bir fikir taşıyan kısa bir metnin vektörü o fikri net temsil eder. Cevap için ise büyük parçalar iyidir: model bir cümlenin neyi kastettiğini ancak çevresini görünce anlar. Ebeveyn belge getirme ikisini birleştirir: küçük parçalarla arar, ama bağlama onları içeren büyük parçaları ya da belgelerin tamamını koyar. Bu sayfada bu yöntemin sorgu anındaki adımlarını, yani bulunan küçük parçalardan bağlama girecek büyük parçalara nasıl geçildiğini göreceksiniz.

::: info Bu konuda
- Küçük parçayla aramak, büyük parçayla cevaplamak
- Sorgu anındaki adımlar
- Çocuklardan ebeveynlere: tekilleştirme ve puan toplama
- Ebeveynleri token bütçesine sığdırmak
- Yeniden sıralamayla birlikte kullanım
- LangChain ve LlamaIndex'teki karşılıkları
- Ölçmek
- Tuzaklar ve güvenlik
:::

## Küçük parçayla aramak, büyük parçayla cevaplamak

Bir İK el kitabının hastalık izni bölümünü düşünün:

> Üç günü aşan hastalık izinlerinde doktor raporu zorunludur. Rapor, izin başladıktan sonra en geç üç iş günü içinde İK'ya teslim edilir. Teslim edilmeyen raporlar için izin günleri yıllık izinden düşülür.

Kullanıcı "Raporu kaç gün içinde teslim etmeliyim?" diye soruyor. Metni cümle cümle parçaladıysanız, ikinci cümle sorguya çok benzer ve kolayca bulunur. Ama yalnızca o cümle bağlama girerse model önemli iki bilgiyi görmez: kuralın yalnızca üç günü aşan izinler için geçerli olduğunu ve raporu teslim etmemenin sonucunu. Bölümün tamamını tek parça yaptıysanız da bu sefer aramada sorun çıkar: bölüm başka konular da içerdiği için vektörü ortalamaya kayar ve sorguya daha az benzer.

Çözüm iki tür parça kullanmaktır. Küçük parçalara çocuk (**child**), onları içeren büyük parçalara ebeveyn (**parent**) denir. İndeksleme sırasında her çocuğun hangi ebeveyne ait olduğu bir üst veri alanında saklanır. Bu bölmenin nasıl yapılacağı, çocuk ve ebeveyn boyutlarının nasıl seçileceği [Ebeveyn-çocuk parçalama](./parent-child-chunking) konusunda anlatılıyor. Bu sayfa işin öbür yarısıyla ilgileniyor: sorgu geldiğinde çocuklardan ebeveynlere nasıl geçilir?

Ebeveyn, belgenin tamamı da olabilir, belgenin bir bölümü de. Belge kısaysa (bir SSS cevabı, bir ürün açıklaması) belgenin tamamını vermek en basit yoldur. Belge uzunsa (yüz sayfalık bir yönetmelik) ebeveyn bir bölüm ya da birkaç bin token'lık bir parça olmalıdır; yoksa tek bir ebeveyn bütün bağlam bütçesini doldurur. Bütün belgeleri getirmekle parça düzeyinde getirme arasındaki genel fark [Belge getirme](./document-retrieval) konusunda.

::: tip Akılda tutun
Ebeveyn belge getirmede arama birimi ile bağlam birimi farklıdır. Küçük çocuk parçalar bulunmak için, büyük ebeveynler okunmak için vardır.
:::

## Sorgu anındaki adımlar

Sorgu geldiğinde ebeveyn belge getirme beş adımda çalışır:

1. **Çocukları aramak.** Sorgu, yalnızca çocuk parçaların vektörlerini içeren indekste aranır ve ilk k çocuk alınır.
2. **Ebeveyne çevirmek.** Her çocuğun üst verisindeki ebeveyn kimliği okunur.
3. **Tekilleştirmek ve puanlamak.** Aynı ebeveynden birden çok çocuk gelmiş olabilir. Her ebeveyn bir kez alınır ve çocuklarının puanlarından bir ebeveyn puanı hesaplanır.
4. **Ebeveynleri getirmek.** Ebeveyn metinleri bir belge deposundan (**docstore**) kimlikleriyle okunur. Ebeveynlerin kendileri vektör indeksinde olmak zorunda değildir; anahtar-değer deposu yeterlidir.
5. **Bütçeye sığdırmak.** Ebeveynler puan sırasıyla bağlama eklenir. Bütçeyi aşan bir ebeveyn ya atlanır ya da onun yerine yalnızca bulunan çocukları konur.

<RagParentDocumentFlowDiagram />

Bu adımların çoğu [Bağlamı birleştirme](./context-assembly) konusunda anlatılan işlerin özel bir halidir: tekilleştirme, sıralama ve token bütçesi. Farkı, tekilleştirmenin çocuk düzeyinde değil **ebeveyn** düzeyinde yapılmasıdır ve bir çocuğun "yerine" daha büyük bir metnin konmasıdır.

## Çocuklardan ebeveynlere: tekilleştirme ve puan toplama

Aşağıdaki program çocuk indeksinin döndürdüğü ilk sekiz sonucu ebeveynlere çeviriyor. Çocukların puanları bir modelden gelmiyor, **elle yazıldı**. `cocuk_sayisi`, her ebeveynin indekste toplam kaç çocuğu olduğunu tutuyor. Ebeveyn puanı için iki yol deniyoruz:

- **en yüksek:** Ebeveynin puanı, en iyi çocuğunun puanıdır. "Bu ebeveynin içinde sorguya çok iyi uyan bir yer var" demektir.
- **toplam:** Ebeveynin puanı, getirilen bütün çocuklarının puanlarının toplamıdır. "Bu ebeveynin birçok yeri sorguyla ilgili" demektir.

```python
from collections import defaultdict

# Çocuk indeksinin döndürdüğü ilk 8 sonuç: (çocuk, ebeveyn, puan). Puanlar ELLE YAZILDI.
cocuk_sonuclari = [
    ("c3", "P1", 0.82), ("c7", "P2", 0.80), ("c4", "P1", 0.78), ("c9", "P3", 0.74),
    ("c5", "P1", 0.70), ("c11", "P4", 0.69), ("c8", "P2", 0.66), ("c12", "P4", 0.60),
]
cocuk_sayisi = {"P1": 6, "P2": 4, "P3": 3, "P4": 5}


def ebeveynlere_cevir(sonuclar, toplama):
    puanlar = defaultdict(list)
    for cocuk, ebeveyn, puan in sonuclar:
        puanlar[ebeveyn].append(puan)
    if toplama == "en yüksek":
        degerler = {e: max(p) for e, p in puanlar.items()}
    else:
        degerler = {e: sum(p) for e, p in puanlar.items()}
    return sorted(degerler.items(), key=lambda x: x[1], reverse=True), puanlar


for k in (4, 8):
    sirali, puanlar = ebeveynlere_cevir(cocuk_sonuclari[:k], "en yüksek")
    print(f"k={k} çocuk -> {len(sirali)} ebeveyn")
    for toplama in ("en yüksek", "toplam"):
        sirali, _ = ebeveynlere_cevir(cocuk_sonuclari[:k], toplama)
        print(f"  {toplama:9}:", [(e, round(p, 2)) for e, p in sirali])
    print("  oran     :", {e: f"{len(p)}/{cocuk_sayisi[e]}" for e, p in puanlar.items()})
```

```text
k=4 çocuk -> 3 ebeveyn
  en yüksek: [('P1', 0.82), ('P2', 0.8), ('P3', 0.74)]
  toplam   : [('P1', 1.6), ('P2', 0.8), ('P3', 0.74)]
  oran     : {'P1': '2/6', 'P2': '1/4', 'P3': '1/3'}
k=8 çocuk -> 4 ebeveyn
  en yüksek: [('P1', 0.82), ('P2', 0.8), ('P3', 0.74), ('P4', 0.69)]
  toplam   : [('P1', 2.3), ('P2', 1.46), ('P4', 1.29), ('P3', 0.74)]
  oran     : {'P1': '3/6', 'P2': '2/4', 'P3': '1/3', 'P4': '2/5'}
```

`defaultdict(list)` olmayan bir anahtar istendiğinde boş bir liste oluşturan bir sözlüktür; her ebeveynin çocuk puanlarını ayrı bir listede topluyoruz. Tekilleştirme bu sözlüğün kendisidir: P1'den üç çocuk gelse de P1 sözlükte tek bir anahtardır.

Çıktıdan üç şey okunuyor:

**k çocuk, k ebeveyn demek değildir.** Dört çocuk üç ebeveyne, sekiz çocuk dört ebeveyne indi. Çocuklar aynı bölümün komşu cümleleri olduğunda bu sık olur: ilgili bölümün birçok cümlesi sorguya benzer. Bağlama dört ebeveyn koymak istiyorsanız çocuk indeksinden dörtten çok daha fazla sonuç istemeniz gerekir. Kaç tane gerektiği verinize bağlıdır; ilk birkaç denemede çocuk sayısını hedef ebeveyn sayısının birkaç katı seçip ebeveyn sayısını ölçün.

**Puan toplama yolu sıralamayı değiştirir.** k = 8 için "en yüksek" sıralaması P3'ü P4'ün önüne koydu, çünkü P3'ün tek çocuğu (0,74) P4'ün en iyi çocuğundan (0,69) iyi. "Toplam" sıralaması ise P4'ü öne aldı, çünkü P4'ten iki çocuk geldi. Toplam, çok çocuğu olan büyük ebeveynleri kayırır; en yüksek ise tek bir çok iyi eşleşmeyi kayırır. Hangisinin doğru olduğu soru türüne bağlıdır ve ölçerek seçilir. Ortalama almak da bir seçenektir; aşağıda LlamaIndex'in bunu kullandığını göreceksiniz.

**Oran, ebeveynin ne kadarının bulunduğunu söyler.** P1'in altı çocuğundan üçü, P2'nin dört çocuğundan ikisi getirildi. Bir ebeveynin çocuklarının çoğu bulunduysa, ebeveynin tamamını vermek mantıklıdır: zaten büyük kısmı bağlama girecektir. Yalnızca biri bulunduysa, ebeveynin geri kalanı sorguyla ilgisiz olabilir.

::: tip Akılda tutun
Çocuk indeksinden hedeflediğiniz ebeveyn sayısından çok daha fazla sonuç isteyin; tekilleştirmeden sonra sayı düşer. Ebeveyn puanını nasıl hesapladığınız (en yüksek, toplam, ortalama) sıralamayı değiştirir.
:::

## Ebeveynleri token bütçesine sığdırmak

Ebeveynler büyüktür. Dört ebeveyn, bağlam penceresinin ve maliyetin kaldıramayacağı kadar uzun olabilir. Bu yüzden son adım, ebeveynleri bir token bütçesine sığdırmaktır. Aşağıdaki kod önceki programın devamıdır. Ebeveynleri "en yüksek" puan sırasıyla dolaşıyor ve her birini bütçeye eklemeye çalışıyor. Bir ebeveyn sığmazsa onun yerine yalnızca getirilen çocuklarını ekliyor; onlar da sığmazsa ebeveyni atlıyor. Token sayıları bir token'laştırıcıdan gelmiyor, **elle yazıldı**. Çıktı yalnızca yeni satırları gösteriyor.

```python
# Önceki programın devamı. Token sayıları ELLE YAZILDI.
ebeveyn_token = {"P1": 900, "P2": 450, "P3": 600, "P4": 1200}
cocuk_token = {"c3": 120, "c4": 110, "c5": 100, "c7": 90, "c8": 95, "c9": 80, "c11": 85, "c12": 70}


def butceye_sigdir(sonuclar, butce):
    sirali, _ = ebeveynlere_cevir(sonuclar, "en yüksek")
    baglam, kullanilan = [], 0
    for ebeveyn, _ in sirali:
        if kullanilan + ebeveyn_token[ebeveyn] <= butce:
            baglam.append(ebeveyn)
            kullanilan += ebeveyn_token[ebeveyn]
            print(f"{ebeveyn}: ebeveyn eklendi   ({ebeveyn_token[ebeveyn]:4} token, toplam {kullanilan})")
            continue
        cocuklar = [c for c, e, _ in sonuclar if e == ebeveyn]
        maliyet = sum(cocuk_token[c] for c in cocuklar)
        if kullanilan + maliyet <= butce:
            baglam.extend(cocuklar)
            kullanilan += maliyet
            print(f"{ebeveyn}: sığmadı, çocuklar {cocuklar} eklendi ({maliyet:4} token, toplam {kullanilan})")
        else:
            print(f"{ebeveyn}: sığmadı, atlandı")
    return baglam, kullanilan


baglam, kullanilan = butceye_sigdir(cocuk_sonuclari, butce=1600)
print("bağlam:", baglam, "| kullanılan:", kullanilan, "/ 1600")
```

```text
P1: ebeveyn eklendi   ( 900 token, toplam 900)
P2: ebeveyn eklendi   ( 450 token, toplam 1350)
P3: sığmadı, çocuklar ['c9'] eklendi (  80 token, toplam 1430)
P4: sığmadı, çocuklar ['c11', 'c12'] eklendi ( 155 token, toplam 1585)
bağlam: ['P1', 'P2', 'c9', 'c11', 'c12'] | kullanılan: 1585 / 1600
```

P1 ve P2 tam olarak sığdı ve 1350 token kullandı. P3 600 token'lık; eklense toplam 1950 olurdu. Kod onun yerine P3'ün tek bulunan çocuğu c9'u (80 token) ekledi. P4 de sığmadı; iki çocuğu c11 ve c12 (toplam 155 token) eklendi. Sonuçta bağlam 1600'lük bütçenin 1585'ini kullanıyor ve dört ebeveynin hiçbiri tamamen dışarıda kalmadı.

<RagParentDocumentBudgetDiagram />

Bu "sığmazsa çocuğa dön" kuralı, iki uç arasında bir yol açar: yalnızca ebeveyn kullanmak bütçeyi birkaç büyük metne harcar, yalnızca çocuk kullanmak ise bağlamı kaybettirir. Çocuğun kendisi yerine çocuğun çevresindeki birkaç cümleyi (bir önceki ve bir sonraki çocuğu) vermek de sık kullanılan bir ara yoldur. Bunun için çocukların ebeveyn içindeki sırasını da üst veride tutmanız gerekir.

Bağlamın içindeki **sıra** da önemlidir. Uzun bağlamlarda modeller ortadaki bilgiyi daha az kullanabilir ([Ortada kaybolma sorunu](./lost-in-the-middle)). Ebeveynler büyük olduğu için bağlam hızla uzar; en yüksek puanlı ebeveyni başa koymak ve bağlamı gereğinden uzun tutmamak bu yüzden daha da önemlidir.

::: tip Akılda tutun
Ebeveynleri puan sırasıyla bir token bütçesine ekleyin. Sığmayan bir ebeveyni tamamen atmak yerine onun bulunan çocuklarını ya da çocukların çevresini koyun.
:::

## Yeniden sıralamayla birlikte kullanım

Hatta bir yeniden sıralayıcı varsa, hangi düzeyde çalışacağına karar vermek gerekir ([RAG'de yeniden sıralama](./reranking)).

- **Çocukları yeniden sıralamak.** Çocuklar kısa olduğu için yeniden sıralayıcının girdi sınırına rahatça sığar ve her çift hızlı puanlanır. Yeniden sıralanmış çocuklar sonra ebeveynlere çevrilir. Çoğu durumda iyi bir başlangıçtır.
- **Ebeveynleri yeniden sıralamak.** Yeniden sıralayıcı bağlama girecek metnin tamamını görür ve "bu ebeveyn sorunun cevabını içeriyor mu?" sorusunu daha iyi cevaplayabilir. Ama ebeveynler yeniden sıralayıcının girdi sınırını aşabilir; aşan kısım kesilir ve ilgili yer kesilen kısımdaysa puan düşer ([Çapraz kodlayıcıyla yeniden sıralama](./cross-encoder-reranking)).

İki yolu da deneyebilirsiniz, ama karşılaştırmayı aynı token bütçesiyle yapın: yalnızca sıralama değişmeli, bağlama giren metin miktarı değil.

## LangChain ve LlamaIndex'teki karşılıkları

**LangChain.** `langchain-classic` 1.1.0 (Kasım 2026) paketindeki `ParentDocumentRetriever` sınıfı bu yöntemin hazır halidir. Sınıfın belgelerindeki örnek, ebeveynler için 2000 karakterlik, çocuklar için 400 karakterlik birer metin bölücü, çocuklar için bir vektör deposu ve ebeveynler için bir belge deposu kullanır. Aşağıdaki kod o örneğe dayanıyor ve burada çalıştırılmadı; `vektor_deposu`, sizin seçtiğiniz bir LangChain vektör deposudur.

```python
from langchain_classic.retrievers import ParentDocumentRetriever
from langchain_classic.storage import InMemoryStore
from langchain_text_splitters import RecursiveCharacterTextSplitter

getirici = ParentDocumentRetriever(
    vectorstore=vektor_deposu,
    docstore=InMemoryStore(),
    child_splitter=RecursiveCharacterTextSplitter(chunk_size=400),
    parent_splitter=RecursiveCharacterTextSplitter(chunk_size=2000),
)
getirici.add_documents(belgeler)
ebeveynler = getirici.invoke("Raporu kaç gün içinde teslim etmeliyim?")
```

Kaynak koda göre sınıf, çocuk aramasının sonuçlarını sırayla dolaşır, her ebeveyn kimliğini **ilk görüldüğü sırada** bir kez listeye ekler ve bu ebeveynleri belge deposundan okur. Yani ebeveyn puanı, yukarıdaki "en yüksek" kuralıyla aynı sırayı verir. Dönen ebeveyn sayısı, çocuk aramasının `k` değerinden küçük olabilir ve sınıf bir token bütçesi uygulamaz; bütçeyi sizin hattınızın sonraki adımı uygulamalıdır. `parent_splitter` verilmezse ebeveyn, belgenin tamamıdır.

**LlamaIndex.** `llama-index-core` 0.14.26'daki `AutoMergingRetriever` farklı bir kural kullanır. Kaynak koduna göre bir ebeveynin getirilen çocuklarının oranı `simple_ratio_thresh` eşiğini (varsayılan 0,5) **aştığında**, o çocuklar silinir ve yerlerine ebeveyn konur; ebeveynin puanı, getirilen çocuklarının puanlarının ortalamasıdır. Oran eşiği aşmazsa çocuklar oldukları gibi kalır. Yukarıdaki örnekte P1'in oranı 3/6 ve P2'nin oranı 2/4, yani tam 0,5'tir; eşik aşılmadığı için bu kuralla hiçbir ebeveyn birleştirilmezdi. Bu yaklaşım, "ebeveynin çoğu zaten bulunduysa tamamını ver" fikrinin doğrudan uygulamasıdır.

## Ölçmek

Ebeveyn belge getirme hem getirmeyi hem üretimi etkiler; ikisini ayrı ölçün.

- **Getirme.** İlgili bilginin bağlama giren metinde olup olmadığını ölçün. Etiketleri çocuk düzeyinde tutuyorsanız, "ilgili çocuk ya kendisi ya da ebeveyni bağlamda mı?" diye sorun ([Getirme değerlendirmesi](./retrieval-evaluation)).
- **Bağlam boyutu.** Sorgu başına bağlama giren token sayısını kaydedin. Ebeveynler kaliteyi artırırken maliyeti ve gecikmeyi de artırır.
- **Cevap.** Cevabın bağlamla desteklenip desteklenmediğini ([Dayanaklılık ve sadakat değerlendirmesi](./faithfulness-evaluation)) ve eksiksiz olup olmadığını ölçün. Ebeveynin asıl kazancı, yukarıdaki rapor örneğinde olduğu gibi, cevabın koşulları ve istisnaları da içermesidir.

Karşılaştırmayı en az üç düzenle yapın: yalnızca çocuk, yalnızca ebeveyn ve "sığmazsa çocuğa dön". Aynı token bütçesini kullanın; yoksa daha uzun bağlam her zaman kazanıyormuş gibi görünür.

::: warning Ebeveynler bütçeyi tek başına doldurabilir
Belgenin tamamı ebeveyn olarak seçildiyse ve belgeler uzunsa, ilk ebeveyn bütün bütçeyi kullanır ve ikinci bir kaynağa yer kalmaz. Model tek bir belgeye bağlı kalır; cevap başka bir belgedeyse bulunamaz. Uzun belgelerde ebeveyni bölüm düzeyinde tutun ve ebeveyn boyutuna bir üst sınır koyun.
:::

::: warning Aynı metin iki kez girmesin
Bir ebeveyni ve onun bir çocuğunu aynı bağlama koymak, aynı cümleyi iki kez göstermek demektir. Bu hem token harcar hem de modelin o cümleye fazla ağırlık vermesine yol açabilir. Bir ebeveyn bağlama girdiyse, onun çocuklarını bağlamdan çıkarın. Farklı ebeveynler örtüşüyorsa (aynı metni paylaşan bölümler gibi) tekilleştirmeyi metin düzeyinde de yapın.
:::

::: warning Atıf hangi metne yapılacak?
Model cevabı ebeveynin herhangi bir yerinden alabilir, yalnızca bulunan çocuktan değil. Atıfları çocuk parçaya bağlarsanız, kullanıcı tıkladığında cevabın dayandığı cümleyi göremeyebilir. Atıfı ebeveyne ya da modelin gerçekten kullandığı cümleye bağlayın ([Kaynak gösterme](./source-attribution)).
:::

::: danger Ebeveyn, çocuğun yetkisini aşabilir
Belge düzeyinde değil bölüm ya da parça düzeyinde yetki kullanıyorsanız, bir çocuğu görmeye yetkili olan kullanıcı, o çocuğun ebeveynindeki başka bir bölümü görmeye yetkili olmayabilir. Yetki filtresi yalnızca çocuk aramasına uygulanır ve ebeveyn depodan kontrolsüz okunursa, ebeveynle birlikte yetkisiz metin de bağlama girer ve model onu cevaba taşıyabilir. Bunu iki yolla önleyin. İndeksleme sırasında ebeveyn sınırlarını hiçbir zaman yetki sınırlarının üstünden geçirmeyin: farklı yetkideki bölümler farklı ebeveynlerde olsun. Sorgu sırasında da ebeveyni okurken kullanıcının yetkisini oturumdan alıp yeniden kontrol edin. İkinci kontrol, birinci kuralı ihlal eden bir indeksleme hatasına karşı sizi korur ([RAG'de üst veri filtreleme](./metadata-filtering)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Ebeveyn belge getirme | Parent document retrieval | Küçük parçalarla arayıp onları içeren büyük metni bağlama vermek. |
| Çocuk parça | Child chunk | Aramada kullanılan küçük parça. |
| Ebeveyn | Parent | Çocukları içeren büyük parça ya da belgenin tamamı. |
| Belge deposu | Docstore | Ebeveyn metinlerini kimlikleriyle saklayan anahtar-değer deposu. |
| Tekilleştirme | Deduplication | Aynı ebeveyni bağlama bir kez almak. |
| Puan toplama | Score aggregation | Çocuk puanlarından bir ebeveyn puanı hesaplamak (en yüksek, toplam, ortalama). |
| Token bütçesi | Token budget | Bağlama ayrılan en fazla token sayısı. |
| Otomatik birleştirme | Auto-merging | Çocuklarının çoğu bulunan ebeveyni çocuklarının yerine koymak (LlamaIndex). |

## Özet

::: tip Özet
- Ebeveyn belge getirme küçük çocuk parçalarla arar, bağlama onları içeren büyük ebeveynleri koyar. Bölme işi indeksleme sırasında yapılır; bu sayfa sorgu anındaki adımları anlattı.
- Adımlar: çocukları aramak, ebeveyn kimliğine çevirmek, tekilleştirip puanlamak, ebeveynleri depodan okumak ve token bütçesine sığdırmak.
- k çocuk, k ebeveyn demek değildir; hedeflenenden daha fazla çocuk isteyin. Ebeveyn puanını en yüksek, toplam ya da ortalama ile hesaplamak sıralamayı değiştirir.
- Bütçeye sığmayan ebeveynin yerine onun bulunan çocuklarını ya da çocukların çevresini koyun; ebeveyn ile çocuğunu aynı bağlama koymayın.
- LangChain'in `ParentDocumentRetriever` sınıfı ebeveynleri ilk görülme sırasıyla tekilleştirir ve bütçe uygulamaz; LlamaIndex'in `AutoMergingRetriever` sınıfı, çocuklarının yarısından fazlası bulunan ebeveyni çocukların yerine koyar.
- Bölüm düzeyinde yetki varsa ebeveynleri yetki sınırlarına göre bölün ve ebeveyni okurken yetkiyi yeniden kontrol edin.
:::

## Kaynaklar

- [LangChain kaynak kodu: ParentDocumentRetriever (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/parent_document_retriever.py)
- [LangChain kaynak kodu: MultiVectorRetriever (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/retrievers/multi_vector.py)
- [LlamaIndex kaynak kodu: AutoMergingRetriever (GitHub)](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/retrievers/auto_merging_retriever.py)
