---
title: "Bölüm 10: Büyük Dil Modelleri (LLM)"
description: LLM'lerin türleri ve anatomisi, bağlam içi öğrenme, metin üretimi ve örnekleme, çıktı kontrolü, mimariler ve model aileleri, ön eğitim, eğitim verisi ve büyük ölçekte eğitim.
---

# Büyük Dil Modelleri (LLM)

Sohbet botlarının, kod asistanlarının ve metin özetleyen araçların arkasında aynı tür sistem durur: büyük dil modeli (**large language model**, kısaca **LLM**). Bu bölüm, bir LLM'in ne olduğunu, içinin nasıl kurulduğunu, bir cevabı kelime kelime nasıl ürettiğini ve nasıl eğitildiğini anlatır.

Bölümün merkezinde basit bir fikir var: bir LLM'in yaptığı tek iş, bir metnin devamında gelecek parçayı tahmin etmektir. Sıcaklık (**temperature**) ayarı, JSON çıktısı, uzman karışımı (**mixture of experts**) ya da binlerce GPU'da eğitim gibi konuların hepsi, bu tek işin nasıl daha iyi, daha hızlı ya da daha kontrollü yapılacağıyla ilgilidir.

Bu bölüm, makine öğrenmesi, derin öğrenme ve Transformer mimarisini anlatan bölümlerden önce yayımlandı. Bu yüzden token, gömme vektörü (**embedding**) ve dikkat (**attention**) gibi kavramlar ilk geçtikleri yerde kısaca açıklanır. Ayrıntıları ilerideki bölümlerde gelecek.

::: info Bu bölümde
- LLM türleri: temel, taban, talimatla ayarlanmış, sohbet ve akıl yürüten modeller; açık ve kapalı ağırlıklı modeller
- Modelin anatomisi: parametreler, katmanlar, dikkat başlıkları, sözlük, bağlam uzunluğu ve ölçekleme yasaları
- Bağlam içi öğrenme: örneksiz, tek örnekli ve az örnekli öğrenme
- Metin üretimi: sonraki token tahmini, logitler, softmax, örnekleme, sıcaklık, top-k ve top-p
- Çıktı kontrolü: cezalar, durdurma dizileri, yapılandırılmış çıktı, JSON modu ve spekülatif kod çözme
- Mimariler: GPT, BERT, T5, LLaMA, Mistral, Qwen, Gemma, Phi, DeepSeek ve uzman karışımı
- Eğitim: ön eğitim, talimat ayarı, denetimli ince ayar ve eğitim verisinin hazırlanması
- Büyük ölçekte eğitim: paralellik türleri, ZeRO, karma hassasiyet, kontrol noktaları ve değerlendirme
:::

## Konular

<ChapterTopics course="artificial-intelligence" chapter="10-large-language-models" />

## Bölümün haritası

Konular dokuz grupta ilerler:

| Grup | Konular | Cevapladığı soru |
| --- | --- | --- |
| LLM türleri | 10.1 – 10.10 | LLM nedir, hangi türleri vardır? |
| Modelin anatomisi ve ölçek | 10.11 – 10.22 | Bir modelin içinde ne vardır, büyüdükçe ne değişir? |
| Bağlam içi öğrenme | 10.23 – 10.27 | Model, ağırlıkları değişmeden yeni bir işi nasıl öğrenir? |
| Metin üretimi ve örnekleme | 10.28 – 10.43 | Model bir sonraki token'ı nasıl seçer, hangi ayarlar bunu değiştirir? |
| Çıktı kontrolü ve hız | 10.44 – 10.48 | Çıktı bir biçime nasıl uydurulur, üretim nasıl hızlanır? |
| Mimariler ve model aileleri | 10.49 – 10.66 | GPT, BERT, LLaMA ve DeepSeek arasındaki farklar nelerdir? |
| Ön eğitim ve ince ayar | 10.67 – 10.72 | Bir model hangi aşamalardan geçerek kullanıma hazır hale gelir? |
| Eğitim verisi | 10.73 – 10.78 | Eğitim metni nasıl toplanır, temizlenir ve token'lara bölünür? |
| Büyük ölçekte eğitim | 10.79 – 10.93 | Binlerce GPU'da eğitim nasıl yapılır, sonuç nasıl değerlendirilir? |

::: tip Bu bölümü nasıl okumalısınız?
Uygulama geliştirmek istiyorsanız ilk beş gruba (10.1 – 10.48) ağırlık verin; bir LLM'i API üzerinden kullanırken her gün karşılaşacağınız kavramlar bunlardır. Örnekleme ve sıcaklık konularındaki Python örneklerini değerleri değiştirerek kendiniz çalıştırın.
:::
