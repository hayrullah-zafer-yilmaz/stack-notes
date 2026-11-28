---
title: Gelişmiş RAG (Advanced RAG)
description: Gao ve arkadaşlarının RAG sınıflandırmasında gelişmiş RAG, getirme öncesinde indeksi ve sorguyu iyileştirmek, getirme sonrasında yeniden sıralama, eşik, sıkıştırma ve sıralama, basit RAG örneğinin aynı beş soruyla standart kütüphanede gelişmiş hatta dönüştürülmesi, önce ve sonra karşılaştırması, elle seçilen eşiğin kırılganlığı, her adımın bedeli, zincir yapısının sınırı ve modüler, uyarlanabilir, düzeltici, kendini değerlendiren ve ajan tabanlı RAG'e geçiş, tuzaklar ve yetki filtresinin modele bırakılmaması.
---

# Gelişmiş RAG (Advanced RAG)

[Basit RAG](./naive-rag) üç adımdan oluşan bir zincirdir: indeksle, getir, üret. Gelişmiş RAG aynı zinciri korur, ama getirmeden önce indeksi ve sorguyu, getirmeden sonra da modele verilecek bağlamı iyileştiren adımlar ekler. Bu sayfada bu adımların neler olduğunu, Basit RAG sayfasındaki örneğin aynı beş soruyla gelişmiş bir hatta nasıl dönüştüğünü, her adımın neye mal olduğunu ve gelişmiş RAG'in nerede yetersiz kaldığını göreceksiniz.

::: info Bu konuda
- Basit RAG'den gelişmiş RAG'e
- Getirme öncesi: indeksi iyileştirmek
- Getirme öncesi: sorguyu iyileştirmek
- Getirme sonrası: yeniden sıralama, eşik, sıkıştırma, sıra
- Python ile aynı beş soruyu yeniden çözmek
- Her adımın bedeli
- Gelişmiş RAG'in sınırı: hala bir zincir
- Tuzaklar ve güvenlik
:::

## Basit RAG'den gelişmiş RAG'e

"Gelişmiş RAG" adı da Gao ve arkadaşlarının "Retrieval-Augmented Generation for Large Language Models: A Survey" derlemesinden gelir (arXiv, Aralık 2023, son sürüm Mart 2024). Derleme gelişmiş RAG'i, basit RAG'in sınırlarını aşmak için belirli iyileştirmeler getiren paradigma olarak tanımlar. Odak noktası getirmenin kalitesidir ve bunun için iki grup strateji kullanılır: getirme öncesi (**pre-retrieval**) ve getirme sonrası (**post-retrieval**). İndeksleme sorunları için derleme üç yöntem sayar: kayan pencere (**sliding window**), daha ince parçalama ve üst veri (**metadata**) eklemek.

<RagAdvancedRagStagesDiagram />

Gelişmiş RAG yeni bir mimari değil, basit RAG'in başarısızlıklarına verilen cevapların toplamıdır. Basit RAG sayfasındaki dört başarısızlığın her biri bu adımlardan birine karşılık gelir: eş anlamlı sözcük sorgu iyileştirmeye, bölünen parça ve eski sürüm indeks iyileştirmeye, cevapsız soruda uydurma ise getirme sonrası eşiğe.

## Getirme öncesi: indeksi iyileştirmek

Derlemeye göre getirme öncesinde ilk odak, indeksin yapısıdır. Derleme beş strateji sayar: verinin ayrıntı düzeyini (**granularity**) iyileştirmek, indeks yapısını iyileştirmek, üst veri eklemek, hizalamayı iyileştirmek ve karma getirme (**mixed retrieval**). Aşağıdaki tablo bu stratejilerden bu bölümde ayrı sayfası olanları gösteriyor; parçaya bağlam ekleme satırı derlemede bu adla geçmez, aynı amaca hizmet ettiği için eklendi:

| Strateji | Ne yapar? | Bu bölümdeki sayfa |
| --- | --- | --- |
| Parça boyu ve sınırları | Parçaları cümle, paragraf ya da başlık sınırlarında keser; bilginin ikiye bölünmesini azaltır. | [Parça boyutu](./chunk-size), [Cümle tabanlı parçalama](./sentence-based-chunking), [Parça örtüşmesi](./chunk-overlap) |
| Küçükle bul, büyüğü ver | Küçük parçalarla arar, modele çevresindeki büyük parçayı verir. Derleme bunu Small2Big adıyla anar: arama birimi cümle, modele verilen bağlam ise çevresindeki cümlelerdir. | [Ebeveyn belge getirme](./parent-document-retrieval), [Ebeveyn-çocuk parçalama](./parent-child-chunking) |
| Üst veri | Sayfa numarası, dosya adı, yazar, kategori ve zaman damgası gibi bilgileri parçaya ekler; aramayı bunlarla filtrelemeyi sağlar. | [Belge üst verisi](./document-metadata), [RAG'de üst veri filtreleme](./metadata-filtering), [Belge sürümleme](./document-versioning) |
| İndeks yapısı | Belgeleri özet ve ayrıntı katmanlarına ya da bir bilgi grafına göre düzenler. | [Hiyerarşik parçalama](./hierarchical-chunking), [Graf tabanlı getirme](./graph-based-retrieval) |
| Parçaya bağlam eklemek | Her parçanın başına, belgenin neresinden geldiğini anlatan kısa bir metin ekler. | [Bağlamsal parçalama](./contextual-chunking), [Bağlamsal getirme](./contextual-retrieval) |
| Karma getirme | Anahtar sözcük aramasını ve anlamsal aramayı birlikte kullanır. | [Hibrit getirme](./hybrid-retrieval) |

## Getirme öncesi: sorguyu iyileştirmek

İkinci odak, kullanıcının sorusudur. Kullanıcılar soruyu belgelerin diliyle sormaz; soru belirsiz, eksik ya da birden çok soruyu bir arada içeren bir cümle olabilir. Derleme sorgu iyileştirmeyi üç grupta anlatır:

- **Sorgu genişletme (query expansion).** Tek sorudan birden çok sorgu üretmek ya da soruyu alt sorulara bölmek ([Çoklu sorguyla getirme](./multi-query-retrieval), [Sorgu genişletme](./query-expansion), [Sorguyu alt sorulara bölme](./query-decomposition)).
- **Sorgu dönüştürme (query transformation).** Soruyu getirmeye daha uygun bir biçimde yeniden yazmak, soruya varsayımsal bir cevap üretip onunla aramak ya da sorudan daha genel bir soru türetmek ([Sorguyu yeniden yazma](./query-rewriting), [HyDE](./hyde)).
- **Sorgu yönlendirme (query routing).** Soruyu içeriğine göre doğru indekse ya da hatta göndermek ([Sorgu yönlendirme](./query-routing), [Kendi sorgusunu kuran getirme](./self-query-retrieval)).

Yönlendirme, gelişmiş RAG'in sınırında durur: soruya göre farklı bir yol seçmek, zincirin artık tek bir yol olmadığı anlamına gelir. Bu fikrin devamı [Modüler RAG](./modular-rag) sayfasında.

## Getirme sonrası: yeniden sıralama, eşik, sıkıştırma, sıra

Derlemeye göre ilgili bağlam getirildikten sonra onu soruyla etkili biçimde birleştirmek gerekir. Bütün ilgili belgeleri doğrudan modele vermek bilgi yüküne yol açabilir: önemli ayrıntılar ilgisiz içeriğin arasında kaybolur. Derlemenin saydığı iki ana yöntem şunlardır:

- **Yeniden sıralama (reranking).** Getirilen parçaları daha güçlü bir modelle yeniden puanlamak ve en ilgilileri seçmek. Derleme bu adımın en ilgili içeriği prompt'un kenarlarına taşıyabileceğini de belirtir ve LlamaIndex, LangChain ve Haystack gibi çerçevelerde uygulandığını söyler ([RAG'de yeniden sıralama](./reranking), [Çapraz kodlayıcıyla yeniden sıralama](./cross-encoder-reranking), [ColBERT geç etkileşim modeli](./colbert)).
- **Bağlamı sıkıştırma (context compression).** Parçalardan soruyla ilgisiz cümleleri ya da token'ları atarak bağlamı kısaltmak ([Getirilen bağlamı sıkıştırma](./retrieval-compression)).

Bu sayfadaki örnek bunlara, derlemenin bu bölümde ayrıca saymadığı ama basit RAG'in dördüncü başarısızlığını düzelten bir adım ekliyor: **eşik ve çekimser kalma**. Yeniden sıralayıcının puanı bir eşiğin altında kalan parçalar atılır; hiçbiri kalmazsa model hiç çağrılmaz ve sistem "belgelerde yok" der. Birden çok sorgudan ya da getiriciden gelen listeleri birleştirmek [RAG'de karşılıklı sıra birleştirme](./reciprocal-rank-fusion), seçilen parçaları bağlamda hangi sırayla dizeceğiniz [Ortada kaybolma sorunu](./lost-in-the-middle) ve [Bağlam sıralama](./context-ranking) sayfalarında.

## Python ile aynı beş soruyu yeniden çözmek

[Basit RAG](./naive-rag) sayfasındaki program beş sorudan yalnızca birini doğru cevaplamıştı. Aşağıdaki kod aynı belgeleri, aynı `vektor`, `kosinus`, `prompt_kur` ve `sahte_llm` fonksiyonlarını kullanıyor ve hattın önüne ve arkasına dört adım ekliyor. Çalıştırmak için Basit RAG sayfasındaki programın sonundaki `for soru in SORULAR:` döngüsünü silin ve yerine bu kodu ekleyin.

İki bileşen sahtedir: `sahte_yeniden_yazici` bir LLM'in sorguyu yeniden yazmasını bir eş anlamlılar sözlüğüyle taklit ediyor, `sahte_yeniden_siralayici` da gerçek bir çapraz kodlayıcı değil, sorudaki sözcüklerin parçada geçme oranını döndürüyor.

```python
# --- Gelişmiş RAG: aynı hattın önüne ve arkasına eklenen adımlar ---

UST_VERI = {"izin-2024": {"gecerli": False}}  # yürürlükten kalkan belge; diğerleri geçerli
ES_ANLAMLILAR = {"düğün": ["evlenen", "evlilik"]}
DURAK = {"kaç", "için", "ne", "mi"}
K_GENIS, N_BAGLAM, ESIK = 4, 2, 0.6


# Getirme öncesi 1: cümle tabanlı parçalama ve üst veri.
def gelismis_indeksle(belgeler):
    indeks = []
    for belge_id, metin in belgeler.items():
        ust = UST_VERI.get(belge_id, {"gecerli": True})
        for i, cumle in enumerate(re.split(r"(?<=\.)\s+", metin)):
            indeks.append({"id": f"{belge_id}#{i}", "metin": cumle, "vektor": vektor(cumle), **ust})
    return indeks


# Getirme öncesi 2: sorguyu yeniden yazmak.
def sahte_yeniden_yazici(soru):
    # Sahte: bir LLM'in yeniden yazmasını eş anlamlılar sözlüğüyle taklit eder.
    ekler = [e for sozcuk, liste in ES_ANLAMLILAR.items() if sozcuk in soru.lower() for e in liste]
    return " ".join([soru] + ekler)


# Getirme sonrası: yeniden sıralama ve eşik.
def sahte_yeniden_siralayici(soru, parca):
    # Sahte: gerçek bir çapraz kodlayıcı değil. Orijinal sorunun içerik sözcüklerinden
    # kaçının parçada (eş anlamlılarıyla birlikte) geçtiğinin oranını döndürür.
    parca_s = sozcukler(parca["metin"])
    icerik = [s for s in re.findall(r"\w+", soru.lower()) if s not in DURAK]
    kapsanan = 0
    for s in icerik:
        adaylar = sozcukler(" ".join([s] + ES_ANLAMLILAR.get(s[:5], [])))
        kapsanan += any(t.startswith(a) for t in parca_s for a in adaylar)
    return kapsanan / len(icerik)


def gelismis_rag(indeks, soru):
    sorgu = sahte_yeniden_yazici(soru)
    sv = vektor(sorgu)
    adaylar = [p for p in indeks if p["gecerli"]]  # üst veri filtresi aramadan önce
    adaylar = sorted(adaylar, key=lambda p: kosinus(sv, p["vektor"]), reverse=True)[:K_GENIS]
    puanli = sorted(((sahte_yeniden_siralayici(soru, p), p) for p in adaylar), key=lambda x: x[0], reverse=True)
    secilen = [p for puan, p in puanli if puan >= ESIK][:N_BAGLAM]
    if not secilen:
        return [], "Belgelerde bu sorunun cevabı yok."
    return [p["id"] for p in secilen], sahte_llm(prompt_kur(secilen, soru))


g_indeks = gelismis_indeksle(BELGELER)
for soru in SORULAR:
    _, basit = basit_rag(indeks, soru)
    idler, gelismis = gelismis_rag(g_indeks, soru)
    print(soru)
    print("  basit   :", basit)
    print("  gelişmiş:", gelismis, idler)
```

```text
Uzaktan çalışma haftada kaç gün?
  basit   : Uzaktan çalışma haftada 2 gündür.
  gelişmiş: Uzaktan çalışma haftada 2 gündür. ['yan-haklar#1']
Düğünüm için kaç gün izin alırım?
  basit   : Yıllık izin devri: 2026 itibarıyla kullanılmayan izinden en fazla 10 gün sonraki yıla aktarılır.
  gelişmiş: Evlenen çalışana 3 iş günü ücretli izin verilir. ['ozel-izin#0']
Doğum izni kaç hafta?
  basit   : Genellikle 16 haftadır. (uydurma)
  gelişmiş: Doğum izni şirketimizde yasal sürenin üstünde uygulanır ve kadın çalışana doğumdan önce ve sonra olmak üzere toplam 18 hafta ücretli izin verilir. ['dogum-izni#0', 'ozel-izin#1']
Kullanılmayan yıllık izin kaç gün devredilir?
  basit   : Yıllık izin devri: kullanılmayan yıllık izinden en fazla 5 gün sonraki yıla devredilir.
  gelişmiş: Yıllık izin devri: 2026 itibarıyla kullanılmayan izinden en fazla 10 gün sonraki yıla aktarılır. ['izin-2026#0']
Yemek kartına ayda kaç TL yüklenir?
  basit   : Ayda 3.000 TL yüklenir. (uydurma)
  gelişmiş: Belgelerde bu sorunun cevabı yok. []
```

Dört adımın her biri bir başarısızlığı düzeltti:

- **`gelismis_indeksle`** belgeleri sabit 15 sözcüklük parçalar yerine cümlelere bölüyor (`re.split(r"(?<=\.)\s+", metin)`: noktadan sonraki boşluklardan böl). Doğum izni cümlesi artık tek parça ve "18 hafta" bilgisi soruyla aynı parçada. Ayrıca her parçaya belgesinin `gecerli` üst verisini kopyalıyor; `**ust` sözlüğün alanlarını parçanın sözlüğüne açıyor.
- **`sahte_yeniden_yazici`** sorgu "düğün" içeriyorsa sonuna "evlenen evlilik" ekliyor. Artık vektör araması evlilik iznini içeren parçayı da buluyor.
- **`gelismis_rag`'deki filtre** (`p["gecerli"]`) yürürlükten kalkmış 2024 politikasını, benzerlik hesaplanmadan önce aday listesinden çıkarıyor. Benzerlik puanı ne kadar yüksek olursa olsun eski kural artık getirilemez.
- **`sahte_yeniden_siralayici` ve `ESIK`** geniş getirilen dört adayı yeniden puanlıyor ve 0,6'nın altında kalanları atıyor. Yemek kartı sorusunda hiçbir parça eşiği geçmedi; sistem modeli çağırmadan "belgelerde yok" dedi.

Aynı sonuç bir tabloda:

| Soru | Basit RAG | Gelişmiş RAG | Düzelten adım |
| --- | --- | --- | --- |
| Uzaktan çalışma | 2 gün (doğru) | 2 gün (doğru) | (gerekmedi) |
| Düğün izni | 10 gün (yanlış belge) | 3 iş günü (doğru) | Sorguyu yeniden yazma |
| Doğum izni | 16 hafta (uydurma) | 18 hafta (doğru) | Cümle tabanlı parçalama |
| İzin devri | 5 gün (eski sürüm) | 10 gün (doğru) | Üst veri filtresi |
| Yemek kartı | 3.000 TL (uydurma) | belgelerde yok (doğru) | Yeniden sıralama ve eşik |

Bu tabloyu bir kanıt olarak okumayın. Her adım, tam da bu beş sorudaki başarısızlıkları düzeltmek için seçildi; sahte yeniden sıralayıcı da yeniden yazıcıyla aynı eş anlamlılar sözlüğünü kullanıyor. Gerçek bir çapraz kodlayıcı bu tür ilişkileri eğitim verisinden öğrenir. Gelişmiş adımların sizin sisteminizde ne kazandırdığını yalnızca, bu adımlar için yazılmamış sorulardan oluşan bir test kümesiyle ölçebilirsiniz ([RAG değerlendirmesi](./rag-evaluation)).

### Eşik neden 0,6?

Eşiği bu beş soruya bakarak elle seçtik. Aşağıdaki kodu bir önceki programın sonuna ekleyin; iki soru için yeniden sıralayıcının dört adaya verdiği puanları yazdırıyor:

```python
g_indeks = gelismis_indeksle(BELGELER)
for soru in ["Düğünüm için kaç gün izin alırım?", "Yemek kartına ayda kaç TL yüklenir?"]:
    sv = vektor(sahte_yeniden_yazici(soru))
    adaylar = sorted([p for p in g_indeks if p["gecerli"]], key=lambda p: kosinus(sv, p["vektor"]), reverse=True)[:K_GENIS]
    print(soru, "→ yeniden yazılmış:", sahte_yeniden_yazici(soru))
    for p in adaylar:
        puan = sahte_yeniden_siralayici(soru, p)
        print(f"  {p['id']:<13} puan {puan:.2f} {'geçer' if puan >= ESIK else 'elenir'}")
```

```text
Düğünüm için kaç gün izin alırım? → yeniden yazılmış: Düğünüm için kaç gün izin alırım? evlenen evlilik
  ozel-izin#0   puan 0.75 geçer
  izin-2026#0   puan 0.50 elenir
  dogum-izni#0  puan 0.25 elenir
  ozel-izin#1   puan 0.25 elenir
Yemek kartına ayda kaç TL yüklenir? → yeniden yazılmış: Yemek kartına ayda kaç TL yüklenir?
  yan-haklar#0  puan 0.40 elenir
  izin-2026#0   puan 0.00 elenir
  ozel-izin#0   puan 0.00 elenir
  ozel-izin#1   puan 0.00 elenir
```

İzin devri parçası (`izin-2026#0`) düğün sorusunda 0,50 aldı, çünkü "gün" ve "izin" sözcüklerini içeriyor. Eşiği 0,5'e indirip programı yeniden çalıştırdığımızda bu parça da bağlama girdi ve düğün sorusunun cevabı yeniden "10 gün" oldu: doğru parça bağlamdaydı, ama sahte model soruyla daha çok sözcük paylaşan yanlış cümleyi seçti. Beş soruluk bir örnekte 0,1'lik bir fark doğru cevabı yanlışa çevirdi. Gerçek bir sistemde eşiği etiketli bir soru kümesinde, kesinlik ve duyarlılığa bakarak seçin ([Çapraz kodlayıcıyla yeniden sıralama](./cross-encoder-reranking)).

::: tip Akılda tutun
Gelişmiş RAG'in her adımı belirli bir başarısızlığa karşılık gelir: bölünen bilgi için parçalama, eski sürüm için üst veri filtresi, eş anlamlı sözcük için sorgu yeniden yazma, cevapsız soru için eşik. Adımı, karşılık geldiği başarısızlığı kendi verinizde gördüğünüzde ekleyin.
:::

## Her adımın bedeli

Gelişmiş adımların hiçbiri bedava değildir. Bazıları her soruda ek süre ve token harcar, bazıları indeksleme tarafında iş çıkarır:

| Adım | Ek bedel | Ne zaman değer? |
| --- | --- | --- |
| Cümle tabanlı ya da küçükten büyüğe parçalama | Daha çok parça, daha büyük indeks; yeniden indeksleme | Cevaplar sık sık parça sınırında bölünüyorsa |
| Üst veri ve filtre | İndekslemede üst veriyi toplamak ve güncel tutmak; sorguda neredeyse bedava | Koleksiyonda sürümler, tarihler ya da erişim grupları varsa |
| Sorguyu yeniden yazma, HyDE | Her soruda getirmeden önce bir LLM çağrısı: ek gecikme ve token | Kullanıcıların dili belgelerin dilinden belirgin biçimde farklıysa |
| Çoklu sorgu | Birden çok getirme ve bir birleştirme adımı | Tek sorgunun duyarlılığı düşükse |
| Yeniden sıralama | Her adayı bir modelle puanlamak; gecikme aday sayısıyla artar | İlk aşamanın sıralaması zayıfsa ya da bağlamı kısaltmak istiyorsanız |
| LLM ile sıkıştırma | Çoğu zaman her parça için bir LLM çağrısı | Parçalar uzun ve büyük kısmı soruyla ilgisizse |

Bu bedeller toplanır. Her soruda bir yeniden yazma çağrısı, bir yeniden sıralama ve bir sıkıştırma çağrısı yapan bir hat, basit RAG'e göre belirgin biçimde daha yavaş ve pahalıdır. Bu yüzden adımları tek tek ekleyin ve her birinin kazancını hem doğrulukta hem gecikmede ve maliyette ölçün. Yeniden sıralamanın token bütçesine etkisi [RAG'de yeniden sıralama](./reranking), sık sorulan soruların cevaplarını saklamak [RAG'de önbellekleme](./rag-caching) sayfasında.

## Gelişmiş RAG'in sınırı: hala bir zincir

Gao ve arkadaşlarının üç paradigmayı karşılaştıran şekline göre gelişmiş RAG, getirme öncesi ve sonrası birçok iyileştirme önerir, ama hala basit RAG gibi zincir benzeri bir yapı izler. Her soru aynı adımlardan aynı sırayla geçer:

- "Merhaba" gibi hiç getirme gerektirmeyen bir soru da yeniden yazılır, getirilir ve yeniden sıralanır.
- İki belgeyi birleştirmeyi gerektiren bir soru, örneğin "Düğün iznim ile yıllık iznimi birleştirirsem toplam kaç gün eder?", tek bir getirme turuyla sınırlıdır.
- Getirilen parçalar kötüyse zincir bunu fark edip yeniden aramaz; eşik en fazla "belgelerde yok" demeyi sağlar.

<RagAdvancedRagParadigmsDiagram />

Bu sınırları aşmak için zincirin kendisini değiştirmek gerekir. Bu bölümdeki sonraki sayfalar bunu farklı yollarla yapar:

- [Modüler RAG](./modular-rag): hattı değiştirilebilir modüllere ayırır; akış yönlendirilebilir, dallanabilir ve döngü kurabilir.
- [Uyarlanabilir RAG](./adaptive-rag): sorunun karmaşıklığına göre getirmesiz, tek adımlı ya da çok adımlı bir yol seçer.
- [Düzeltici RAG](./corrective-rag): getirilen belgelerin kalitesini değerlendirir ve kötüyse bilgiyi başka bir kaynaktan arar.
- [Kendini değerlendiren RAG](./self-rag): modelin ne zaman getireceğine kendisinin karar vermesini ve kendi çıktısını eleştirmesini öğretir.
- [Ajan tabanlı RAG](./agentic-rag): getirmeyi, bir ajanın ne zaman ve neyi arayacağına karar verdiği bir araca çevirir.

::: tip Akılda tutun
Gelişmiş RAG zincirin halkalarını iyileştirir, zincirin biçimini değiştirmez. Sorularınız farklı yollar, birden çok getirme turu ya da sonucu denetleyip yeniden aramayı gerektiriyorsa sıradaki adım modüler ve uyarlanabilir yapılardır.
:::

## Tuzaklar

::: warning Bütün adımları bir anda eklemek
Bir RAG çerçevesinin örneklerinden yeniden yazma, çoklu sorgu, hibrit arama, yeniden sıralama ve sıkıştırmayı aynı anda eklemek kolaydır. Ama sonuç kötüleşirse hangi adımın sorumlu olduğunu bilemezsiniz ve her soru gereksiz yere yavaşlar. Çözüm: basit RAG'i temel çizgi olarak ölçün, sonra adımları tek tek ekleyip her birinden sonra aynı test kümesiyle yeniden ölçün. Kazancı belirgin olmayan adımı çıkarın.
:::

::: warning Yeniden yazılmış sorguyla cevap üretmek
Yeniden yazılmış ya da genişletilmiş sorgu getirme içindir. Yeniden sıralayıcıya ve modele kullanıcının **orijinal** sorusunu verin; örnekteki `gelismis_rag` de `sahte_yeniden_siralayici` ve `prompt_kur` fonksiyonlarına `sorgu` yerine `soru` veriyor. Yeniden yazma sorunun anlamını kaydırmışsa, orijinal soruyla puanlamak bu kaymayı yakalar ve model kullanıcının gerçekten sorduğu soruyu cevaplar.
:::

::: warning Eşiği birkaç soruya bakarak seçmek
Örnekteki 0,6 eşiği beş soruya göre seçildi ve 0,5'e indirildiğinde bir cevap yeniden bozuldu. Bir modelin puan ölçeği alandan alana ve model sürümünden sürüme değişir. Çözüm: eşiği cevaplı ve cevapsız sorulardan oluşan etiketli bir kümede seçin, model ya da belge koleksiyonu değiştiğinde yeniden ölçün.
:::

::: danger Yetki filtresini modelin ürettiği filtreye bırakmak
Gelişmiş RAG'de bir LLM'in sorudan üst veri filtresi çıkarması ([Kendi sorgusunu kuran getirme](./self-query-retrieval)) ya da sorguyu yeniden yazması yaygındır. Erişim kontrolünü bu adıma bırakırsanız, kullanıcının sorusundaki bir cümle ("yöneticilere özel belgelere de bak") ya da bir istem enjeksiyonu filtreyi değiştirebilir. Düzeltme: yetki filtresini, kimliği doğrulanmış oturumdan kodla üretin ve modelin ürettiği filtreyle **ve** bağlacıyla birleştirerek aramaya her zaman ekleyin. Bu işe yarar, çünkü model hangi filtreyi üretirse üretsin, kullanıcının erişemediği parçalar arama sonucuna hiç giremez ([RAG'de üst veri filtreleme](./metadata-filtering), [Çok kiracılı RAG](./multi-tenant-rag)).
:::

::: danger Sorgu yeniden yazıcıya güvenilmeyen içerik vermek
Sorguyu yeniden yazan LLM, sohbet geçmişini ya da önceki cevaplardaki belge parçalarını da görüyorsa, o içerikteki bir talimat yeniden yazılan sorguyu ele geçirebilir ve getirmeyi saldırganın seçtiği belgelere yönlendirebilir. Düzeltme: yeniden yazıcıya yalnızca kullanıcının sorusunu ve gerekiyorsa kısa bir sohbet özetini verin, çıktısını uzunluk ve biçim açısından kodla denetleyin ve yetki filtresini her zaman yukarıdaki gibi ayrıca uygulayın. Bu, saldırganın etki alanını yalnızca "hangi izinli belgeler getirilsin" sorusuna indirir ([İstem enjeksiyonu](../15-prompt-engineering/prompt-injection)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Gelişmiş RAG | Advanced RAG | Basit RAG zincirine getirme öncesi ve sonrası iyileştirmeler eklenmiş RAG. |
| Getirme öncesi | pre-retrieval | İndeksi ve sorguyu iyileştiren, getirmeden önce çalışan adımlar. |
| Getirme sonrası | post-retrieval | Getirilen parçaları yeniden sıralayan, eleyen, kısaltan ve dizen adımlar. |
| Ayrıntı düzeyi | granularity | İndekslenen parçaların büyüklüğü: cümle, paragraf, bölüm. |
| Kayan pencere | sliding window | Parçaları birbiriyle örtüşecek biçimde, belirli adımlarla kaydırarak kesmek. |
| Küçükten büyüğe | Small2Big | Küçük parçalarla arayıp modele çevresindeki büyük parçayı vermek. |
| Karma getirme | mixed retrieval | Anahtar sözcük aramasını ve anlamsal aramayı birlikte kullanmak. |
| Çekimser kalmak | abstain | Yeterince ilgili parça yoksa cevap üretmek yerine "belgelerde yok" demek. |

## Özet

::: tip Özet
- Gelişmiş RAG, Gao ve arkadaşlarının (2023/2024) sınıflandırmasındaki ikinci paradigmadır: basit RAG zinciri, getirme öncesi ve sonrası iyileştirmelerle.
- Getirme öncesinde indeks (ayrıntı düzeyi, üst veri, indeks yapısı, karma getirme) ve sorgu (genişletme, dönüştürme, yönlendirme) iyileştirilir.
- Getirme sonrasında parçalar yeniden sıralanır ve sıkıştırılır; bilgi yükünü önlemek için bağlam kısa tutulur. Eşik ve çekimser kalma, cevapsız sorularda uydurmayı önler.
- Örnekte dört adım, basit RAG'in dört başarısızlığını düzeltti; ama adımlar bu sorular için seçildi ve eşik 0,6'dan 0,5'e indiğinde bir cevap yeniden bozuldu. Kazancı bağımsız bir test kümesinde ölçün.
- Her adımın gecikme, token ya da indeksleme bedeli vardır; adımları tek tek ekleyip ölçün.
- Gelişmiş RAG hala tek yönlü bir zincirdir. Farklı yollar, döngüler ve kendini denetleme için modüler, uyarlanabilir, düzeltici, kendini değerlendiren ve ajan tabanlı RAG'e bakın. Yetki filtresini hiçbir zaman modelin ürettiği filtreye bırakmayın.
:::

## Kaynaklar

- [Gao ve arkadaşları (2023): Retrieval-Augmented Generation for Large Language Models: A Survey (arXiv)](https://arxiv.org/abs/2312.10997)
- [Gao ve arkadaşları (2023): Retrieval-Augmented Generation for Large Language Models: A Survey, tam metin (arXiv HTML)](https://arxiv.org/html/2312.10997)
