---
title: "Bölüm 3: Sınıf Yapısı"
description: Sınıfların bildirimi ve üyeleri; örnek ve statik özellikler ve metotlar; soyut, somut, taban, türetilmiş, iç içe, anonim, mühürlü, kısmi, genel, değişmez ve değiştirilebilir sınıflar; sınıfın sorumluluğu ve tasarımı.
---

# Sınıf Yapısı

İkinci bölümde sınıfın ne olduğunu gördünüz: nesnelerin kalıbı ve derleyicinin bildiği bir tür. Bu bölüm sınıfın içine girer. Bir sınıfın nasıl bildirildiğini, gövdesinde hangi üyelerin bulunabildiğini, bir üyenin her nesneye mi yoksa sınıfın kendisine mi ait olduğunu ve `class` sözcüğünün önüne yazılan sözcüklerin sınıfı nasıl değiştirdiğini ayrı ayrı ele alır.

Sınıf türlerinin adları dilden dile değişir. Java'nın "final" dediğine C# "sealed" der; Java'da iki ayrı kavram olan "nested" ve "inner" sınıf C#'ta tek bir kavramdır; JavaScript'teki sınıf ifadesinin C#'ta karşılığı yoktur. Örnekler C# ile yazıldı. Bir kavram başka bir dilde farklı çalıştığında fark, o dilin kısa bir örneğiyle gösterilir.

Bölümün sonunda bir sınıf tanımını baştan sona okuyabilecek, hangi sınıf türünü ne zaman seçeceğinize karar verebilecek ve bir sınıfın sorumluluğunu tek cümleyle söyleyebileceksiniz. Kalıtım, çok biçimlilik, soyutlama ve erişim belirleyicileri sonraki bölümlerde kendi başlarına ayrıntılı anlatılacak. Bu bölüm onların sınıf tanımında nasıl göründüğünü tanıtır.

::: info Bu bölümde
- Sınıfı bildirmek: C#'ta sınıf bildirimi ve JavaScript'te sınıf ifadesi
- Sınıfın üyeleri: alanlar, özellikler ve metotlar; örnek ve statik üyeler
- Kalıtımdaki yeri: soyut, somut, taban ve türetilmiş sınıflar
- Özel sınıf türleri: iç içe, anonim, mühürlü, kısmi ve genel sınıflar
- Durumun değişip değişmediği: değişmez ve değiştirilebilir sınıflar
- Sınıfın sorumluluğu ve iyi bir sınıfın tasarımı
:::

## Konular

<ChapterTopics course="object-oriented-programming" chapter="03-class-structure" />

## Bölümün haritası

Konular altı grupta ilerler:

| Grup | Konular | Cevapladığı soru |
| --- | --- | --- |
| Sınıfı tanımlamak | 3.1 – 3.2 | Bir sınıf nasıl yazılır ve derleyiciye nasıl tanıtılır? |
| Sınıfın üyeleri | 3.3 – 3.10 | Sınıfın içinde neler bulunur; hangisi nesneye, hangisi sınıfa aittir? |
| Kalıtımdaki yeri | 3.11 – 3.14 | Bir sınıf başka sınıflarla hangi rolü üstlenir? |
| Özel sınıf türleri | 3.15 – 3.19 | Sınıfın önüne ya da yanına yazılan sözcükler onu nasıl değiştirir? |
| Durum | 3.20 – 3.21 | Nesnenin verisi oluşturulduktan sonra değişebilmeli mi? |
| Tasarım | 3.22 – 3.23 | Bir sınıf neyden sorumludur ve iyi bir sınıf nasıl tasarlanır? |

::: tip Bu bölümü nasıl okumalısınız?
Üyeler grubunu (3.3 – 3.10) sırayla okuyun: Örnek ve statik ayrımı sonraki bütün sayfalarda kullanılır. Kalıtım grubundaki dört sayfa birbirine bağlıdır; taban ve türetilmiş sınıfı (3.13 – 3.14) soyut ve somut sınıftan (3.11 – 3.12) ayrı okumayın. Son iki sayfa, bölümde öğrendiğiniz her şeyi bir tasarım sürecinde birleştirir.
:::
