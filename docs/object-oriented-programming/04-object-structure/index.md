---
title: "Bölüm 4: Nesne Yapısı"
description: Nesnelerin oluşturulması ve üyeleri; eşitlik ve karşılaştırma; kopyalama, sığ ve derin kopya; serileştirme; değiştirilebilirlik, dondurma ve mühürleme; iç içe, anonim, tekil ve birinci sınıf nesneler.
---

# Nesne Yapısı

Üçüncü bölüm sınıfın içine girdi: bildirimini, üyelerini ve sınıf türlerini gördünüz. Bu bölüm sınıftan üretilen nesneye döner. Bir nesnenin `new` dışında hangi yollarla oluşabildiğini, iki nesnenin ne zaman eşit sayıldığını, bir nesnenin kopyasının asılla neyi paylaştığını, nesnenin programın dışına nasıl çıkıp geri geldiğini ve bir nesnenin nasıl değişikliğe kapatıldığını ayrı ayrı ele alır.

Bu konuların bazıları dilden dile çok farklıdır. Dondurma ve mühürleme JavaScript'in kavramlarıdır; tekil nesneyi bir dil öğesi olarak Kotlin ve Scala sunar, C# sunmaz; Python'da nesne iki adımda oluşur. Örnekler C# ile yazıldı. Bir kavram başka bir dilde doğduysa ya da orada farklı çalışıyorsa, o dilin kısa bir örneği gösterilir.

Bölümün sonunda eşitliği ve sıralamayı doğru tanımlayabilecek, ihtiyacınız olan kopyanın sığ mı derin mi olduğuna karar verebilecek, bir nesneyi JSON'a çevirip geri okurken neyin kaybolduğunu bilecek ve bir nesneyi hangi düzeyde değişikliğe kapattığınızı söyleyebileceksiniz.

::: info Bu bölümde
- Nesnenin oluşturulması ve çalışma anında taşıdığı üyeler
- Eşitlik ve sıralama: `Equals`, `GetHashCode` ve `CompareTo` sözleşmeleri
- Kopyalama: sığ ve derin kopya
- Serileştirme ve ters serileştirme
- Değiştirilebilirlik, dondurma ve mühürleme
- İç içe, anonim, tekil ve birinci sınıf nesneler
:::

## Konular

<ChapterTopics course="object-oriented-programming" chapter="04-object-structure" />

## Bölümün haritası

Konular altı grupta ilerler:

| Grup | Konular | Cevapladığı soru |
| --- | --- | --- |
| Oluşturma ve üyeler | 4.1 – 4.2 | Bir nesne nereden gelir ve çalışma anında hangi üyeleri taşır? |
| Eşitlik ve sıra | 4.3 – 4.4 | İki nesne ne zaman eşittir ve hangisi önce gelir? |
| Kopyalama | 4.5 – 4.7 | Bir nesnenin kopyası asılla neyi paylaşır? |
| Serileştirme | 4.8 – 4.9 | Bir nesne programın dışına nasıl çıkar ve nasıl geri gelir? |
| Değişikliğe kapatmak | 4.10 – 4.12 | Bir nesnenin verisi ve şekli nasıl kilitlenir? |
| Özel nesneler | 4.13 – 4.16 | İç içe, adsız, tek örnekli ve değer gibi taşınan nesneler nasıl çalışır? |

## Önceki bölümlerde anlatılanlar

Nesneyle ilgili bazı konular önceki bölümlerde kendi sayfalarını aldı. Bu bölüm onları tekrar etmez, kaldığı yerden devam eder:

| Konu | Anlatıldığı sayfa | Bu bölümde devamı |
| --- | --- | --- |
| Nesne örnekleme ve başlatma | [Nesne örnekleme](../02-core-concepts/object-instantiation), [Nesne başlatma](../02-core-concepts/object-initialization) | [Nesne oluşturma](./object-creation): `new` dışındaki yollar |
| Referans ve kimlik | [Referans](../02-core-concepts/reference), [Kimlik](../02-core-concepts/identity) | [Nesne eşitliği](./object-equality): eşitliğin sözleşmesi |
| Örnek özellikleri ve metotları | [Örnek özellikleri](../03-class-structure/instance-properties), [Örnek metotları](../03-class-structure/instance-methods) | [Nesnenin özellikleri ve metotları](./object-properties-and-methods): üyeleri çalışma anında görmek |
| Değişmez ve değiştirilebilir sınıf | [Değişmez sınıf](../03-class-structure/immutable-class), [Değiştirilebilir sınıf](../03-class-structure/mutable-class) | [Nesnenin değiştirilebilirliği ve değişmezliği](./object-mutability): nesne ve referans düzeyi |
| Nesnenin yok edilmesi ve yaşam döngüsü | [Yıkıcı metot](../02-core-concepts/destructor), [Nesne yaşam döngüsü](../02-core-concepts/object-lifecycle) | Bellek yönetimi bölümünde ayrıntılı ele alınacak |

::: tip Bu bölümü nasıl okumalısınız?
Kopyalama grubunu (4.5 – 4.7) sırayla okuyun: Sığ ve derin kopya, kopyalama sayfasındaki soruyu iki farklı biçimde cevaplar. Eşitlik sayfası (4.3) kopyalamadan önce gelmeli, çünkü bir kopyanın asılla eşit olup olmadığı sorusu orada cevaplanır. Dondurma ve mühürleme (4.11 – 4.12) JavaScript'in kavramlarıdır; C# ile çalışıyorsanız önce 4.10'u okuyun, sonra bu iki sayfada C#'taki karşılıklara bakın.
:::
