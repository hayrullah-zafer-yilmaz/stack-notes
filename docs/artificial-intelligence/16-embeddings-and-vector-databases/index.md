---
title: "Bölüm 16: Gömme Vektörleri ve Vektör Veritabanları (Embeddings and Vector Databases)"
description: Gömme vektörlerinin türleri ve modelleri, benzerlik ve uzaklık ölçüleri, anlamsal arama, en yakın komşu araması, vektör veritabanları, hibrit arama ve yeniden sıralama, indeks türleri, ölçekleme ve vektör veritabanı teknolojileri.
---

# Gömme Vektörleri ve Vektör Veritabanları (Embeddings and Vector Databases)

Bir müşteri "kargom hala gelmedi" yazdığında, aradığı cevap belki "teslimat gecikmeleri" başlıklı bir sayfadadır. İki cümlede ortak tek bir sözcük yoktur, ama anlamları yakındır. Bir bilgisayarın bu yakınlığı görebilmesi için metni, anlamı koruyan sayılara çevirmesi gerekir. Bu sayılara gömme vektörü (**embedding**) denir: anlamca yakın metinler, birbirine yakın sayı listelerine dönüşür.

Bu bölüm iki soruyu cevaplar. Birincisi: metinleri, görüntüleri ve sesleri vektöre nasıl çeviririz ve iki vektörün ne kadar benzediğini nasıl ölçeriz? İkincisi: milyonlarca vektörün arasından bir sorguya en yakın olanları, her birini tek tek karşılaştırmadan nasıl buluruz? İkinci sorunun cevabı vektör veritabanlarıdır (**vector database**): vektörleri saklayan, indeksleyen ve benzerliğe göre hızla arayan sistemler.

Bu bölüm, bugünkü yapay zeka uygulamalarının çoğunun altındaki katmandır. Anlamsal arama, öneri sistemleri, kopya tespiti ve özellikle bir sonraki bölümün konusu olan RAG (**retrieval-augmented generation**, [Bölüm 17](../17-retrieval-augmented-generation/)) bu katmanın üstüne kurulur. Bölüm 10'da gömme vektörleri bir LLM'in içindeki sayı listeleri olarak kısaca anlatılmıştı; burada onları ayrı bir araç olarak ele alıyoruz.

Python örnekleri yalnızca standart kütüphaneyle yazıldı. Standart kütüphaneyle gerçek bir gömme modeli çalıştırılamaz. Bu yüzden örneklerde elle kurulmuş küçük vektörler, sözcük sayımına dayalı vektörler ve sabit tohumla üretilmiş rastgele vektörler kullanılır. Gerçek modeller yüzlerce, hatta binlerce boyutlu vektörler üretir; fikirler ise aynıdır. Belirli bir aracı anlatan sayfalarda (FAISS, pgvector, Qdrant gibi) o aracın kendi kodu da sürümüyle birlikte gösterilir.

::: info Bu bölümde
- Gömme vektörleri: yoğun ve seyrek vektörler; token, sözcük, cümle ve belge gömme vektörleri
- Görüntü, ses ve çok modlu gömme vektörleri; boyutlar, gömme modelleri ve gömme uzayları
- Benzerlik ölçüleri: kosinüs benzerliği, Öklid ve Manhattan uzaklığı, nokta çarpımı ve normalleştirme
- Anlamsal benzerlik ve anlamsal arama
- En yakın komşu araması: kesin arama, yaklaşık arama ve vektör nicemleme
- Gömme vektörlerinin hizalanması, kayması ve değerlendirilmesi
- Vektör veritabanları: indeksleme, depolama, getirme, üst veri filtreleme ve hibrit arama
- Getirme modelleri: yoğun ve seyrek getirme, tam metin araması, BM25, RRF, yeniden sıralama, çift ve çapraz kodlayıcılar
- İndeksler: HNSW, IVF, çarpım nicemleme ve IVF-PQ; indeks ayarı, duyarlılık ve gecikme
- Ölçekleme: dağıtık arama, kopyalama ve parçalama
- Teknolojiler: FAISS, Chroma, Qdrant, Milvus, Weaviate, Pinecone, LanceDB, pgvector, Elasticsearch, OpenSearch, Redis ve Vespa
:::

## Konular

<ChapterTopics course="artificial-intelligence" chapter="16-embeddings-and-vector-databases" />

## Bölümün haritası

Konular on grupta ilerler:

| Grup | Konular | Cevapladığı soru |
| --- | --- | --- |
| Gömme vektörlerinin temelleri | 16.1 – 16.8 | Gömme vektörü nedir, metin hangi düzeylerde vektöre çevrilir? |
| Modeller ve uzaylar | 16.9 – 16.15 | Görüntü ve ses nasıl vektöre çevrilir, model ve boyut nasıl seçilir? |
| Benzerlik ve anlamsal arama | 16.16 – 16.23 | İki vektörün benzerliği nasıl ölçülür, anlama göre nasıl aranır? |
| En yakın komşu ve kalite | 16.24 – 16.30 | En yakın vektörler nasıl bulunur, gömme vektörleri nasıl ölçülür ve bakımı nasıl yapılır? |
| Vektör veritabanının temelleri | 16.31 – 16.36 | Vektör veritabanı ne yapar, filtreleme ve hibrit arama nasıl çalışır? |
| Getirme ve sıralama | 16.37 – 16.44 | Yoğun ve seyrek getirme, BM25 ve yeniden sıralama birbirini nasıl tamamlar? |
| İndeks algoritmaları | 16.45 – 16.51 | HNSW ve IVF nasıl çalışır, indeks nasıl ayarlanır ve ölçülür? |
| Ölçekleme | 16.52 – 16.55 | Milyarlarca vektör birden çok makineye nasıl dağıtılır? |
| Kütüphaneler ve vektör veritabanları | 16.56 – 16.62 | FAISS ve ayrı vektör veritabanları nelerdir, hangisi ne zaman seçilir? |
| Mevcut veritabanlarında vektör araması | 16.63 – 16.67 | PostgreSQL, Elasticsearch, OpenSearch, Redis ve Vespa vektörleri nasıl arar? |

::: tip Bu bölümü nasıl okumalısınız?
İlk üç grup (16.1 – 16.23) bütün bölümün temelidir; özellikle kosinüs benzerliği ve anlamsal arama sayfalarını atlamayın. Bir uygulamaya arama eklemek istiyorsanız ardından 16.31 – 16.44'ü okuyun: çoğu gerçek sistemde iyi sonuç, vektör aramasının anahtar sözcük aramasıyla ve yeniden sıralamayla birleşmesinden gelir. İndeks ve ölçekleme sayfaları, vektör sayınız milyonlara çıktığında gerekir. Teknoloji sayfalarını bir araç seçerken karşılaştırma için kullanın.
:::
