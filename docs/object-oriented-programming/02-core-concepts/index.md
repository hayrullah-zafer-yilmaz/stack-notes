---
title: "Bölüm 2: OOP Temel Kavramları"
description: Nesne, sınıf ve örnek; alanlar, özellikler, nitelikler ve metotlar; yapıcı ve yıkıcı metotlar; durum, davranış, kimlik ve referans; nesnelerin oluşturulması, başlatılması, yaşam döngüsü ve bileşimi.
---

# OOP Temel Kavramları

İlk bölümde nesne yönelimli programlamanın ne olduğunu ve neden ortaya çıktığını gördünüz. Bu bölüm, OOP ile yazılmış her programda karşınıza çıkacak yapı taşlarını tek tek ele alır: nesnenin kendisini, onu tanımlayan sınıfı, içindeki verileri ve davranışları, nesnenin nasıl oluşup nasıl sona erdiğini.

Bu kavramlar dilden bağımsızdır; Java'da, Python'da ya da C++'ta da aynı adlarla karşınıza çıkarlar. Örnekler C# ile yazıldı. C#'ın bir kavramı başka dillerden farklı ele aldığı yerlerde (örneğin yıkıcı metotlar ve "attribute" sözcüğü) bu fark ayrıca anlatılır.

Bölümün sonunda bir nesnenin bellekte nasıl yer aldığını, iki değişkenin aynı nesneyi nasıl paylaşabildiğini ve büyük nesnelerin küçük nesnelerden nasıl kurulduğunu açıklayabileceksiniz. Bu bilgiler, sonraki bölümlerde anlatılacak kapsülleme, kalıtım ve çok biçimliliğin temelidir.

::: info Bu bölümde
- Nesne, sınıf ve örnek arasındaki ilişki
- Nesnenin içi: alanlar, özellikler, nitelikler ve metotlar
- Nesnenin başı ve sonu: yapıcı ve yıkıcı metotlar
- Bir nesneyi tanımlayan üç şey: durum, davranış ve kimlik
- Referanslar: değişkenin nesneyi değil, nesnenin adresini tutması
- Nesnenin hayatı: örnekleme, başlatma, yaşam döngüsü ve bileşim
:::

## Konular

<ChapterTopics course="object-oriented-programming" chapter="02-core-concepts" />

## Bölümün haritası

Konular dört grupta ilerler:

| Grup | Konular | Cevapladığı soru |
| --- | --- | --- |
| Nesne ve sınıf | 2.1 – 2.3 | Nesne nedir, sınıftan nasıl üretilir? |
| Nesnenin üyeleri | 2.4 – 2.9 | Bir nesnenin içinde neler bulunur, nasıl oluşturulur ve nasıl sona erer? |
| Nesnenin kimliği | 2.10 – 2.13 | Bir nesneyi ne tanımlar, değişkenler nesnelere nasıl bağlanır? |
| Nesnenin hayatı | 2.14 – 2.17 | Nesne nasıl doğar, nasıl yaşar, nasıl başka nesnelerle birleşir? |

::: tip Bu bölümü nasıl okumalısınız?
İlk üç konuyu sırayla okuyun; geri kalan her şey bu üç kavramın üzerine kurulur. Referans konusunu (2.13) atlamayın: C# ile yazılan programlardaki şaşırtıcı hataların büyük kısmı, iki değişkenin aynı nesneyi gösterdiğini fark etmemekten doğar.
:::
