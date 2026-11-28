---
title: "Bölüm 17: Getirmeyle Zenginleştirilmiş Üretim (Retrieval-Augmented Generation, RAG)"
description: RAG'in temelleri ve mimarisi, sorgu ve bağlam işleme, cevap ve atıf üretme, belge alımı ve parçalama, indeksi güncel tutma, getirme teknikleri ve sorgu dönüşümleri, yeniden sıralama ve bağlam sıkıştırma, ileri RAG yaklaşımları, üretimde RAG ve RAG değerlendirmesi.
---

# Getirmeyle Zenginleştirilmiş Üretim (Retrieval-Augmented Generation, RAG)

Bir LLM'e şirketinizin izin politikasını sorduğunuzu düşünün. Model bu politikayı hiç görmedi; eğitim verisinde yoktu. Yine de akıcı ve kendinden emin bir cevap verebilir, çünkü görevi "makul görünen bir sonraki token'ı üretmek"tir, "doğruyu söylemek" değil. Bu tür uydurmalara halüsinasyon (**hallucination**) denir. Modelin bilmediği bir konuda doğru cevap vermesinin en güvenilir yolu, cevabı üretmeden önce ilgili belgeyi bulup modelin önüne koymaktır.

Bu fikrin adı getirmeyle zenginleştirilmiş üretimdir (**retrieval-augmented generation**, kısaca **RAG**). Bir RAG sistemi önce soruya göre bir belge koleksiyonundan ilgili parçaları getirir (**retrieval**), sonra bu parçaları prompt'a ekler ve modelden cevabı yalnızca bu parçalara dayanarak üretmesini ister (**generation**). Böylece model, ağırlıklarına hiç girmemiş güncel ya da kuruma özel bilgiyle cevap verebilir ve cevabın hangi belgeden geldiğini gösterebilir.

Bu bölüm, önceki üç bölümün birleştiği yerdir. LLM'in nasıl metin ürettiğini Bölüm 10'da, prompt'un nasıl kurulduğunu Bölüm 15'te, metnin vektöre çevrilip anlama göre nasıl arandığını Bölüm 16'da gördünüz. Burada bunları bir araya getirip uçtan uca bir sistem kuruyoruz. Belgeleri okumak, temizlemek ve parçalara bölmek; doğru parçaları bulmak; onları bağlama dizmek; cevabı kaynaklarıyla birlikte üretmek ve bütün bunların iyi çalışıp çalışmadığını ölçmek bölümün konularıdır.

Python örnekleri yalnızca standart kütüphaneyle yazıldı. Gerçek bir gömme modeli ya da LLM standart kütüphaneyle çalıştırılamaz. Bu yüzden örneklerde sözcük sayımına dayalı küçük vektörler, elle yazılmış puanlar ve cevabı kuralla üreten küçük sahte modeller kullanılır. Gerçek sistemlerde bu parçaların yerini gömme modelleri, vektör veritabanları ve LLM API'leri alır. Fikirler ve hattın yapısı ise aynıdır. Bölüm 16'da anlatılan yoğun getirme, seyrek getirme, üst veri filtreleme, yeniden sıralama ve RRF gibi konular burada tekrar edilmez. Bu konuların sayfaları, yöntemin RAG hattında neyi değiştirdiğini anlatır ve ayrıntılar için Bölüm 16'ya bağlantı verir.

::: info Bu bölümde
- RAG nedir, hangi problemi çözer, hangilerini çözmez?
- RAG mimarisi: indeksleme hattı, getirme hattı ve üretim hattı
- Sorgu işleme, sorguyu anlama ve sorgu ile belgelerin vektöre çevrilmesi
- Bağlamı getirme, sıralama ve birleştirme; cevap üretme, kaynak gösterme ve atıf
- Belge alımı: yükleme, ayrıştırma, temizleme, üst veri, tekilleştirme ve sürümleme
- Parçalama yöntemleri: boyut, örtüşme, özyinelemeli, anlamsal, hiyerarşik, bağlamsal ve geç parçalama
- İndeksi güncel tutmak: artımlı indeksleme, yeniden indeksleme, güncelleme ve silme
- Getirme teknikleri: hibrit getirme, sorgu dönüşümleri, HyDE, çok adımlı ve graf tabanlı getirme
- Yeniden sıralama, ColBERT, bağlam sıkıştırma ve ortada kaybolma sorunu
- İleri RAG: modüler, ajan tabanlı, uyarlanabilir, düzeltici RAG, Self-RAG, GraphRAG ve RAPTOR
- Çok modlu RAG, SQL ile RAG ve hibrit RAG
- Üretimde RAG: zaman, akış, çok kiracılık, kurumsal gereksinimler ve önbellekleme
- RAG değerlendirmesi: getirme, üretim, dayanaklılık, ilgi ve atıf doğruluğu
:::

## Konular

<ChapterTopics course="artificial-intelligence" chapter="17-retrieval-augmented-generation" />

## Bölümün haritası

Konular on beş grupta ilerler:

| Grup | Konular | Cevapladığı soru |
| --- | --- | --- |
| RAG'in temelleri | 17.1 – 17.8 | RAG nedir, hangi parçalardan oluşur, modeli bilgiye nasıl dayandırır? |
| Sorgudan bağlama | 17.9 – 17.17 | Soru nasıl işlenir, ilgili metin nasıl bulunur ve bağlama nasıl dizilir? |
| Cevap ve kaynak | 17.18 – 17.20 | Model bağlamdan cevabı nasıl üretir ve kaynağını nasıl gösterir? |
| Belge alımı ve hazırlama | 17.21 – 17.32 | Belgeler nasıl okunur, temizlenir ve üst veriyle zenginleştirilir? |
| Parçalama | 17.33 – 17.43 | Belgeler hangi boyutta ve hangi sınırlardan bölünmeli? |
| İndeksi güncel tutmak | 17.44 – 17.48 | İndeks nasıl kurulur, değişen ve silinen belgelerle nasıl güncel kalır? |
| Getirme yöntemleri | 17.49 – 17.52 | Vektör araması ve anahtar sözcük araması RAG'de nasıl birlikte kullanılır? |
| Sorguyu dönüştürmek | 17.53 – 17.58 | Kötü sorulmuş bir soru, daha iyi aranacak sorgulara nasıl çevrilir? |
| Yapıdan yararlanan getirme | 17.59 – 17.64 | Belge yapısı, üst veri ve bağlantılar getirmeyi nasıl iyileştirir? |
| Sıralama ve bağlamı daraltma | 17.65 – 17.70 | Bulunanlardan hangileri, hangi sırayla ve ne kadarı bağlama girmeli? |
| RAG kalıpları | 17.71 – 17.77 | Basit RAG'den ajan tabanlı ve kendini düzelten RAG'e nasıl gelindi? |
| Graf ve ağaç tabanlı RAG | 17.78 – 17.82 | Bütün koleksiyonu kapsayan sorulara graflar ve özet ağaçları nasıl cevap verir? |
| Farklı veri türleri | 17.83 – 17.88 | Görüntü, ses, video ve tablolar RAG'e nasıl katılır? |
| Üretimde RAG | 17.89 – 17.95 | Zaman, akış, kiracılar, alan gereksinimleri ve maliyet RAG'i nasıl değiştirir? |
| Değerlendirme | 17.96 – 17.102 | Bir RAG sisteminin iyi çalıştığı nasıl ölçülür? |

::: tip Bu bölümü nasıl okumalısınız?
İlk üç grup (17.1 – 17.20) bütün bölümün temelidir; özellikle RAG hattı, bilgiye dayandırma ve bağlam ekleme sayfalarını atlamayın. Kendi belgelerinizle bir sistem kuracaksanız ardından belge alımı ve parçalama gruplarını (17.21 – 17.43) okuyun: RAG'deki hataların büyük kısmı modelden değil, kötü okunmuş ya da kötü bölünmüş belgelerden gelir. Getirme teknikleri ve ileri RAG grupları, basit bir sistem kurduktan sonra karşılaştığınız sorunların çözümleridir. Değerlendirme grubunu (17.96 – 17.102) en sona bırakmayın: bir iyileştirmenin işe yarayıp yaramadığını ancak ölçerek anlarsınız.
:::
