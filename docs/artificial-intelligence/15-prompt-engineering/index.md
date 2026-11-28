---
title: "Bölüm 15: Prompt Mühendisliği (Prompt Engineering)"
description: Prompt'un yapısı ve mesaj rolleri, talimat ve bağlam tasarımı, örnekli prompt'lar, akıl yürütme teknikleri, yapılandırılmış çıktı ve araç çağırma, çok modlu prompt'lar, iyileştirme, test ve prompt güvenliği.
---

# Prompt Mühendisliği (Prompt Engineering)

Bir dil modeline gönderdiğiniz metin, yani prompt, modelin ne yapacağını belirleyen tek araçtır. Aynı model, aynı soruya farklı yazılmış iki prompt'la çok farklı cevaplar verebilir: biri tutarlı ve programın okuyabileceği bir biçimde, diğeri her seferinde başka türlü. Prompt mühendisliği (**prompt engineering**), bu farkı şansa bırakmadan prompt yazmayı, denemeyi, ölçmeyi ve güvenli tutmayı anlatan uygulama alanıdır.

Bu bölüm, Bölüm 10'da anlatılan büyük dil modellerini bir uygulamanın içinde nasıl kullanacağınızı gösterir. Bölüm 10 modelin içini anlatıyordu: token'ları, olasılıkları, örneklemeyi ve eğitimi. Bu bölüm ise modelin dışında, sizin elinizde olan tarafı anlatır: mesajları nasıl kuracağınızı, talimatı ve bağlamı nasıl yazacağınızı, cevabı nasıl bir biçime bağlayacağınızı ve bütün bunları nasıl test edip koruyacağınızı.

Örneklerin hepsi Python ile ve yalnızca standart kütüphaneyle yazıldı. Hiçbiri gerçek bir API'ye bağlanmaz: model gereken yerde, davranışı göstermek için elle yazılmış cevaplar döndüren küçük bir sahte fonksiyon kullanılır. Böylece her örneği hesap açmadan ve ücret ödemeden çalıştırabilirsiniz.

::: info Bu bölümde
- Prompt'un temelleri: tasarım, yapı ve sistem, geliştirici, kullanıcı ve asistan mesajları
- Rol ve persona; talimat ve bağlam tasarımı; şablonlar ve değişkenler
- Biçimlendirme, kısıtlar ve ayraçlar; örneksiz, tek örnekli ve az örnekli prompt'lar
- Akıl yürütme teknikleri: düşünce zinciri, öz tutarlılık, düşünce ağacı ve çizgesi, en kolaydan en zora, ReAct, planla ve çöz
- Yapılandırılmış çıktı: JSON, XML, Markdown, şema tabanlı prompt ve araç çağırma
- Çok modlu prompt'lar: görüntü, ses ve video
- Prompt zincirleme ve yönlendirme; elle ve otomatik iyileştirme; prompt ve bağlam sıkıştırma
- Sürümleme, test ve değerlendirme
- Güvenlik: istem enjeksiyonu, prompt sızıntısı, jailbreak, düşmanca prompt'lar ve katmanlı savunma
:::

## Konular

<ChapterTopics course="artificial-intelligence" chapter="15-prompt-engineering" />

## Bölümün haritası

Konular on grupta ilerler:

| Grup | Konular | Cevapladığı soru |
| --- | --- | --- |
| Temeller ve mesaj rolleri | 15.1 – 15.7 | Prompt nedir, modele hangi mesajlarla ulaşır? |
| Rol, talimat ve bağlam | 15.8 – 15.13 | Modele kim olduğunu, ne yapacağını ve neyi bilmesi gerektiğini nasıl anlatırım? |
| Biçim, kısıt ve ayraç | 15.14 – 15.16 | Prompt'u nasıl düzenlerim, sınırları nasıl çizerim? |
| Örnekle öğretmek | 15.17 – 15.19 | Ne zaman örnek veririm, örnekleri nasıl seçerim? |
| Akıl yürütme teknikleri | 15.20 – 15.26 | Modelin çok adımlı bir problemi daha iyi çözmesini nasıl sağlarım? |
| Yapılandırılmış çıktı ve araçlar | 15.27 – 15.33 | Cevabı programın okuyabileceği bir biçime nasıl bağlarım, model bir aracı nasıl çağırır? |
| Çok modlu prompt'lar | 15.34 – 15.37 | Görüntü, ses ve videoyla nasıl prompt yazarım? |
| Zincirleme ve yönlendirme | 15.38 – 15.39 | Büyük bir işi adımlara nasıl bölerim, isteği doğru prompt'a nasıl gönderirim? |
| İyileştirme, sıkıştırma ve kalite | 15.40 – 15.46 | Prompt'u nasıl ölçer, iyileştirir, kısaltır, sürümler ve test ederim? |
| Güvenlik | 15.47 – 15.51 | Prompt'umu kötüye kullanıma karşı nasıl korurum? |

::: tip Bu bölümü nasıl okumalısınız?
İlk iki grup (15.1 – 15.13) bütün bölümün temelidir; önce bunları okuyun. Sonra ihtiyacınıza göre ilerleyin: programınız modelin cevabını işleyecekse 15.27 – 15.33'e, uygulamanızı kullanıcılara açacaksanız güvenlik grubuna (15.47 – 15.51) mutlaka bakın. Her tekniği denedikten sonra 15.45 ve 15.46'daki gibi küçük bir test kümesiyle ölçün: prompt mühendisliğinde sezgi iyi bir başlangıçtır, ama karar ölçümle verilir.
:::
