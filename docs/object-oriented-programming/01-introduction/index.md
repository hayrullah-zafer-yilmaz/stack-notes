---
title: "Bölüm 1: Nesne Yönelimli Programlamaya Giriş"
description: Programlama paradigmaları, OOP'nin ne olduğu, tarihçesi, neden ortaya çıktığı, amaçları, güçlü ve zayıf yanları, kullanım alanları, diğer paradigmalarla karşılaştırması, sınıf ve prototip tabanlı yaklaşımlar.
---

# Nesne Yönelimli Programlamaya Giriş

Aynı programı birçok farklı biçimde yazabilirsiniz: bilgisayara adım adım ne yapacağını söyleyerek, işi küçük fonksiyonlara bölerek, ne istediğinizi tarif ederek ya da programı birbiriyle konuşan nesnelerden kurarak. Bu yazma biçimlerinin her birine programlama paradigması (**programming paradigm**) denir. Nesne yönelimli programlama bunlardan biridir ve bugün kurumsal yazılımların, oyunların, mobil uygulamaların ve web arka uçlarının büyük kısmı onunla yazılır.

Bu bölüm OOP'yi tek başına değil, diğer paradigmaların arasında anlatır. Önce buyurgan, prosedürel, bildirimsel ve fonksiyonel programlamayı tanır; ardından OOP'nin ne olduğunu, 1960'lardan bugüne nasıl geliştiğini, hangi sorunlara cevap olarak doğduğunu, neyi iyi neyi kötü yaptığını görürsünüz. Bölüm, nesneleri sınıflardan üreten ve sınıf kullanmadan başka nesnelerden türeten iki yaklaşımla biter.

Örnekler C# ile yazıldı ve her biri `dotnet run dosya.cs` komutuyla tek başına çalışır. Bu bölüm kavramları tanıtır; sınıfların, kalıtımın ve çok biçimliliğin ayrıntıları sonraki bölümlerde ele alınacak.

::: info Bu bölümde
- Programlama paradigmaları: buyurgan, prosedürel, bildirimsel ve fonksiyonel programlama
- Nesne yönelimli programlama: sınıf, nesne ve dört temel ilke
- OOP'nin tarihçesi, ortaya çıkış nedenleri ve amaçları
- Avantajlar, dezavantajlar ve kullanım alanları
- OOP'nin diğer paradigmalarla karşılaştırılması
- Sınıf tabanlı ve prototip tabanlı programlama
:::

## Konular

<ChapterTopics course="object-oriented-programming" chapter="01-introduction" />

## Bölümün haritası

Konular dört grupta ilerler:

| Grup | Konular | Cevapladığı soru |
| --- | --- | --- |
| Paradigmalar | 1.1 – 1.5 | Program yazmanın hangi temel biçimleri var? |
| OOP'nin kendisi | 1.6 – 1.9 | OOP nedir, nereden geldi, neyi amaçlıyor? |
| Değerlendirme | 1.10 – 1.13 | OOP neyi iyi, neyi kötü yapar; nerede ve ne zaman seçilir? |
| İki yaklaşım | 1.14 – 1.15 | Nesneler sınıflardan mı, başka nesnelerden mi üretilir? |

::: tip Bu bölümü nasıl okumalısınız?
Paradigma sayfalarını (1.1 – 1.5) sırayla okuyun; OOP'yi değerlendiren sayfalar bu karşılaştırmalara dayanır. Örnekleri kendi bilgisayarınızda çalıştırın: .NET SDK'yı kurduktan sonra her kodu bir `.cs` dosyasına kaydedip `dotnet run dosya.cs` yazmanız yeterli.
:::
