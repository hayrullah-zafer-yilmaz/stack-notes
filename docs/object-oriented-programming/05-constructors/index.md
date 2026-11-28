---
title: "Bölüm 5: Yapıcı Metotlar"
description: Yapıcıların türleri ve birlikte çalışması; varsayılan, parametreli, birincil ve ikincil, kopyalama, özel ve statik yapıcılar; aşırı yükleme ve zincirleme, kalıtım, çalışma sırası ve yapıcı enjeksiyonu.
---

# Yapıcı Metotlar

İkinci bölümdeki [Yapıcı metot](../02-core-concepts/constructor) sayfası yapıcının görevini tanıttı: Nesneyi geçerli bir başlangıç durumuna getirmek. Bu bölüm yapıcıyı tek tek türleriyle ele alır. Derleyicinin ne zaman yapıcı verdiğini, bir sınıfın birden çok yapıcısının birbirine nasıl bağlandığını, kopyalama, özel ve statik yapıcıların hangi sorunları çözdüğünü ve kalıtımda yapıcıların hangi sırayla çalıştığını ayrı ayrı gösterir.

Yapıcılar dilden dile en çok farklılaşan konulardan biridir. C++ kopyalama yapıcısını kendiliğinden üretir, C# üretmez; Kotlin birincil ve ikincil yapıcıyı dilin temel bir parçası yapar, C# birincil yapıcıyı ancak 12. sürümde aldı; bir sanal metodu yapıcıdan çağırmak C# ile C++'ta farklı sonuç verir. Örnekler C# ile yazıldı. Bir kavram başka bir dilde farklı çalışıyorsa, o dilin kısa bir örneği gösterilir.

Bölümün sonunda bir sınıfa hangi yapıcıları yazacağınıza karar verebilecek, yapıcılar arasındaki tekrarı zincirlemeyle kaldırabilecek, bir nesne kurulurken hangi kodun hangi sırayla çalıştığını söyleyebilecek ve bir sınıfın bağımlılıklarını yapıcısından almasının nedenini açıklayabileceksiniz.

::: info Bu bölümde
- Varsayılan, parametresiz ve parametreli yapıcılar
- Aşırı yükleme ve zincirleme; birincil ve ikincil yapıcılar
- Kopyalama, özel ve statik yapıcılar
- Yapıcılar ve kalıtım; kurulumun çalışma sırası
- Bağımlılıkları yapıcıdan almak
:::

## Konular

<ChapterTopics course="object-oriented-programming" chapter="05-constructors" />

## Bölümün haritası

Konular beş grupta ilerler:

| Grup | Konular | Cevapladığı soru |
| --- | --- | --- |
| Temel yapıcılar | 5.1 – 5.2 | Bir nesne parametresiz ya da gerekli verilerle nasıl kurulur? |
| Birden çok yapıcı | 5.3 – 5.4 | Bir sınıfın yapıcıları birbirine nasıl bağlanır? |
| Özel amaçlı yapıcılar | 5.5 – 5.7 | Kopya kurmak, oluşturmayı denetlemek ve sınıfı hazırlamak için hangi yapıcılar vardır? |
| Kalıtım ve sıra | 5.8 – 5.9 | Taban ve türetilmiş sınıfın yapıcıları hangi sırayla ve nasıl çalışır? |
| Bağımlılıklar | 5.10 | Bir nesne ihtiyaç duyduğu başka nesneleri nereden alır? |

## Önceki bölümlerde anlatılanlar

Yapıcıyla ilgili bazı konular önceki bölümlerde anlatıldı. Bu bölüm onları tekrar etmez, kaldığı yerden devam eder:

| Konu | Anlatıldığı sayfa | Bu bölümde devamı |
| --- | --- | --- |
| Yapıcının görevi ve yazım kuralları | [Yapıcı metot](../02-core-concepts/constructor) | Bölümün bütün sayfaları |
| Alan başlatıcıları, `init`, `required` ve başlatma sırası | [Nesne başlatma](../02-core-concepts/object-initialization) | [Parametreli yapıcı](./parameterized-constructor), [Yapıcının çalışma sırası](./constructor-execution-order) |
| Yapıcıların devralınmaması ve `: base(...)` | [Türetilmiş sınıf](../03-class-structure/derived-class) | [Yapıcı ve kalıtım](./constructor-inheritance) |
| Fabrika metotları ve `new` dışındaki yollar | [Statik metotlar](../03-class-structure/static-methods), [Nesne oluşturma](../04-object-structure/object-creation) | [Özel yapıcı](./private-constructor) |
| C#'ta kopyalama yapıcısıyla kopya | [Nesne kopyalama](../04-object-structure/object-cloning), [Derin kopya](../04-object-structure/deep-copy) | [Kopyalama yapıcısı](./copy-constructor) |

::: tip Bu bölümü nasıl okumalısınız?
İlk dört sayfayı (5.1 – 5.4) sırayla okuyun: Her biri bir öncekinin üzerine kurulur ve birincil yapıcı sayfası zincirlemeyi bildiğinizi varsayar. Kalıtım ve çalışma sırası sayfaları (5.8 – 5.9) birlikte okunmalıdır. Statik yapıcı (5.7) ve yapıcı enjeksiyonu (5.10) ise kendi başlarına okunabilir.
:::
