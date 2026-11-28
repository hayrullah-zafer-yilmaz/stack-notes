---
title: "Bölüm 2: JavaScript Temel Sözdizimi"
description: Bir JavaScript programının yapı taşları; deyimler, ifadeler, bildirimler, adlar, yorumlar, noktalı virgül, ayraçlar, katı mod ve kodun çalışma sırası.
---

# JavaScript Temel Sözdizimi

Her dilin bir dilbilgisi vardır. Türkçede özne, nesne ve yüklemin yeri, ekler ve noktalama işaretleri cümlenin anlamını belirler. JavaScript'te de kodun hangi parçalardan oluştuğunu, bu parçaların hangi sırayla dizileceğini ve hangi işaretle ayrılacağını **sözdizimi** (**syntax**) belirler.

Bu bölüm henüz değişkenlerin, fonksiyonların ya da nesnelerin ayrıntısına girmez; onları ilerleyen bölümler anlatacak. Burada amaç, bir JavaScript dosyasına baktığınızda motorun onu nasıl gördüğünü anlamaktır: hangi satır bir **deyim** (**statement**), hangi parça bir **ifade** (**expression**), bir ad nerede **bildirilir** (**declaration**), bir süslü parantez ne zaman blok ne zaman nesne demektir, noktalı virgülü unuttuğunuzda ne olur ve kod hangi sırayla çalışır.

::: info Bu bölümde
- Sözdiziminin ne olduğu ve motorun kaynak kodu nasıl okuduğu
- Programın üç yapı taşı: deyim, ifade ve bildirim
- Adlar: tanımlayıcılar, anahtar sözcükler ve ayrılmış sözcükler
- Yorum satırları: tek satırlık ve çok satırlı yorumlar
- Noktalı virgül ve otomatik noktalı virgül ekleme (**ASI**)
- Büyük-küçük harf duyarlılığı ve boşluk karakterleri
- Kod blokları ve üç ayraç türü: süslü, normal ve köşeli parantez
- Kaçış karakterleri
- Katı mod (**strict mode**) ve `"use strict"` yönergesi
- Bir betiğin yapısı ve kodun çalışma sırası
:::

## Konular

<ChapterTopics course="javascript" chapter="02-basic-syntax" />

## Bölümün haritası

Konular altı grupta ilerler:

| Grup | Konular | Cevapladığı soru |
| --- | --- | --- |
| Programın yapı taşları | 2.1 – 2.4 | Sözdizimi nedir, kod hangi parçalardan oluşur? |
| Adlar | 2.5 – 2.7 | Bir şeye nasıl ad veririz, hangi sözcükleri ad olarak kullanamayız? |
| Yorumlar | 2.8 – 2.10 | Koda motorun okumadığı açıklamaları nasıl yazarız? |
| Yazım kuralları | 2.11 – 2.14 | Deyimler nasıl ayrılır, harf düzeni ve boşluklar neyi değiştirir? |
| Ayraçlar ve özel karakterler | 2.15 – 2.19 | Süslü, normal ve köşeli parantez ne anlama gelir, özel karakterleri nasıl yazarız? |
| Mod, yapı ve sıra | 2.20 – 2.23 | Katı mod neyi değiştirir, bir dosya nasıl düzenlenir, kod hangi sırayla çalışır? |

::: tip Bu bölümü nasıl okumalısınız?
Örnekleri okumakla yetinmeyin; tarayıcı konsolunda ya da Node.js'te kendiniz çalıştırın. Sözdizimi kuralları en iyi, bilerek hata yapıp motorun verdiği `SyntaxError` mesajını okuyarak öğrenilir.
:::
