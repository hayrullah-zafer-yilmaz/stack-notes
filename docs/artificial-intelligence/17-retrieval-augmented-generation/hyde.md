---
title: Varsayımsal belge gömme vektörleri (Hypothetical Document Embeddings, HyDE)
description: Soru ile belge arasındaki biçim farkı, HyDE yönteminin adımları (varsayımsal belge üretmek, gömmek, ortalamak ve gerçek parçalar arasında aramak), uydurulmuş ayrıntıların neden sorun olmadığı ve ne zaman sorun olduğu, standart kütüphaneyle çalışan bir örnek, Gao ve arkadaşlarının 2023 sonuçları, alana özel talimat, maliyet ve gecikme, LangChain'deki karşılığı, tuzaklar ve güvenlik.
---

# Varsayımsal belge gömme vektörleri (Hypothetical Document Embeddings, HyDE)

Kullanıcılar kısa ve konuşma diliyle soru sorar: "Yeni başladım, tatile ne zaman çıkabilirim?" Belgeler ise uzun ve resmi bir dille yazılır: "Deneme süresini tamamlayan çalışanlar, işe girişlerinden altı ay sonra ilk yıllık izinlerini kullanabilir." İkisi aynı konudan söz eder ama neredeyse hiç ortak sözcük taşımaz ve gömme vektörleri de birbirinden uzak düşebilir. HyDE bu boşluğu ilginç bir yoldan kapatır: önce bir dil modeline soruyu cevaplayan **varsayımsal** bir belge yazdırır, sonra gerçek belgeleri bu uydurma belgenin vektörüyle arar. Bu sayfada yöntemin adımlarını, neden çalıştığını, ne zaman yanlış yöne gittiğini ve maliyetini göreceksiniz.

::: info Bu konuda
- Soru ile belge arasındaki biçim farkı
- HyDE nasıl çalışır?
- Uydurulmuş ayrıntılar neden sorun olmaz?
- Standart kütüphaneyle bir HyDE örneği
- Alan bilgisi olmayan bir model yanlış yöne götürür
- Makalenin sonuçları
- Maliyet, gecikme ve ne zaman kullanılır?
- LangChain'deki karşılığı
- Tuzaklar ve güvenlik
:::

## Soru ile belge arasındaki biçim farkı

Yoğun getirmede sorgu ve parçalar aynı vektör uzayına konur ve en yakın parçalar getirilir ([RAG'de yoğun getirme](./dense-retrieval)). Ama sorgu ile parça farklı türden metinlerdir. Sorgu kısadır, soru biçimindedir, kullanıcının kendi sözcüklerini kullanır. Parça uzundur, cevap biçimindedir, belgenin terimlerini kullanır. Bu farka asimetri denir.

Gömme modelleri bu farkı eğitimle öğrenir. Soru ve doğru pasaj çiftleriyle eğitilmiş bir model, "tatile ne zaman çıkabilirim" sorusunu "ilk yıllık izin" pasajına yaklaştırmayı öğrenir. Bazı modeller bu yüzden sorgu ve belge için ayrı önekler ya da ayrı kodlayıcılar kullanır ([Sorgu gömme](./query-embedding)). Ama bu eğitim için çok sayıda etiketli soru-pasaj çifti gerekir. Etiketsiz verilerle eğitilmiş bir model, ya da sizin alanınızdan hiç örnek görmemiş bir model, soruyu cevaba yaklaştırmayı bilmeyebilir.

HyDE'nin fikri, karşılaştırmayı aynı türden iki metin arasında yapmaktır: soru ile belgeyi değil, **belge ile belgeyi** karşılaştırmak. Bunun için önce sorudan bir belge üretilir.

## HyDE nasıl çalışır?

HyDE, Gao, Ma, Lin ve Callan'ın "Precise Zero-Shot Dense Retrieval without Relevance Labels" makalesinde önerildi (arXiv, Aralık 2022; ACL 2023). Adı, varsayımsal belge gömme vektörlerinin (**Hypothetical Document Embeddings**) kısaltmasıdır. Makalenin hedefi sıfır atışlı (**zero-shot**) yoğun getirmeydi: hiç ilgi etiketi olmadan, yani "bu soru için şu pasaj ilgilidir" bilgisi olmadan iyi bir getirici kurmak. Yöntem dört adımdan oluşur:

1. **Varsayımsal belge üretmek.** Talimatla eğitilmiş bir dil modeline soru verilir ve sorunun cevabını içeren bir pasaj yazması istenir. Makalenin web araması için kullandığı talimat şudur: "Please write a passage to answer the question" (soruyu cevaplayan bir pasaj yaz). Model birden çok pasaj üretebilir; makalede bu sayı N ile gösterilir ve örnekleme sıcaklığı 0,7'dir.
2. **Gömmek.** Her varsayımsal belge, gerçek belgeleri kodlayan aynı kodlayıcıyla vektöre çevrilir. Makalede bu kodlayıcı, etiketsiz verilerle karşıtsal öğrenmeyle (**contrastive learning**) eğitilmiş Contriever modelidir.
3. **Ortalamak.** N varsayımsal belgenin vektörlerinin ortalaması alınır. Makale, soru vektörünün de bu ortalamaya bir öğe olarak katılabileceğini anlatır: N belge vektörü ile soru vektörü toplanıp N + 1'e bölünür.
4. **Aramak.** Bu ortalama vektörle gerçek belgelerin indeksinde en yakın komşu araması yapılır. Getirilen belgeler gerçektir; varsayımsal belge burada işini bitirmiştir.

<RagHydeFlowDiagram />

Dördüncü adım önemlidir. Varsayımsal belge yalnızca **arama vektörünü** üretmek için kullanılır. Bağlama girmez, kullanıcıya gösterilmez, cevaba kaynak olmaz. Cevap, yine getirilen gerçek parçalardan üretilir.

::: tip Akılda tutun
HyDE soruyu doğrudan gömmez. Önce soruyu cevaplayan uydurma bir belge yazdırır, onu gömer ve gerçek belgeleri bu vektörle arar. Uydurma belge yalnızca aramada kullanılır, bağlama hiç girmez.
:::

## Uydurulmuş ayrıntılar neden sorun olmaz?

Varsayımsal belgeyi yazan model şirketinizin politikasını bilmez. "İlk izin altı ay sonra kullanılabilir" yerine "üç ay sonra" yazabilir; bir yasa maddesinin numarasını yanlış verebilir. Makale bunu açıkça kabul eder: üretilen belge gerçek değildir ve büyük olasılıkla olgusal olarak bağlama dayalı değildir.

Yine de arama çalışır, çünkü kodlayıcı bir kayıplı sıkıştırıcı (**lossy compressor**) gibi davranır. Bir metni birkaç yüz sayılık bir vektöre çevirirken "üç ay mı altı ay mı" gibi ayrıntıların çoğu kaybolur; geriye metnin **ne hakkında** olduğu ve **nasıl bir metin** olduğu kalır. Makalenin ifadesiyle, yoğun vektördeki darboğaz yanlış ayrıntıları süzer ve vektörü gerçek koleksiyona bağlar. Varsayımsal belgenin işi doğru olmak değil, gerçek cevap pasajına **benzemektir**: aynı konuda, aynı türde, aynı sözcüklerle yazılmış bir metin olmak.

<RagHydeVectorSpaceDiagram />

Bu, yöntemin sınırını da gösterir. Model konuyu doğru anlarsa ama ayrıntıda yanılırsa, vektör yine doğru bölgeye düşer. Model konuyu **yanlış** anlarsa, vektör güvenle yanlış bölgeye gider. Bunu aşağıda bir örnekle göreceğiz.

## Standart kütüphaneyle bir HyDE örneği

Aşağıdaki program beş parçalık küçük bir İK el kitabında arama yapıyor. Gerçek bir gömme modeli ve LLM standart kütüphaneyle çalışmadığı için iki şeyi taklit ediyoruz:

- **Vektörler:** Sözcük sayımı. Türkçe ekler "izin", "izinlerini" gibi biçimleri ayırdığı için her sözcüğün ilk beş harfini kaba bir kök olarak kullanıyoruz. Vektörler, boyu 1 olacak şekilde normalleştiriliyor; böylece iki vektörün nokta çarpımı kosinüs benzerliğine eşit oluyor.
- **Varsayımsal belgeler:** Bir modelden gelmiyor, **elle yazıldı**. `SAHTE_VARSAYIMSAL` sözlüğü, bir LLM'in bu soruya yazabileceği iki pasajı temsil ediyor.

```python
import math
import re
from collections import Counter


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def vektor(metin):
    # Sözcük sayımı; her sözcüğün ilk 5 harfi kaba bir kök gibi kullanılıyor.
    sayim = Counter(s[:5] for s in re.findall(r"\w+", tr_kucuk(metin)))
    boy = math.sqrt(sum(v * v for v in sayim.values()))
    return {t: v / boy for t, v in sayim.items()}


def ortalama(vektorler):
    toplam = Counter()
    for v in vektorler:
        toplam.update(v)
    return {t: d / len(vektorler) for t, d in toplam.items()}


def benzerlik(a, b):
    return sum(d * b.get(t, 0.0) for t, d in a.items())


parcalar = {
    "p1": "Deneme süresini tamamlayan çalışanlar, işe girişlerinden altı ay sonra ilk yıllık izinlerini kullanabilir.",
    "p2": "Dosya izinleri: klasörlere erişim izni yalnızca sistem yöneticisi tarafından verilir. Yeni başlayanların hesabı ilk gün açılır.",
    "p3": "Tatil köyü indirimi: çalışanlar anlaşmalı otellerde yaz tatili için yüzde yirmi indirim alır.",
    "p4": "Yıllık izin talebi, izin başlangıcından en az iki hafta önce yöneticiye iletilmelidir.",
    "p5": "Fazla mesai: hafta sonu çalışılan her saat için bir buçuk kat ücret ödenir.",
}
parca_vektorleri = {k: vektor(m) for k, m in parcalar.items()}

# SAHTE LLM: varsayımsal belgeler bir modelden gelmiyor, ELLE YAZILDI.
SAHTE_VARSAYIMSAL = {
    "Yeni başladım, tatile ne zaman çıkabilirim?": [
        "Yeni işe giren çalışanlar, deneme süresi bittikten sonra ilk yıllık izinlerini kullanabilir.",
        "Çalışanlar işe girişten birkaç ay sonra yıllık izin hakkı kazanır ve izin talebini yöneticiye iletir.",
    ],
}


def ara(sorgu_vektoru, k=3):
    puanlar = sorted(((benzerlik(sorgu_vektoru, v), p) for p, v in parca_vektorleri.items()), reverse=True)
    return [(p, round(s, 2)) for s, p in puanlar[:k]]


sorgu = "Yeni başladım, tatile ne zaman çıkabilirim?"
varsayimsal = [vektor(b) for b in SAHTE_VARSAYIMSAL[sorgu]]
print("yalnız sorgu      :", ara(vektor(sorgu)))
print("HyDE              :", ara(ortalama(varsayimsal)))
print("HyDE + sorgu      :", ara(ortalama(varsayimsal + [vektor(sorgu)])))
```

```text
yalnız sorgu      : [('p2', 0.2), ('p3', 0.2), ('p4', 0.11)]
HyDE              : [('p1', 0.56), ('p4', 0.3), ('p2', 0.14)]
HyDE + sorgu      : [('p1', 0.37), ('p4', 0.23), ('p2', 0.16)]
```

`vektor` bir sözlük döndürür: anahtar kök, değer o kökün normalleştirilmiş sayısıdır. `ortalama`, vektörleri `Counter` ile toplayıp vektör sayısına böler; bu, makaledeki ortalama alma adımıdır. `benzerlik` iki vektörün nokta çarpımını hesaplar.

**Yalnız sorgu** ile cevabı taşıyan p1 ilk üçe bile girmedi. Sorguyla tek bir ortak kökü yok. Bunun yerine p2 ("yeni" ve "başla" kökleri) ile p3 ("tatil" kökü) geldi: yeni başlayanların bilgisayar hesabı ve otel indirimi. İkisi de yüzeyden benzeyen ama soruyu cevaplamayan parçalar. Bu parçalar bağlama girseydi, model ya "bilmiyorum" diyecek ya da yanlış bir cevap uyduracaktı.

**HyDE** ile p1 açık farkla ilk sıraya çıktı (0,56). Varsayımsal belgeler "deneme süresi", "işe giriş", "ilk yıllık izin" gibi, gerçek cevap pasajının kullandığı sözcükleri taşıyor. İkinci varsayımsal belgede "birkaç ay" yazıyor; gerçek politika "altı ay" diyor. Bu yanlışlık aramayı bozmadı, çünkü vektör sayıları değil konuyu taşıyor. İkinci sırada p4 (izin talebinin ne zaman iletileceği) var; o da soruyla ilgili bir parça.

**HyDE + sorgu**, soru vektörünü de ortalamaya kattı. Sıralama aynı kaldı ama puanlar birbirine yaklaştı, çünkü soru vektörü p2 ve p3'e doğru çekiyor. Soru vektörünü katmak, varsayımsal belgeler sorudan çok uzaklaştığında bir emniyet sağlar; burada olduğu gibi belgeler iyiyse ise kazancı biraz azaltır. Hangisinin sizin verinizde iyi çalıştığını ölçerek bulun.

## Alan bilgisi olmayan bir model yanlış yöne götürür

Şimdi belirsiz bir soru deneyelim: "İzinlerim ne zaman tanımlanır?" Bir İK asistanında bu, yıllık izin hakkını sorar. Ama "izin" sözcüğü bilgisayar dünyasında erişim izni anlamına da gelir. Aynı soru için sahte LLM'in iki farklı prompt'a verdiği cevapları karşılaştırıyoruz; ikisi de **elle yazıldı**. Birincisi genel talimatla ("soruyu cevaplayan bir pasaj yaz"), ikincisi alana özel talimatla ("bir şirketin İK el kitabından, soruyu cevaplayan bir pasaj yaz") üretilmiş gibi düşünün. Aşağıdaki kod önceki programın sonuna eklenerek çalıştırıldı; çıktı yalnızca yeni satırları gösteriyor.

```python
# Önceki programın devamı. İki farklı prompt'a SAHTE LLM'in verdiği varsayımsal belgeler (ELLE YAZILDI).
sorgu = "İzinlerim ne zaman tanımlanır?"
genel_prompt = "Yeni çalışanların klasör ve dosya erişim izinleri, hesap açıldıktan sonra sistem yöneticisi tarafından tanımlanır."
ik_prompt = "Yeni çalışanların yıllık izin hakları deneme süresi tamamlanınca tanımlanır; ilk izinler işe girişten altı ay sonra kullanılabilir."

print("yalnız sorgu      :", ara(vektor(sorgu)))
print("HyDE, genel prompt:", ara(vektor(genel_prompt)))
print("HyDE, İK prompt'u :", ara(vektor(ik_prompt)))
```

```text
yalnız sorgu      : [('p1', 0.14), ('p2', 0.12), ('p5', 0.0)]
HyDE, genel prompt: [('p2', 0.53), ('p1', 0.22), ('p5', 0.07)]
HyDE, İK prompt'u : [('p1', 0.87), ('p4', 0.19), ('p2', 0.18)]
```

**Yalnız sorgu** zayıf ama doğru bir sinyal verdi: p1 ile p2 neredeyse eşit, ikisi de "izinl" kökünü paylaşıyor. Üçüncü sıradaki p5'in sorguyla hiç ortak kökü yok; listeye yalnızca k = 3 olduğu için girdi.

**Genel prompt'la HyDE** soruyu dosya izinleri olarak yorumladı ve p2'yi 0,53 ile açık farkla en üste koydu. Sorunun belirsizliği kayboldu; yerine modelin tahmini geldi ve arama bu tahmini **güçlendirdi**. Yanlış yorum, yanlış ama kendinden emin bir sonuç üretti.

**İK prompt'uyla HyDE** doğru yorumu yaptı ve p1'i 0,87 ile en üste koydu. Talimata alanı eklemek, modelin belirsiz sözcükleri doğru anlamda okumasını sağladı.

Makale de talimatları göreve göre değiştirir. Web araması için genel bir pasaj ister, ama SciFact için "bir bilimsel makale pasajı", FiQA için "bir finans makalesi pasajı", TREC-NEWS için "bir haber pasajı" yazdırır. Yazarlar FiQA ve DBPedia'daki görece zayıf sonuçları talimatın yeterince ayrıntılı olmamasına bağlar ve daha ayrıntılı talimatların yardımcı olabileceğini yazar.

::: tip Akılda tutun
HyDE, modelin soruyu nasıl anladığını aramaya taşır. Model soruyu doğru anlarsa arama güçlenir, yanlış anlarsa arama güvenle yanlış yere gider. Talimata alanınızı, belge türünüzü ve dilinizi yazın.
:::

## Makalenin sonuçları

Makalede varsayımsal belgeleri InstructGPT ailesinden `text-davinci-003` modeli üretti, belgeleri İngilizce Contriever kodladı. Aşağıdaki tablo TREC DL19 ve DL20 web araması test kümelerindeki sonuçlardır. nDCG@10 sıralamanın tepesinin kalitesini, Recall@1k ise ilk 1000 sonuçta ilgili belgelerin ne kadarının bulunduğunu ölçer ([Getirme değerlendirmesi](./retrieval-evaluation)).

| Yöntem | İlgi etiketiyle eğitim | DL19 nDCG@10 | DL19 Recall@1k | DL20 nDCG@10 | DL20 Recall@1k |
| --- | --- | --- | --- | --- | --- |
| BM25 | Yok | 50,6 | 75,0 | 48,0 | 78,6 |
| Contriever | Yok | 44,5 | 74,6 | 42,1 | 75,4 |
| HyDE | Yok | 61,3 | 88,0 | 57,9 | 84,4 |
| DPR | Var | 62,2 | 76,9 | 65,3 | 81,4 |
| ANCE | Var | 64,5 | 75,5 | 64,6 | 77,6 |
| Contriever-FT | Var | 62,1 | 83,6 | 63,2 | 85,8 |

Tablodan üç şey okunur. Birincisi, HyDE kendi kodlayıcısı olan Contriever'ı büyük farkla geçti: DL19'da nDCG@10 44,5'ten 61,3'e çıktı. İkincisi, hiç ilgi etiketi kullanmadan, etiketli verilerle eğitilmiş modellere yaklaştı; nDCG@10'da onların biraz gerisinde kaldı. Üçüncüsü, RAG için en ilginç olanı, Recall@1k'da HyDE DL19'da üç etiketli modelin hepsini (88,0), DL20'de ikisini geçti. Getirmenin ilk aşamasında duyarlılık önemli olduğu için bu sonuç anlamlıdır.

Makale aynı yöntemi altı düşük kaynaklı BEIR veri kümesinde de denedi. Örneğin nDCG@10'da ArguAna'da Contriever 37,9, HyDE 46,6; SciFact'te Contriever 64,9, HyDE 69,1 aldı. TREC-COVID'de HyDE (59,3) BM25'in (59,5) çok az gerisinde kaldı.

İki analiz sonucu, yöntemi kullanmadan önce bilmeniz gereken şeyleri söylüyor:

- **Üretici modelin büyüklüğü önemlidir.** DL19'da Contriever'a eklenen HyDE, Flan-T5 (11 milyar parametre) ile 48,9, Cohere'in 52 milyar parametreli modeliyle 53,8, 175 milyar parametreli GPT modeliyle 61,3 nDCG@10 verdi. Yazarlara göre bütün modeller iyileştirme getirdi ve büyük modeller daha büyük iyileştirme getirdi.
- **Etiketli eğitilmiş bir kodlayıcıda kazanç garanti değildir.** Contriever-FT tek başına DL19'da 62,1 aldı. HyDE eklenince Flan-T5 ile 60,2'ye düştü, Cohere ile 61,4 oldu, GPT ile 67,4'e çıktı. Yazarlar, daha zayıf talimat modellerinin ince ayarlı bir getiricinin başarımını olumsuz etkileyebileceğini not eder.

Bugün RAG'de kullanılan gömme modellerinin çoğu, çok sayıda soru-pasaj çiftiyle eğitilmiş güçlü modellerdir. Makalenin kendi sonuçları, böyle bir modelde HyDE'nin kazancının üretici modele bağlı olduğunu ve kayba da dönebileceğini gösteriyor. Bu yüzden HyDE'yi varsayılan olarak açmayın; kendi test kümenizde, kendi gömme modelinizle ölçün.

Makale çok dilli denemeler de içerir (Mr.TyDi: Svahili, Korece, Japonca, Bengalce). HyDE çok dilli Contriever'ı bu dillerin hepsinde iyileştirdi ama etiketli verilerle eğitilmiş çok dilli modelin gerisinde kaldı. Yazarlar bunun bir nedeninin, bu dillerin hem ön eğitimde hem talimat eğitiminde yeterince temsil edilmemesi olabileceğini düşünür. Makalede Türkçe denenmedi.

## Maliyet, gecikme ve ne zaman kullanılır?

HyDE, her sorguda getirmeden **önce** bir metin üretimi ekler. Getirme, bu üretim bitmeden başlayamaz. N belge üretiliyorsa N kat token üretilir ve N vektör hesaplanır. Bu ek süre, kullanıcının ilk token'ı görene kadar beklediği süreye doğrudan eklenir. Gerçek süre modele, üretilen pasajın uzunluğuna ve altyapıya bağlıdır; kendi sisteminizde ölçün. İki pratik önlem işe yarar: varsayımsal pasajı kısa tutmak (bir paragraf yeterlidir) ve aynı sorgunun vektörünü önbelleğe almak ([RAG'de önbellekleme](./rag-caching)).

HyDE'nin iyi çalıştığı durumlar:

- **Etiketli veri yoksa** ve gömme modeli alanınıza uyarlanmamışsa. Yöntem tam olarak bu durum için önerildi.
- **Sorgular kısa ve konuşma diliyle, belgeler resmi ve terim ağırlıklıysa.** Asimetri büyüdükçe soru ile cevabı birbirine yaklaştırmanın değeri artar.
- **Model alanı biliyorsa.** Genel bilgi gerektiren alanlarda (yasa, tıp, teknoloji) büyük bir model makul bir pasaj yazabilir.

İyi çalışmadığı durumlar:

- **Sorgu bir kod, ürün numarası ya da özel ad içeriyorsa.** Model "XR-7741" gibi bir kodu değiştirebilir ya da pasajın içinde kaybettirebilir. Bu sorgular için seyrek getirme daha güvenilirdir ([RAG'de seyrek getirme](./sparse-retrieval)).
- **Model alanı hiç bilmiyorsa.** Şirket içi bir kısaltma ya da ürün adı karşısında model yanlış bir konu uydurur ve arama o konuya gider.
- **Gecikme bütçesi dar ise.** Her sorguda bir üretim çağrısı kabul edilemiyorsa, HyDE'yi yalnızca ilk getirmenin zayıf kaldığı sorgularda (örneğin en yüksek benzerlik bir eşiğin altındaysa) çalıştırabilirsiniz.

HyDE, sorguyu üretilmiş metinle değiştiren bir sorgu dönüşümüdür. Üretilen metni sorguya **eklemek** ya da üretilen metinle ayrıca BM25 araması yapmak [Sorgu genişletme](./query-expansion) konusunda; birden çok farklı sorgu üretip sonuçları birleştirmek [Çoklu sorguyla getirme](./multi-query-retrieval) konusunda anlatılıyor. HyDE'nin vektörüyle yapılan arama, sorgunun kendisiyle yapılan aramayla RRF ile birleştirilerek de kullanılabilir.

## LangChain'deki karşılığı

LangChain'de HyDE, `HypotheticalDocumentEmbedder` sınıfıyla gelir. Sınıf bir gömme nesnesi gibi davranır: `embed_query` çağrıldığında önce bir dil modeline varsayımsal belgeyi yazdırır, sonra onu temel gömme modeliyle vektöre çevirir. Aşağıdaki kod `langchain-classic` 1.1.0 (Kasım 2026) kaynak koduna göre yazıldı ve burada çalıştırılmadı; `llm` ve `gomme_modeli`, sizin seçtiğiniz LangChain dil modeli ve gömme nesneleridir.

```python
from langchain_classic.chains.hyde.base import HypotheticalDocumentEmbedder

hyde_gomucu = HypotheticalDocumentEmbedder.from_llm(
    llm=llm,
    base_embeddings=gomme_modeli,
    prompt_key="web_search",
)
sorgu_vektoru = hyde_gomucu.embed_query("Yeni başladım, tatile ne zaman çıkabilirim?")
```

`prompt_key`, makaledeki talimatların hazır kopyalarından birini seçer (`web_search`, `sci_fact`, `fiqa`, `trec_news` ve diğerleri). Alanınıza özel bir talimat için `prompt_key` yerine `custom_prompt` parametresiyle kendi prompt şablonunuzu verebilirsiniz; Türkçe bir koleksiyonda talimatı Türkçe yazmak, pasajın da Türkçe üretilmesini sağlar. Kaynak koda göre `embed_query`, varsayımsal belgeyi sorgu kodlayıcısıyla değil `embed_documents` ile, yani belge tarafındaki kodlamayla vektöre çevirir. Bu, yöntemin mantığıyla uyumludur: varsayımsal belge bir sorgu değil, bir belgedir.

::: warning Varsayımsal belgeyi bağlama koymak
Varsayımsal belge, modelin uydurduğu bir metindir. Onu "faydalı olabilir" diye getirilen parçaların yanına bağlama koyarsanız, model kendi uydurmasını bir kaynak gibi okur ve cevaba taşır; atıf gösteren bir sistemde bu uydurma bir kaynak gibi bile görünebilir. Varsayımsal belgeyi yalnızca arama vektörünü hesaplamak için kullanın ve sonra atın. Bağlama yalnızca indeksten getirilen gerçek parçalar girmelidir.
:::

::: warning Yanlış dilde varsayımsal belge
Türkçe bir soru için model İngilizce bir pasaj yazarsa ve koleksiyonunuz Türkçeyse, çok dilli bir gömme modeli bile bu farkı tamamen kapatamayabilir. Talimatı koleksiyonunuzun dilinde yazın ve pasajın o dilde üretilmesini açıkça isteyin. Koleksiyon karışık dilliyse, her dil için ayrı bir varsayımsal belge üretmeyi düşünün.
:::

::: warning Kazancı ölçmeden açmak
HyDE her zaman iyileştirmez. Makalenin kendi sonuçlarında, etiketli eğitilmiş bir kodlayıcıyla birlikte daha küçük bir üretici model kullanıldığında sonuç kötüleşti. Bir değerlendirme kümesinde HyDE'li ve HyDE'siz getirmeyi Recall@k ve nDCG ile karşılaştırın; gecikme artışını da ölçün. Kazanç gecikmeye değmiyorsa HyDE'yi yalnızca zayıf sonuç veren sorgulara uygulayın.
:::

::: danger Sorgular bir modele daha gider
HyDE, kullanıcının sorusunu getirmeden önce bir dil modeline gönderir. Sorular kişisel veri, sağlık bilgisi ya da şirket sırrı içerebilir. Cevap modeliniz kendi altyapınızda çalışırken HyDE için barındırılan bir API kullanıyorsanız, bu veriler fazladan bir sağlayıcıya gider. Sağlayıcının veri saklama ve kullanma koşullarını okuyun; gerekirse HyDE için de kendi altyapınızda çalışan bir model seçin. Ayrıca sorgu bir prompt'un içine yerleştirildiği için, kullanıcı metnini ayraçlar arasına alın ve varsayımsal belgeyi hiçbir zaman komut olarak yorumlamayın ([İstem enjeksiyonu](../15-prompt-engineering/prompt-injection)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Varsayımsal belge | Hypothetical document | Bir dil modelinin soruyu cevaplamak için yazdığı, gerçek olmayan pasaj. |
| Varsayımsal belge gömme vektörleri | Hypothetical Document Embeddings (HyDE) | Varsayımsal belgelerin vektörüyle gerçek belgeleri arama yöntemi. |
| Sıfır atışlı getirme | Zero-shot retrieval | Hiç ilgi etiketi kullanmadan kurulan getirme. |
| İlgi etiketi | Relevance label | Bir sorgu için hangi belgenin ilgili olduğunu söyleyen etiket. |
| Asimetri | Asymmetry | Sorgu ile belgenin uzunluk, biçim ve dil bakımından farklı olması. |
| Karşıtsal öğrenme | Contrastive learning | Benzer çiftleri yaklaştırıp benzemeyenleri uzaklaştırarak eğitmek. |
| Kayıplı sıkıştırıcı | Lossy compressor | Bilginin bir kısmını atarak özünü tutan dönüşüm. |

## Özet

::: tip Özet
- Sorgular kısa ve soru biçiminde, parçalar uzun ve cevap biçimindedir; bu asimetri yoğun getirmeyi zorlaştırır.
- HyDE (Gao ve arkadaşları, ACL 2023), bir dil modeline soruyu cevaplayan varsayımsal belgeler yazdırır, onları gömüp ortalar ve gerçek belgeleri bu vektörle arar. Soru vektörü de ortalamaya katılabilir.
- Varsayımsal belgedeki yanlış ayrıntılar aramayı çoğu zaman bozmaz, çünkü vektör ayrıntıyı değil konuyu taşır. Ama model soruyu yanlış anlarsa arama güvenle yanlış yere gider; talimata alanı ve dili yazın.
- Makalede HyDE, Contriever'ı TREC DL19'da 44,5'ten 61,3 nDCG@10'a çıkardı ve etiketli modellere yaklaştı. Etiketli eğitilmiş bir kodlayıcıyla kazanç üretici modele bağlıydı, kayba da dönebildi.
- HyDE her sorguya bir üretim çağrısı ve gecikme ekler. Kazancı kendi verinizde ölçün; gerekirse yalnızca zayıf sonuç veren sorgularda çalıştırın.
- Varsayımsal belgeyi hiçbir zaman bağlama koymayın; yalnızca arama için kullanın.
:::

## Kaynaklar

- [Gao, Ma, Lin ve Callan (2022): Precise Zero-Shot Dense Retrieval without Relevance Labels (arXiv)](https://arxiv.org/abs/2212.10496)
- [Aynı makale, ACL 2023 bildirisi (ACL Anthology)](https://aclanthology.org/2023.acl-long.99/)
- [Aynı makalenin HTML sürümü (ar5iv)](https://ar5iv.labs.arxiv.org/html/2212.10496)
- [LangChain kaynak kodu: HypotheticalDocumentEmbedder (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/langchain/langchain_classic/chains/hyde/base.py)
