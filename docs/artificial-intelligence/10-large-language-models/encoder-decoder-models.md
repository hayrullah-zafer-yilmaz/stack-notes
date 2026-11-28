---
title: Kodlayıcı-kod çözücü modeller (Encoder-Decoder Models)
description: Girdiyi okuyan kodlayıcı ile çıktıyı yazan kod çözücünün birlikte çalıştığı modeller, 2017 Transformer'ındaki kökeni, üç dikkat türü ve maskeleri, Python ile dikkat ızgaraları ve küçük bir üretim döngüsü, kaydırılmış hedeflerle eğitim, T5 ve BART'ın bozma-onarma hedefleri, güçlü ve zayıf yanlar ve bugünkü kullanım alanları.
---

# Kodlayıcı-kod çözücü modeller (Encoder-Decoder Models)

Bir konferansta ardıl çeviri yapan bir tercüman düşünün. Önce konuşmacının cümlesini sonuna kadar dinler, sonra kendi dilinde cümleyi kurar ve konuşurken arada notlarına göz atar. Kodlayıcı-kod çözücü modeller bu iş bölümünü taklit eder: bir parça girdiyi baştan sona okur, öbür parça çıktıyı kelime kelime yazar. Bu sayfada iki parçanın nasıl birlikte çalıştığını, nasıl eğitildiğini ve bugün hangi işlerde tercih edildiğini göreceksiniz.

::: info Bu konuda
- Kodlayıcı-kod çözücü yapının 2017 Transformer'ındaki kökeni
- İki parça, üç dikkat türü: kodlayıcı öz-dikkati, kod çözücü öz-dikkati ve çapraz dikkat
- Python ile üç dikkat ızgarası ve küçük bir üretim döngüsü
- Eğitim: girdi-hedef çiftleri ve bir konum kaydırılmış hedefler
- Ön eğitim hedefleri: T5'in aralık bozması ve BART'ın gürültü giderme yaklaşımı
- Güçlü ve zayıf yanlar, yalnızca kod çözücü modellerle karşılaştırma
- Bugün nerelerde kullanıldıkları ve sık yapılan hatalar
:::

## Ortak kök: Transformer bir kodlayıcı-kod çözücüydü

2017'de yayımlanan "Attention Is All You Need" makalesi, Transformer mimarisini makine çevirisi için tasarladı. Makaleye göre o dönemin en başarılı çeviri modellerinin çoğu zaten iki parçalı bir yapıya sahipti; Transformer bu yapıyı korudu, ama içini tamamen dikkat (**attention**) mekanizmasıyla kurdu. Dikkat, bir token'ın diğer token'lara bakıp onlardan bilgi toplamasını sağlayan mekanizmadır. Token ise modelin metni böldüğü parçadır (Türkçede "belirteç" de denir); bazen bir kelime, bazen bir kelimenin parçasıdır.

Transformer'ın iki parçası şunlardı:

- **Kodlayıcı** (**encoder**): Kaynak cümleyi okur ve her token için bir gömme vektörü (**embedding**) üretir. Gömme vektörü, token'ın cümle içindeki anlamını taşıyan bir sayı listesidir. Bunları tercümanın aldığı notlar gibi düşünebilirsiniz.
- **Kod çözücü** (**decoder**): Bu notlara bakarak hedef cümleyi token token yazar.

Makaledeki temel modelde her iki parçada 6 blok vardı. Sonraki yıllarda araştırmacılar bu iki parçayı ayrı ayrı da kullanmaya başladı:

<LlmTransformerBranchesDiagram />

Bu sayfa ortadaki dalı anlatıyor: iki parçayı birlikte tutan modeller. Bu dalın en bilinen örnekleri orijinal Transformer, T5 ve BART'tır. Diğer iki dal [BERT mimarisi](./bert-architecture) (yalnızca kodlayıcı) ve [Yalnızca kod çözücü modeller](./decoder-only-models) konularında anlatılır.

::: tip Akılda tutun
Kodlayıcı-kod çözücü model iki parçadan oluşur: kodlayıcı girdiyi okuyup her token için bir vektör bırakır, kod çözücü bu vektörlere bakarak çıktıyı yazar. 2017'deki ilk Transformer bu yapıdaydı.
:::

## İki parça, üç dikkat

Transformer makalesi, modelde dikkatin üç farklı şekilde kullanıldığını sayar. Kodlayıcı-kod çözücü modeli anlamanın en kısa yolu bu üç dikkati ayırt etmektir:

1. **Kodlayıcının öz-dikkati** (**encoder self-attention**): Her girdi token'ı, girdideki bütün token'lara bakar. Maske yoktur, çünkü girdinin tamamı en baştan bellidir.
2. **Kod çözücünün öz-dikkati** (**decoder self-attention**): Her çıktı token'ı yalnızca kendisine ve daha önce yazılmış çıktı token'larına bakar. Henüz yazılmamış token'lar bir maskeyle gizlenir. Makale bunu, konumların "sonraki konumlara bakmasını engellemek" diye tarif eder.
3. **Çapraz dikkat** (**cross-attention**, makalede **encoder-decoder attention**): Kod çözücüdeki her konum, kodlayıcının ürettiği bütün vektörlere bakar. Tercümanın konuşurken notlarına göz atması budur.

"Öz" dikkat, bir dizinin kendi token'ları arasındaki dikkattir. "Çapraz" dikkat ise iki farklı dizi arasındadır: kod çözücünün dizisi soru sorar, kodlayıcının dizisi cevap verir.

<LlmEncoderDecoderFlowDiagram />

Şekilde kod çözücünün her bloğunun üç alt katmanı olduğunu görüyorsunuz: maskeli öz-dikkat, çapraz dikkat ve ileri beslemeli ağ. Kodlayıcının bloklarında ise iki alt katman vardır, çünkü bakacağı başka bir dizi yoktur. İleri beslemeli ağ, her token'ın vektörünü ayrı ayrı işleyen küçük bir ağdır; ayrıntısı [Model katmanları](./model-layers) konusunda.

### Python ile üç dikkat ızgarası

Bu üç dikkat türünü, "kim kime bakabilir?" sorusunu cevaplayan ızgaralar olarak çizebiliriz. Her satır bakan token'ı, her sütun bakılan token'ı gösterir. `■` bakabilir, `·` göremez demektir. Örnek, "Ali okula gitti" cümlesinin İngilizceye çevrilmesidir. Kod çözücünün dizisi `<s>` ile başlar; bu, "yazmaya başla" anlamına gelen özel bir başlangıç token'ıdır.

```python
def izgara(satirlar, sutunlar, izin):
    print(" " * 9 + " ".join(f"{s[:6]:>6}" for s in sutunlar))
    for i, satir in enumerate(satirlar):
        hucreler = ["■" if izin(i, j) else "·" for j in range(len(sutunlar))]
        print(f"{satir[:8]:>8} " + " ".join(f"{h:>6}" for h in hucreler))
    print()

kaynak = ["Ali", "okula", "gitti"]
hedef = ["<s>", "Ali", "went", "to", "school"]

print("1) Kodlayıcı öz-dikkati (girdi girdiye bakar):")
izgara(kaynak, kaynak, lambda i, j: True)
print("2) Kod çözücü öz-dikkati (çıktı yalnızca geçmişine bakar):")
izgara(hedef, hedef, lambda i, j: j <= i)
print("3) Çapraz dikkat (her çıktı konumu bütün girdiye bakar):")
izgara(hedef, kaynak, lambda i, j: True)
```

```text
1) Kodlayıcı öz-dikkati (girdi girdiye bakar):
            Ali  okula  gitti
     Ali      ■      ■      ■
   okula      ■      ■      ■
   gitti      ■      ■      ■

2) Kod çözücü öz-dikkati (çıktı yalnızca geçmişine bakar):
            <s>    Ali   went     to school
     <s>      ■      ·      ·      ·      ·
     Ali      ■      ■      ·      ·      ·
    went      ■      ■      ■      ·      ·
      to      ■      ■      ■      ■      ·
  school      ■      ■      ■      ■      ■

3) Çapraz dikkat (her çıktı konumu bütün girdiye bakar):
            Ali  okula  gitti
     <s>      ■      ■      ■
     Ali      ■      ■      ■
    went      ■      ■      ■
      to      ■      ■      ■
  school      ■      ■      ■
```

`izgara` fonksiyonu, satır ve sütun etiketlerini alır ve her hücre için `izin(i, j)` fonksiyonunu sorar. `lambda i, j: True` "her zaman izin ver", `lambda i, j: j <= i` ise "yalnızca kendin ve solundakiler" demektir. `lambda`, Python'da tek satırlık, adsız bir fonksiyon yazmanın kısa yoludur.

Üç ızgaradan çıkan ders şudur:

- Birinci ızgara kare ve tamamen doludur: girdi kendi içinde iki yönlü okunur.
- İkinci ızgara kare ve üçgendir: çıktı yalnızca geçmişine bakar. "went" token'ı, sonra gelecek olan "to" ve "school" token'larını göremez.
- Üçüncü ızgara **dikdörtgendir**: satırlar çıktı token'ları (5 tane), sütunlar girdi token'larıdır (3 tane). Her çıktı konumu girdinin tamamını görür. Bu, çıktı yazılırken girdinin "geleceği" diye bir şey olmamasındandır; girdi zaten bütünüyle bellidir.

::: tip Akılda tutun
Kodlayıcı-kod çözücü modelde üç dikkat vardır: girdi kendi içinde iki yönlü, çıktı kendi içinde tek yönlü (nedensel), çıktıdan girdiye ise tamamen açık (çapraz dikkat).
:::

## Üretim: kodlayıcı bir kez, kod çözücü her token için

Model eğitildikten sonra kullanılırken, yani çıkarım (**inference**) sırasında, iki parça farklı sıklıkta çalışır:

1. Kodlayıcı girdinin tamamını **bir kez** okur ve her girdi token'ı için bir vektör bırakır. Bu vektörlere çoğu zaman **bellek** (**memory**) denir.
2. Kod çözücü `<s>` token'ıyla başlar ve bir sonraki token'ı tahmin eder.
3. Tahmin edilen token, kod çözücünün dizisine eklenir ve kod çözücü yeniden çalışır.
4. Bu döngü, kod çözücü bir bitiş token'ı (`</s>`) üretene kadar sürer.

Aşağıdaki kod bu döngünün iskeletini gösteriyor. Gerçek bir model yerine, hangi geçmişten sonra hangi token'ın geleceğini söyleyen uydurma bir tablo kullanıyoruz. Amaç çeviriyi öğrenmek değil, iki parçanın kaç kez çalıştığını saymak:

```python
ceviri_tablosu = {
    ("<s>",): "Ali",
    ("<s>", "Ali"): "went",
    ("<s>", "Ali", "went"): "to",
    ("<s>", "Ali", "went", "to"): "school",
    ("<s>", "Ali", "went", "to", "school"): "</s>",
}

sayac = {"kodlayici": 0, "kod_cozucu": 0}

def kodla(girdi):
    sayac["kodlayici"] += 1
    return tuple(girdi)                    # gerçek modelde: her token için bir vektör

def bir_adim_coz(bellek, uretilen):
    sayac["kod_cozucu"] += 1
    return ceviri_tablosu[tuple(uretilen)] # gerçek modelde: belleğe ve geçmişe bakarak tahmin

bellek = kodla(["Ali", "okula", "gitti"])
uretilen = ["<s>"]
while uretilen[-1] != "</s>":
    uretilen.append(bir_adim_coz(bellek, uretilen))

print(" ".join(uretilen[1:-1]))  # → Ali went to school
print(sayac)                     # → {'kodlayici': 1, 'kod_cozucu': 5}
```

Kodlayıcı bir kez, kod çözücü beş kez çalıştı: dört kelime ve bir bitiş token'ı için. Girdi ne kadar uzun olursa olsun, bu oran değişmez: girdi bir kez okunur, maliyetin büyük kısmı çıktının uzunluğuna bağlıdır. Bu, uzun bir belgeyi kısa bir özete çevirmek gibi işlerde kodlayıcı-kod çözücü yapının doğal bir avantajıdır.

Her adımda bir sonraki token'ın olasılıklar arasından nasıl seçileceği ayrı bir konudur. En olası token'ı seçmek [Açgözlü kod çözme](./greedy-decoding), birkaç adayı birlikte izlemek [Işın araması](./beam-search) konusunda anlatılır. Işın araması özellikle çeviri ve özetleme gibi kodlayıcı-kod çözücü işlerinde sık kullanılır.

::: tip Akılda tutun
Üretim sırasında kodlayıcı girdiyi bir kez okur. Kod çözücü ise her çıktı token'ı için bir kez çalışır ve her seferinde kodlayıcının bıraktığı belleğe bakar.
:::

## Eğitim: girdi-hedef çiftleri

Kodlayıcı-kod çözücü bir model, **girdi-hedef çiftleri** ile eğitilir: bir Türkçe cümle ve onun İngilizcesi, bir haber ve onun özeti, bir soru ve onun cevabı. Model girdiyi okur ve hedefi token token tahmin etmeye çalışır. Her tahmin doğru cevapla karşılaştırılır ve hata miktarına göre parametreler biraz düzeltilir. Parametreler, modelin eğitim sırasında ayarlanan sayılarıdır; ayrıntısı [Model parametreleri](./model-parameters) konusunda.

Eğitimin bir inceliği vardır. Üretim sırasında kod çözücü kendi yazdığı token'ları girdi olarak alır. Eğitim sırasında ise kod çözücüye **doğru hedef token'ları, bir konum sağa kaydırılmış olarak** verilir:

| Kod çözücünün girdisi | `<s>` | Ali | went | to | school |
| --- | --- | --- | --- | --- | --- |
| Tahmin etmesi gereken | Ali | went | to | school | `</s>` |

Transformer makalesi bunu, kod çözücünün girdisinin bir konum kaydırıldığını ve maskeyle birlikte her tahminin yalnızca önceki konumlara dayandığını söyleyerek anlatır. Bu düzenin iki faydası vardır:

- Model, önceki adımda yanlış bir token üretse bile, eğitimde her zaman doğru geçmişten devam eder. Hatalar birbirini katlamaz.
- Maske sayesinde beş tahminin beşi de aynı geçişte, paralel olarak yapılabilir. Eğitim, üretimdeki gibi adım adım ilerlemek zorunda kalmaz.

Doğru geçmişi bu şekilde vermeye **öğretmen zorlaması** (**teacher forcing**) da denir. Bedeli, eğitim ile kullanım arasında küçük bir fark yaratmasıdır: model eğitimde hiç kendi hatalarından devam etmeyi görmez.

::: tip Akılda tutun
Eğitimde kod çözücü, doğru hedefin bir konum kaydırılmış halini girdi olarak alır ve her konumda bir sonraki hedef token'ı tahmin eder. Maske sayesinde bütün konumlar aynı anda eğitilir.
:::

## Ön eğitim hedefleri: boz ve onar

Orijinal Transformer, çeviri için hazırlanmış etiketli cümle çiftleriyle eğitildi. Bu tür veriler pahalıdır ve sınırlıdır. Sonraki kodlayıcı-kod çözücü modeller, BERT ve GPT'nin yaptığı gibi, önce büyük miktarda **etiketsiz** metinle ön eğitildi. Ama bunun için etiketsiz metinden girdi-hedef çiftleri üretmenin bir yolu gerekiyordu. Ortak çözüm şuydu: metni boz, modelden onu onarmasını iste.

**T5 (Ekim 2019)** aralık bozmayı kullandı. Metindeki token'ların yaklaşık %15'i, ortalama 3 token'lık parçalar halinde silinir; girdide her parçanın yerine bir nöbetçi token kalır, hedef yalnızca silinen parçalardan oluşur. Ayrıntısı ve Python benzetimi [T5 mimarisi](./t5-architecture) konusunda.

**BART (Ekim 2019)**, Lewis ve arkadaşlarının yayımladığı bir modeldir. Makale BART'ı bir **gürültü giderici** (**denoising**) model olarak tarif eder: metin bir gürültü fonksiyonuyla bozulur, model özgün metni baştan sona yeniden yazmayı öğrenir. Makale birkaç bozma yöntemini denedi ve en iyi sonucu ikisinin birlikte verdiğini buldu:

- **Cümle karıştırma:** Bir belgedeki cümlelerin sırası rastgele değiştirilir.
- **Metin doldurma** (**text infilling**): Metindeki bazı parçalar, her biri **tek bir** maske token'ıyla değiştirilir. Model, maskenin yerinde kaç token eksik olduğunu da tahmin etmek zorundadır.

| | T5 | BART |
| --- | --- | --- |
| Bozma | Parçaları sil, yerine nöbetçi koy | Parçaları tek maskeyle değiştir, cümleleri karıştır |
| Hedef | Yalnızca silinen parçalar | Özgün metnin tamamı |
| Hedefin uzunluğu | Kısa | Girdi kadar |

BART makalesi, bu yapının hem BERT'i (iki yönlü kodlayıcı) hem GPT'yi (soldan sağa kod çözücü) genelleştirdiğini söyler. Makaleye göre BART, özellikle metin üretimi gerektiren işlerde, örneğin özetleme ve diyalogda, o günün en iyi sonuçlarını aldı; anlama görevlerinde ise aynı eğitim kaynaklarıyla RoBERTa ile denk sonuçlar verdi.

::: tip Akılda tutun
Kodlayıcı-kod çözücü modeller etiketsiz metinle "boz ve onar" yöntemiyle ön eğitilir. T5 yalnızca silinen parçaları, BART ise özgün metnin tamamını yeniden yazdırır.
:::

## Güçlü ve zayıf yanlar

Kodlayıcı-kod çözücü yapı, 2019 civarında birçok araştırmacının en güçlü seçenek olarak gördüğü yapıydı. T5 makalesinin kendi düzeneğindeki karşılaştırmada, bu yapı aynı hesap yükündeki tek yığınlı modelleri geçti. Bugün ise genel amaçlı LLM'lerin neredeyse hepsi yalnızca kod çözücüdür. İki durumu da anlamak için güçlü ve zayıf yanları birlikte görmek gerekir.

**Güçlü yanlar:**

- **Girdi iki yönlü okunur.** Kodlayıcıda her girdi token'ı bütün girdiyi görür. Bir cümlenin anlamı sonundaki bir kelimeye bağlıysa, kodlayıcı bunu baştan bilir.
- **Hesap yükü bölünür.** T5 makalesinin hesabına göre, L bloklu bir kodlayıcı ve L bloklu bir kod çözücüden oluşan model, 2L bloklu tek yığınlı bir dil modeli kadar parametre taşır ama L bloklu bir modele yakın hesap yükü getirir. Kodlayıcı yalnızca girdiyi, kod çözücü yalnızca çıktıyı işler.
- **Net girdi-çıktı işleri için doğaldır.** Çeviri, özetleme, bir metinden bilgi çıkarma gibi işlerde neyin girdi neyin çıktı olduğu bellidir.

**Zayıf yanlar:**

- **Girdi ile çıktı arasında kesin bir sınır gerekir.** Uzun bir sohbette bu sınır bulanıktır: önceki cevaplar girdi midir, çıktı mıdır? Her yeni mesajda bütün sohbetin kodlayıcıdan yeniden geçirilmesi gerekir.
- **İki yığın, iki ayrı uzunluk sınırı.** Model hem girdi hem çıktı için ayrı en fazla uzunluk taşır. Tek yığınlı modelde ise girdi ve çıktı aynı bağlam penceresini paylaşır.
- **Ön eğitim hedefi serbest metin üretimine doğrudan hazırlamaz.** Boşluk doldurarak ön eğitilmiş bir model, "bu metni devam ettir" sorusuna, sonraki token tahminiyle eğitilmiş bir model kadar doğal cevap vermez.

2022'de yayımlanan ve BigScience topluluğunun yürüttüğü bir çalışma, bu tartışmaya iki yönlü bir cevap verdi. Çalışmaya göre:

- Yalnızca etiketsiz metinle ön eğitimden sonra, hiç örnek göstermeden ölçüldüğünde en iyi sonucu **yalnızca kod çözücü**, sonraki token tahminiyle eğitilmiş modeller verdi.
- Ön eğitimin ardından çok sayıda görevle ince ayar yapıldığında ise en iyi sonucu **maskeli dil modeli hedefiyle eğitilmiş kodlayıcı-kod çözücü** modeller verdi.

Yani "hangisi daha iyi?" sorusunun cevabı, modeli nasıl kullanacağınıza bağlıdır. Genel amaçlı, prompt ile yönlendirilen modeller için tek yığın daha uygun çıktı. Bu gelişme [Yalnızca kod çözücü modeller](./decoder-only-models) konusunda anlatılır.

::: tip Akılda tutun
Kodlayıcı-kod çözücü modeller, girdisi ve çıktısı net olan dönüşüm işlerinde güçlüdür. Girdi ile çıktının iç içe geçtiği, prompt ile yönlendirilen genel amaçlı kullanımda ise yalnızca kod çözücü modeller öne geçti.
:::

## Bugün nerelerde kullanılır?

Kasım 2026 itibarıyla en büyük genel amaçlı sohbet modelleri yalnızca kod çözücüdür, ama kodlayıcı-kod çözücü yapı ortadan kalkmadı:

- **Çeviri ve özetleme:** Bu işler yapının doğduğu alandır. Girdi uzun, çıktı ise girdiye sıkı sıkıya bağlıdır.
- **Küçük, göreve özel modeller:** T5 ve Flan-T5 gibi açık modeller, tek bir görev için ince ayarlanıp düşük maliyetle çalıştırılır.
- **Çok dilli işler:** mT5 gibi çok dilli sürümler, 101 dili kapsayan verilerle ön eğitildi. Çok dilli modeller [Çok dilli modeller](./multilingual-models) konusunda anlatılır.

Bir projede yapı seçerken şu soruyu sorabilirsiniz: "Girdim belli ve tam mı, çıktım ona sıkı sıkıya bağlı mı?" Cevap evetse kodlayıcı-kod çözücü bir model iyi bir adaydır. Görev açık uçluysa, çok adımlı bir sohbetse ya da modelden prompt içindeki örneklerden öğrenmesi bekleniyorsa, yalnızca kod çözücü bir model daha uygundur.

## Sık yapılan hatalar

::: warning Kodlayıcı ile kod çözücüyü iki ayrı model sanmak
Kodlayıcı ve kod çözücü, aynı modelin iki parçasıdır ve birlikte eğitilir. Kod çözücü, belirli bir kodlayıcının ürettiği vektörleri okumayı öğrenmiştir. Bir modelin kodlayıcısını başka bir modelin kod çözücüsüyle değiştirmek, iki parçayı birlikte yeniden eğitmeden çalışmaz.
:::

::: warning Kodlayıcının da maskeli olduğunu sanmak
"Transformer'da gelecek gizlenir" bilgisi yalnızca kod çözücünün öz-dikkati için doğrudur. Kodlayıcı girdinin tamamını iki yönlü görür; çapraz dikkatte de kod çözücü girdinin tamamına bakar. Maskeyi her yere uygulamak, modelin girdiyi anlama gücünü boş yere azaltır.
:::

::: warning Girdi ve çıktı sınırlarını karıştırmak
Kodlayıcı-kod çözücü modellerde girdi ve çıktı için ayrı uzunluk sınırları vardır. Bir özetleme modeline uzun bir belge verdiğinizde, girdi sınırını aşan kısım çoğu zaman sessizce kesilir ve model belgenin yalnızca başını özetler. Hem girdi hem çıktı sınırını modelin belgelerinden kontrol edin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kodlayıcı | encoder | Girdinin tamamını okuyup her token için bir vektör üreten parça. |
| Kod çözücü | decoder | Çıktıyı token token yazan, geleceği göremeyen parça. |
| Kodlayıcı öz-dikkati | encoder self-attention | Girdi token'larının birbirine iki yönlü baktığı dikkat. |
| Kod çözücü öz-dikkati | decoder self-attention | Çıktı token'larının yalnızca geçmişe baktığı maskeli dikkat. |
| Çapraz dikkat | cross-attention | Kod çözücünün kodlayıcı çıktısına baktığı dikkat. |
| Bellek | memory | Kodlayıcının girdi için bıraktığı vektörler. |
| Öğretmen zorlaması | teacher forcing | Eğitimde kod çözücüye doğru geçmişin verilmesi. |
| Gürültü giderme | denoising | Bozulmuş metinden özgün metni geri kurmayı öğrenme. |
| Metin doldurma | text infilling | Parçaları tek bir maskeyle değiştirip onarmayı isteyen bozma yöntemi. |
| Girdi-hedef çifti | input-target pair | Modelin okuyacağı metin ile yazması gereken metin. |

## Özet

::: tip Özet
- Kodlayıcı-kod çözücü modelde kodlayıcı girdiyi okur, kod çözücü çıktıyı yazar. 2017 Transformer'ı bu yapıdaydı.
- Üç dikkat vardır: girdi içinde iki yönlü, çıktı içinde nedensel, çıktıdan girdiye çapraz dikkat.
- Üretimde kodlayıcı bir kez, kod çözücü her çıktı token'ı için bir kez çalışır.
- Eğitimde kod çözücüye doğru hedef bir konum kaydırılarak verilir; maske sayesinde bütün konumlar aynı anda eğitilir.
- Ön eğitim "boz ve onar" ile yapılır: T5 silinen parçaları, BART özgün metnin tamamını yeniden yazdırır.
- Yapı net girdi-çıktı işlerinde güçlüdür. 2022 tarihli bir çalışmaya göre ince ayar sonrası en iyi, örneksiz kullanımda ise yalnızca kod çözücüden geride kaldı.
:::

## Kaynaklar

- [Vaswani vd., Attention Is All You Need (arXiv:1706.03762)](https://arxiv.org/abs/1706.03762)
- [Raffel vd., Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer (arXiv:1910.10683)](https://arxiv.org/abs/1910.10683)
- [Lewis vd., BART: Denoising Sequence-to-Sequence Pre-training (arXiv:1910.13461)](https://arxiv.org/abs/1910.13461)
- [Wang vd., What Language Model Architecture and Pretraining Objective Work Best for Zero-Shot Generalization? (arXiv:2204.05832)](https://arxiv.org/abs/2204.05832)
