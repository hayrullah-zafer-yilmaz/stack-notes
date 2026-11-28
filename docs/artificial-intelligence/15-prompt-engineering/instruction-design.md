---
title: Talimat tasarımı (Instruction Design)
description: İyi bir talimatın parçaları, belirli ve ölçülebilir talimatlar, olumlu ve olumsuz ifade, nedeni açıklamak, bir talimatta tek iş, sıralama ve çakışan talimatlar, talimat sayısının sınırı, vurgu enflasyonu, eksik durumlar, Python'da talimat incelemesi ve ölçütleri kodla denetlemek.
---

# Talimat tasarımı (Instruction Design)

Bir modelden aldığınız cevabın kalitesi, çoğu zaman modelden çok talimatınıza bağlıdır. "Bunu özetle" ile "Bu toplantı notunu, toplantıya katılmamış bir yönetici için en fazla üç cümleyle özetle" aynı modele çok farklı cevaplar aldırır. Bu sayfada açık, ölçülebilir ve tek anlamlı talimatlar yazmayı ve bu talimatların tutulup tutulmadığını kodla denetlemeyi göreceksiniz.

::: info Bu konuda
- Talimat nedir, iyi bir talimatın parçaları nelerdir?
- Belirli olmak: belirsiz sözcükleri ölçütlere çevirmek
- Olumlu ve olumsuz talimatlar
- Nedeni açıklamak
- Bir talimat, bir iş: adımlar ve sıra
- Çakışan talimatlar ve talimat sayısının sınırı
- Vurgu enflasyonu ve eksik durumlar
- Python ile talimatları incelemek ve ölçütleri kodla denetlemek
:::

## Talimat nedir?

Bir dil modeline gönderdiğiniz metnin tamamına istem (**prompt**) denir. Talimat (**instruction**), prompt'un modelden ne yapmasını istediğini söyleyen kısmıdır. Prompt'ta başka parçalar da bulunur: modele verilen bilgiler (bağlam), örnekler, işlenecek girdi. Talimat bunların hepsini bir işe bağlar. Prompt'un parçaları [Prompt yapısı](./prompt-structure) konusunda anlatılır.

Bugünkü sohbet modelleri, talimatları yerine getirmek için ayrıca eğitilmiştir. Bu eğitime talimat ayarı (**instruction tuning**) denir ve [Talimat ayarı](../10-large-language-models/instruction-tuning) konusunda anlatılır. Ama talimatı izlemeyi öğrenmiş bir model bile, talimatta yazmayan şeyleri tahmin etmek zorundadır. Talimat tasarımının amacı, bu tahminleri azaltmaktır.

Anthropic'in prompt rehberi (2026) bunun için basit bir test önerir: prompt'unuzu, göreviniz hakkında çok az şey bilen bir iş arkadaşınıza gösterin ve ondan talimatı izlemesini isteyin. O kafası karışırsa, model de karışacaktır. Rehber modeli "parlak ama yeni işe başlamış, sizin alışkanlıklarınızı ve iş akışlarınızı bilmeyen bir çalışana" benzetir.

## İyi bir talimatın parçaları

İyi bir talimat genellikle beş soruyu cevaplar:

| Parça | Soru | Örnek |
| --- | --- | --- |
| Eylem | Ne yapılacak? | "Özetle", "sınıflandır", "çevir", "listele" |
| Sınır | Ne kadar, hangi kapsamda? | "En fazla 3 cümle", "yalnızca 2026 verileri" |
| Okur | Cevabı kim okuyacak? | "Toplantıya katılmamış bir yönetici" |
| Biçim | Cevap nasıl görünecek? | "'Özet:' ile başla", "madde işareti kullanma" |
| Neden | Bu kural neden var? | "Özet bir e-postanın gövdesine eklenecek" |

<PeInstructionRewriteDiagram />

Her talimatta beşinin de bulunması gerekmez. Ama bir cevap beklentinizi karşılamadığında, ilk bakacağınız yer hangi parçanın eksik olduğudur. Çoğu zaman eksik olan sınır ya da biçimdir.

::: tip Akılda tutun
Talimatta yazmayan her şeyi model tahmin eder. Eylem, sınır, okur, biçim ve neden: cevap beklentinizi karşılamıyorsa önce hangisinin eksik olduğuna bakın.
:::

## Belirli olmak

"Kısa", "detaylı", "uygun", "güzel" gibi sözcükler insanlar arasında bile farklı anlaşılır. Bir kişi için "kısa" bir paragraf, bir başkası için tek bir cümledir. Model bu sözcükleri gördüğünde ön eğitimde en sık gördüğü yorumu seçer ve bu yorum her istekte değişebilir.

Bu sözcükleri ölçülebilir ölçütlere çevirin:

| Belirsiz | Ölçülebilir |
| --- | --- |
| Kısa yaz. | En fazla 3 cümle yaz. |
| Detaylı açıkla. | Her adımı ayrı bir maddede, bir örnekle açıkla. |
| Uygun bir dil kullan. | Teknik terim kullanma; gerekiyorsa parantez içinde açıkla. |
| Önemli noktaları çıkar. | Tarih, tutar ve karar içeren cümleleri listele. |
| Gerekirse tablo kullan. | Üçten fazla öğeyi karşılaştırıyorsan tablo kullan, yoksa düz metin yaz. |

Ölçülebilir bir ölçütün iki yararı vardır. Birincisi, model ne istendiğini daha az tahminle anlar. İkincisi, cevabın ölçüte uyup uymadığını bir programla denetleyebilirsiniz. "Kısa yaz" talimatının tutulup tutulmadığını kodla anlayamazsınız; "en fazla 3 cümle" talimatını ise üç satırlık bir fonksiyonla denetlersiniz.

Belirli olmak, prompt'u uzatmak anlamına gelmez. "Toplantı notunu en fazla 3 cümleyle özetle" talimatı "Lütfen bu metni kısa ve öz bir biçimde, önemli noktaları kaçırmadan özetler misin?" talimatından daha kısadır ve daha çok bilgi taşır.

::: warning Model yazmadığınızı yapmaz, ama tahmin eder
Anthropic'in rehberi (2026), görevin gerektirdiğinden fazlasını istiyorsanız bunu açıkça istemeniz gerektiğini, modelin bunu belirsiz bir prompt'tan çıkarmasına güvenmemenizi önerir. OpenAI'nin GPT-4.1 rehberi (2025) de daha yeni modellerin talimatları daha harfiyen izlediğini ve neyin yapılıp neyin yapılmayacağını açıkça belirtmenin gerekebileceğini söyler. Bir şeyi bekliyorsanız yazın; yazmadığınız şeyin yapılmasını beklemeyin.
:::

## Olumlu ve olumsuz talimatlar

"Markdown kullanma" bir olumsuz talimattır: neyin yapılmayacağını söyler, ne yapılacağını söylemez. "Cevabını düz paragraflar halinde yaz" ise aynı isteğin olumlu biçimidir. İkisi aynı şeyi istiyor gibi görünür, ama model için farklıdır.

Olumsuz talimat, modelin dikkatini tam da istemediğiniz şeye çeker ve yerine ne yapılacağını boş bırakır. "Markdown kullanma" denen bir model başlık kullanmayabilir ama madde işaretli bir liste yazabilir; çünkü "markdown kullanmamanın" ne anlama geldiğini kendisi yorumlar. Olumlu talimat ise hedefi doğrudan gösterir.

Bu konuda erken bir çalışma, Jang ve arkadaşlarının 2022'de yayımladığı "Can Large Language Models Truly Understand Prompts? A Case Study with Negated Prompts" makalesidir. Yazarlar dokuz görevde, görevi olumsuz biçimde anlatan talimatları denedi. OPT, GPT-3 ve InstructGPT modellerinde, modeller büyüdükçe olumsuz talimatlardaki başarı **düştü**; yani olağan "büyük model daha iyi" ilişkisi tersine döndü. Bu çalışma 2022 modelleriyle yapıldı ve bugünkü modeller olumsuz talimatları çok daha iyi izler. Ama sağlayıcıların bugünkü önerisi hala aynı yöndedir: Anthropic'in rehberi (2026), "ne yapılmayacağını değil, ne yapılacağını söyleyin" der ve örnek olarak "Markdown kullanma" yerine "Cevabın akıcı düz yazı paragraflarından oluşsun" yazmayı önerir.

Olumsuz talimatların yine de bir yeri vardır. Bir sınırı kesin olarak çizmek istediğinizde ("Müşterinin kart numarasını asla tekrar yazma") olumsuz ifade doğaldır. Bu durumda yasakla birlikte ne yapılacağını da yazın:

```text
Müşterinin kart numarasını cevabında tekrar yazma. Karta atıfta bulunman gerekirse yalnızca son dört hanesini kullan: "...4821 ile biten kartınız".
```

::: tip Akılda tutun
İstediğinizi olumlu bir cümleyle söyleyin. Bir yasak gerekiyorsa, yasağın yanına ne yapılacağını da yazın.
:::

## Nedeni açıklamak

Bir kuralın nedenini yazmak, modelin kuralı yazılmamış durumlara da doğru taşımasına yardım eder. Anthropic'in rehberindeki (2026) örnek bunu iyi gösterir:

```text
Daha az etkili:
ASLA üç nokta kullanma.

Daha etkili:
Cevabın bir metin okuma motoru tarafından sesli okunacak. Bu motor üç noktayı nasıl seslendireceğini bilmediği için üç nokta kullanma.
```

İkinci talimattaki neden, modelin yalnızca üç noktadan değil, sesli okunduğunda sorun çıkaracak başka şeylerden de (tablolar, emoji, karmaşık kısaltmalar) kaçınmasını sağlayabilir. Rehber bunu "model açıklamadan genelleme yapabilir" diye özetler. İlk talimat ise yalnızca tek bir karakteri yasaklar.

Neden yazmanın bir yararı daha vardır: altı ay sonra prompt'u okuyan bir ekip arkadaşınız, bir kuralın neden orada olduğunu anlar ve onu yanlışlıkla silmez.

::: tip Akılda tutun
Önemli kuralların yanına bir cümlelik bir neden yazın. Neden, kuralı modelin de ekibinizin de doğru yorumlamasına yardım eder.
:::

## Bir talimat, bir iş

"Yorumu oku, duygusunu bul, ürün adını çıkar ve bir cevap taslağı yaz" cümlesi dört ayrı iş ister. Model bunların birini atlayabilir, ikisini birbirine karıştırabilir ya da sonucu hangi sırayla yazacağını tahmin edebilir. Birden çok iş gerekiyorsa, onları numaralı adımlara bölün:

```text
Aşağıdaki müşteri yorumu için şu adımları sırayla uygula:
1. Yorumun duygusunu belirle: Olumlu, Olumsuz ya da Nötr.
2. Yorumda adı geçen ürünü yaz. Ürün adı yoksa "belirtilmemiş" yaz.
3. Müşteriye en fazla 3 cümlelik bir cevap taslağı yaz.

Cevabını şu üç satırla ver:
Duygu: ...
Ürün: ...
Taslak: ...
```

Numaralı adımlar üç şey sağlar: hiçbir iş atlanmaz, sıra bellidir ve cevabın biçimi her adımla eşleşir. Anthropic'in rehberi (2026) de adımların sırası ya da eksiksizliği önemliyse talimatları numaralı ya da madde işaretli adımlar halinde vermeyi önerir.

Adımlar çok fazlaysa ya da biri bir öncekinin sonucuna sıkıca bağlıysa, işi tek bir prompt'ta yapmak yerine birkaç prompt'a bölmek daha güvenilir olabilir. Bu yaklaşım [Prompt zincirleme](./prompt-chaining) konusunda anlatılır.

::: warning "Ve" ile bağlanmış talimatlar iş saklar
Bir talimatta iki "ve" görüyorsanız, büyük olasılıkla birden çok iş istiyorsunuz demektir. Her işi ayrı bir adıma ya da ayrı bir cümleye taşıyın. Böylece hangi işin atlandığını cevaba bakarak hemen görürsünüz.
:::

## Sıralama ve çakışan talimatlar

Uzun bir prompt'ta talimatlar birbiriyle çelişebilir. Sistem mesajında "Cevapları en fazla 3 cümle tut" yazarken, kullanıcı mesajında "Ayrıntılı bir açıklama yap" yazıyor olabilir. Model bu durumda birini seçer ve hangisini seçeceği modelden modele değişir.

OpenAI'nin GPT-4.1 rehberi (2025), çakışan talimatlarda bu modelin prompt'un **sonuna daha yakın** olan talimatı izleme eğiliminde olduğunu belirtir. Öte yandan Jaroslawicz ve arkadaşlarının 2025'te yayımladığı "How Many Instructions Can LLMs Follow at Once?" çalışması, çok sayıda talimat verildiğinde modellerin **daha önce gelen** talimatlara eğilim gösterdiğini buldu. İki bulgu farklı durumları ölçer: biri iki çelişen talimatı, diğeri yüzlerce bağımsız talimatı. Ortak sonuç şudur: sıra önemlidir ve bunu modele bırakmamalısınız.

Çakışmaları çözmenin en güvenilir yolu, önceliği açıkça yazmaktır:

```text
Cevaplar en fazla 3 cümle olsun. Kullanıcı açıkça ayrıntı isterse bu sınır 8 cümleye çıkabilir.
Güvenlik kuralları ile kullanıcının isteği çelişirse her zaman güvenlik kurallarını uygula.
```

Mesaj rolleri arasında da bir öncelik sırası vardır: OpenAI belgeleri (2026), geliştirici mesajlarının kullanıcı mesajlarından önce geldiğini belirtir. Bu sıra [Geliştirici prompt'ları](./developer-prompts) konusunda anlatılır. Ama rol sırası tek başına yetmez; çakışma olabilecek yerlerde ne yapılacağını talimatla yazmak daha güvenilirdir.

### Talimat sayısının sınırı

Her yeni kural prompt'u biraz daha güvenilir kılıyor gibi görünür. Ama talimatların sayısı arttıkça her birinin izlenme olasılığı düşer. Jaroslawicz ve arkadaşları (2025), bir iş raporu yazma görevinde 500'e kadar talimat (raporda geçmesi gereken anahtar sözcükler) verip yedi sağlayıcıdan 20 modeli denedi. 500 talimatta en iyi modeller bile ancak %68 doğruluğa ulaştı.

Gerçek prompt'larınızda 500 talimat olmayacaktır, ama ilke aynıdır: her kural diğerleriyle dikkat için yarışır. Bir kural eklemeden önce kendinize şunu sorun: "Bu kural olmadan model gerçekten yanlış yapıyor mu?" Cevap hayırsa, kuralı eklemeyin. Gereksiz kuralları ayıklamak, gerekli olanların daha iyi izlenmesini sağlar.

::: tip Akılda tutun
Çakışabilecek talimatlar için önceliği açıkça yazın. Yeni bir kural eklemeden önce, onsuz gerçekten bir hata oluşup oluşmadığını test edin.
:::

## Vurgu enflasyonu

Bir kural izlenmediğinde ilk tepki çoğu zaman onu büyük harfle yazmak olur: "ÖNEMLİ: ASLA ...". Prompt'ta her şey "önemli" olduğunda hiçbir şey önemli değildir. OpenAI'nin GPT-4.1 rehberi (2025), büyük harflerle yazmanın ya da modele bahşiş, ödül vaat etmek gibi teşviklerin genellikle gerekli olmadığını söyler. Anthropic'in rehberi (2026) de bazı yeni modellerin sistem prompt'una öncekilerden daha duyarlı olduğunu belirtir: eski modeller için yazılmış "KRİTİK: Bu aracı MUTLAKA kullan" gibi sert ifadeler, bu modellerde aracın gereğinden sık kullanılmasına yol açabilir. Rehberin önerisi, bu ifadeleri "Şu durumda bu aracı kullan" gibi sıradan bir dille yazmaktır.

Bir kural izlenmiyorsa, onu daha yüksek sesle söylemek yerine neden izlenmediğini bulun. Kural belirsiz mi, başka bir kuralla çelişiyor mu, prompt'un ortasında mı kaybolmuş? Çoğu zaman çözüm kuralı daha belirli yazmak, bir neden eklemek ya da bir örnekle göstermektir.

## Eksik ve sınır durumlar

Talimatlar genellikle "normal" girdiyi düşünerek yazılır. Ama gerçek girdiler eksik, boş ya da beklenmedik olabilir. Faturada vergi numarası yoksa, yorum Türkçe değilse ya da metin hiç ilgisiz bir konudaysa ne olacak? Talimat bunu söylemiyorsa model bir tahmin üretir ve bu tahmin çoğu zaman uydurulmuş bir değerdir.

Her talimat için en az bir "yoksa" cümlesi yazın:

```text
Faturadaki vergi numarasını yaz. Faturada vergi numarası yoksa yalnızca "yok" yaz; tahmin etme.
Yorum Türkçe değilse duygusunu yine belirle, ama cevabı Türkçe yaz.
```

::: warning Talimatsız bırakılan durumda model uydurabilir
"Metindeki tarihi yaz" talimatına tarihi olmayan bir metin verirseniz, model makul görünen bir tarih uydurabilir. Bu tür uydurmalara halüsinasyon (**hallucination**) denir. Talimata eksik durumda ne yapılacağını yazmak, en ucuz ve en etkili önlemlerden biridir.
:::

## Python ile talimatları incelemek

Talimatlarınızı yazdıktan sonra, en sık görülen sorunları yakalayan basit bir inceleme programı yazabilirsiniz. Aşağıdaki fonksiyon üç şeye bakar: belirsiz sözcükler, yerine ne yapılacağı söylenmemiş yasaklar ve birden çok işi birbirine bağlayan "ve"ler.

```python
import re

belirsiz_sozcukler = ["kısa", "uzun", "güzel", "uygun", "detaylı", "gerekirse", "mümkünse", "biraz", "iyi bir"]
olumsuz_kalip = re.compile(r"\b\w+(ma|me)\b[.!]?$|\basla\b|\bhiçbir zaman\b", re.IGNORECASE)


def talimati_incele(talimat):
    uyarilar = []
    kucuk = talimat.lower()
    for sozcuk in belirsiz_sozcukler:
        if re.search(rf"\b{sozcuk}\b", kucuk):
            uyarilar.append(f"belirsiz sözcük: '{sozcuk}', bir sayı ya da ölçüt verin")
    if olumsuz_kalip.search(talimat.strip()) and "yerine" not in kucuk:
        uyarilar.append("yalnızca yasaklıyor; ne yapılacağını da yazın")
    if kucuk.count(" ve ") >= 2:
        uyarilar.append("birden çok iş istiyor olabilir; adımlara bölün")
    return uyarilar


talimatlar = [
    "Metni kısa ve güzel bir şekilde özetle.",
    "Markdown kullanma.",
    "Markdown yerine düz paragraflar yaz.",
    "Yorumu oku ve duygusunu bul ve ürün adını çıkar ve bir cevap taslağı yaz.",
    "Özeti en fazla 3 cümleyle, Türkçe yaz.",
]

for talimat in talimatlar:
    uyarilar = talimati_incele(talimat)
    print("✓" if not uyarilar else "✗", talimat)
    for uyari in uyarilar:
        print("   -", uyari)
```

```text
✗ Metni kısa ve güzel bir şekilde özetle.
   - belirsiz sözcük: 'kısa', bir sayı ya da ölçüt verin
   - belirsiz sözcük: 'güzel', bir sayı ya da ölçüt verin
✗ Markdown kullanma.
   - yalnızca yasaklıyor; ne yapılacağını da yazın
✓ Markdown yerine düz paragraflar yaz.
✗ Yorumu oku ve duygusunu bul ve ürün adını çıkar ve bir cevap taslağı yaz.
   - birden çok iş istiyor olabilir; adımlara bölün
✓ Özeti en fazla 3 cümleyle, Türkçe yaz.
```

Kodun parçaları şöyle çalışır:

- **`belirsiz_sozcukler`** ölçüt yerine kullanıldığında sorun çıkaran sözcüklerin listesidir. `rf"\b{sozcuk}\b"` her sözcüğü bir düzenli ifadeye çevirir; `\b` sözcük sınırı demektir, böylece "kısaca" gibi sözcükler yerine yalnızca "kısa" yakalanır.
- **`olumsuz_kalip`** talimatın "-ma" ya da "-me" ile biten bir fiille bitip bitmediğine ("kullanma", "yazma") ya da "asla", "hiçbir zaman" içerip içermediğine bakar. Talimatta "yerine" sözcüğü geçiyorsa, yasağın yanında bir seçenek verildiği varsayılır ve uyarı verilmez. Üçüncü talimat bu yüzden geçti.
- **`" ve "` sayımı** en kaba kuraldır: iki ya da daha çok "ve", birden çok iş isteniyor olabileceğinin işaretidir.

Bu program bir dil bilgisi aracı değildir ve yanılabilir. "Yürüme mesafesi" gibi bir ifadeyi yasak sanabilir ya da "en fazla 3 cümle ve 2 örnek" gibi tek bir işi birden çok iş sanabilir. Amacı kesin bir karar vermek değil, prompt'larınızı gözden geçirirken dikkatinizi şüpheli yerlere çekmektir.

## Ölçütleri kodla denetlemek

Ölçülebilir talimatın en büyük yararı, cevabı bir programla denetleyebilmenizdir. Aşağıdaki kod, bir özet talimatının dört ölçütünü küçük fonksiyonlara çevirir ve iki cevabı denetler. Cevaplar bir modelden gelmiyor; denetimin nasıl çalıştığını göstermek için **elle yazıldı**.

```python
import re

olcutler = {
    "en fazla 3 cümle": lambda c: len([p for p in re.split(r"[.!?]+", c) if p.strip()]) <= 3,
    "en fazla 60 sözcük": lambda c: len(c.split()) <= 60,
    "'Özet:' ile başlar": lambda c: c.startswith("Özet:"),
    "madde işareti yok": lambda c: not re.search(r"^\s*[-*•]", c, re.MULTILINE),
}


def denetle(cevap):
    return {ad: kontrol(cevap) for ad, kontrol in olcutler.items()}


cevap_1 = "Özet: Kargo iki gün gecikti. Müşteri iade istiyor."
cevap_2 = "Elbette! İşte özet:\n- Kargo gecikti\n- Müşteri iade istiyor"

for cevap in [cevap_1, cevap_2]:
    print(repr(cevap))
    for ad, sonuc in denetle(cevap).items():
        print("  ", "✓" if sonuc else "✗", ad)
```

```text
'Özet: Kargo iki gün gecikti. Müşteri iade istiyor.'
   ✓ en fazla 3 cümle
   ✓ en fazla 60 sözcük
   ✓ 'Özet:' ile başlar
   ✓ madde işareti yok
'Elbette! İşte özet:\n- Kargo gecikti\n- Müşteri iade istiyor'
   ✓ en fazla 3 cümle
   ✓ en fazla 60 sözcük
   ✗ 'Özet:' ile başlar
   ✗ madde işareti yok
```

`olcutler` sözlüğünde her ölçütün bir adı ve bir denetim fonksiyonu vardır. `lambda c: ...` tek satırlık, adsız bir fonksiyon tanımlar: bir cevap (`c`) alır ve `True` ya da `False` döndürür. `denetle` her ölçütü sırayla çalıştırır ve sonuçları bir sözlükte toplar.

İkinci cevap, talimatı izlemeyen bir modelin sık verdiği türden bir cevaptır: "Elbette!" diye başlar ve madde işaretli bir liste yazar. Madde işareti denetimi `re.MULTILINE` bayrağını kullanır; bu bayrakla `^` işareti yalnızca metnin başını değil, her satırın başını gösterir. Böylece ikinci ve üçüncü satırlardaki `-` işaretleri yakalanır.

<PeInstructionCheckLoopDiagram />

Bu denetimleri uygulamanızda iki yerde kullanırsınız. Canlı sistemde, ölçüte uymayan bir cevabı kullanıcıya göstermeden önce isteği yeniden deneyebilir ya da cevabı düzeltebilirsiniz. Geliştirme sırasında ise bir test kümesindeki bütün cevapları denetler ve hangi ölçütün en sık bozulduğunu görürsünüz. Sık bozulan bir ölçüt, talimatın kendisinin düzeltilmesi gerektiğini gösterir. Bu döngü [Prompt testi](./prompt-testing) konusunda ayrıntılı anlatılır.

::: tip Akılda tutun
Bir ölçütü kodla denetleyemiyorsanız, büyük olasılıkla yeterince belirli yazmamışsınızdır. Her önemli ölçütü küçük bir denetim fonksiyonuna çevirin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Talimat | Instruction | Prompt'un modelden ne yapmasını istediğini söyleyen kısmı. |
| Talimat ayarı | Instruction tuning | Modeli talimat-cevap çiftleriyle eğitip talimatları izlemeyi öğretmek. |
| Ölçüt | Criterion | Cevabın uyup uymadığı denetlenebilen somut kural. |
| Olumsuz talimat | Negative instruction | Neyin yapılmayacağını söyleyen talimat: "Markdown kullanma." |
| Olumlu talimat | Positive instruction | Ne yapılacağını söyleyen talimat: "Düz paragraflar yaz." |
| Talimat yoğunluğu | Instruction density | Bir prompt'taki talimat sayısı; arttıkça her birinin izlenme olasılığı düşer. |
| Halüsinasyon | Hallucination | Modelin gerçeğe dayanmayan ama makul görünen bilgi üretmesi. |
| Düzenli ifade | Regular expression | Metin kalıplarını tarif eden ve aramaya yarayan küçük dil. |

## Özet

::: tip Özet
- İyi bir talimat beş soruyu cevaplar: ne yapılacak (eylem), ne kadar (sınır), kim okuyacak (okur), nasıl görünecek (biçim) ve neden.
- "Kısa", "detaylı", "uygun" gibi sözcükleri sayılara ve gözlenebilir kurallara çevirin. Ölçülebilir talimat hem daha az tahmin gerektirir hem de kodla denetlenebilir.
- İstediğinizi olumlu bir cümleyle söyleyin; bir yasak gerekiyorsa yerine ne yapılacağını da yazın.
- Önemli kuralların yanına bir cümlelik bir neden ekleyin; model kuralı yazılmamış durumlara da taşıyabilir.
- Birden çok işi numaralı adımlara bölün. Çakışabilecek talimatlar için önceliği açıkça yazın.
- Talimat sayısı arttıkça her birinin izlenme olasılığı düşer: 2025'teki bir çalışmada 500 talimatta en iyi modeller %68'de kaldı. Gereksiz kuralları ayıklayın.
- Büyük harfli vurgular yerine kuralın neden izlenmediğini bulun. Her talimat için eksik durumda ne yapılacağını yazın.
:::

## Kaynaklar

- [Anthropic belgeleri: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [OpenAI Cookbook (2025): GPT-4.1 Prompting Guide](https://developers.openai.com/cookbook/examples/gpt4-1_prompting_guide)
- [OpenAI belgeleri: Text generation, mesaj rolleri](https://developers.openai.com/api/docs/guides/text)
- [Jang ve arkadaşları (2022): Can Large Language Models Truly Understand Prompts? A Case Study with Negated Prompts (arXiv)](https://arxiv.org/abs/2209.12711)
- [Jaroslawicz ve arkadaşları (2025): How Many Instructions Can LLMs Follow at Once? (arXiv)](https://arxiv.org/abs/2507.11538)
