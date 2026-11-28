---
title: Özyinelemeli parçalama (Recursive Chunking)
description: Paragraf, satır, sözcük ve karakter ayraçlarını sırayla deneyerek bölmek, LangChain RecursiveCharacterTextSplitter'ın ayraçları ve Markdown ayarı (langchain-text-splitters 1.2.0), algoritmanın standart kütüphaneyle yazılması, örnek metinde yalnız kalan başlık ve kopan kuyruk, boyutu belge yapısına göre seçmek, nokta ayracının Türkçede yanlış sınırlar üretmesi, örtüşmenin yalnızca aynı bölüm içinde oluşması ve tuzaklar.
---

# Özyinelemeli parçalama (Recursive Chunking)

Sabit boyutlu bölme metne bakmadan keser; yapıya göre bölme ise anlamlı sınırlar verir ama boyutları kontrol edemez. Özyinelemeli parçalama ikisini birleştirir: önce en büyük doğal sınırdan (paragraf) böler, bir parça hala çok uzunsa onu bir sonraki daha küçük sınırdan (satır, sonra sözcük) böler ve küçük parçaları boyut sınırına kadar yeniden birleştirir. RAG sistemlerinde en sık kullanılan başlangıç yöntemidir. Bu sayfada algoritmayı standart kütüphaneyle yazacak, örnek metindeki çıktısını satır satır okuyacak ve ayarlarını belgeye göre nasıl seçeceğinizi göreceksiniz.

::: info Bu konuda
- Fikir: önce büyük sınırlar, gerekirse küçükler
- LangChain'in özyinelemeli bölücüsü (tarihli)
- Algoritmayı standart kütüphaneyle yazmak
- Örnek metnin çıktısını okumak
- Boyutu belgenin yapısına göre seçmek
- Ayraç listesini belgeye uydurmak
- Örtüşme nasıl davranır?
- Tuzaklar
:::

## Fikir: önce büyük sınırlar, gerekirse küçükler

Özyinelemeli bölücü bir ayraç (**separator**) listesiyle çalışır. Liste büyükten küçüğe sıralanır: boş satır (paragraf sonu), satır sonu, boşluk (sözcük sınırı) ve en sonda boş dize (her karakter). Bölücü metinde geçen ilk ayracı bulur ve metni ondan böler. Ortaya çıkan parçalardan boyut sınırını aşan varsa, o parça listenin geri kalanıyla yeniden bölünür. Fonksiyon kendi kendini çağırdığı için bu yönteme özyinelemeli (**recursive**) denir. Greg Kamradt'ın parçalama yöntemlerini basitten karmaşığa sıraladığı "5 Levels of Text Splitting" defterinde bu yöntem, sabit karakter bölmenin hemen ardından gelen ikinci düzeydir.

<RagRecursiveChunkingSeparatorsDiagram />

Bölmenin yanında ikinci bir adım vardır: birleştirme. Paragraflara bölünen bir metinde birçok paragraf tek başına çok kısadır. Bölücü bu kısa parçaları, boyutu aşmadıkları sürece aynı ayraçla yeniden birleştirir. Sonuçta her parça boyut sınırının altında kalır ve mümkün olduğunca büyük doğal birimlerden (önce paragraflar, sonra satırlar, en son sözcükler) oluşur.

## LangChain'in özyinelemeli bölücüsü

Bu yöntemin en bilinen uygulaması LangChain'in `RecursiveCharacterTextSplitter` sınıfıdır. Aşağıdaki bilgiler `langchain-text-splitters` paketinin 1.2.0 sürümünün kaynak kodundan ve LangChain belgelerinden (Aralık 2026) alındı:

- **Varsayılan ayraçlar:** `["\n\n", "\n", " ", ""]`. Belgeler amacı "bütün paragrafları (sonra cümleleri, sonra sözcükleri) mümkün olduğunca uzun süre bir arada tutmak" diye anlatır.
- **Boyut ve örtüşme:** `chunk_size` ve `chunk_overlap`, `length_function` ile ölçülür; varsayılan fonksiyon `len`, yani karakter sayısıdır. Ortak sınıfın varsayılanları 4.000 ve 200'dür.
- **Ayracı tutmak:** Bu sınıfta `keep_separator=True` varsayılandır; ayraç atılmaz, bir sonraki parçanın başına eklenir. `strip_whitespace=True` da parçaların başındaki ve sonundaki boşlukları temizler.
- **Dile göre ayraçlar:** `from_language` metodu, Markdown, Python, HTML gibi biçimler için hazır listeler verir. Markdown listesi önce başlıkları (`"\n#{1,6} "` düzenli ifadesi), sonra kod bloğu sonlarını ve yatay çizgileri, en son paragraf, satır, boşluk ve karakteri dener.
- **Sözcük sınırı olmayan diller:** Belgeler Çince, Japonca ve Tayca gibi sözcükleri boşlukla ayırmayan diller için varsayılan listenin sözcükleri bölebileceğini söyler ve noktalama ile sıfır genişlikli boşluk gibi ek ayraçlar önerir. Türkçe sözcükleri boşlukla ayırdığı için bu sorun Türkçede yoktur; Türkçenin zorluğu cümle sınırındadır.

Bu sayfadaki kodlar [Belgeyi parçalama](./document-chunking) sayfasındaki örnek metni kullanır. Metni bir kez `METIN` değişkenine koyalım; sonraki bütün bloklar aynı dosyada bu değişkenle çalışır:

```python
METIN = """# İzin ve çalışma politikası

## Yıllık izin
Çalışanlar her yıl 14 iş günü yıllık izin kullanır. Beş yılını dolduranlarda bu süre 20 iş gününe çıkar. Yıllık izin talebi en az 3 iş günü önce sisteme girilir.

Yarım gün izin de kullanılabilir. Sabah yarısı 09.00-13.00 arasıdır.

## Hastalık izni
Hastalık izninde doktor raporu zorunludur. İşyeri hekimi Dr. Selin Aksoy raporu onaylar. Rapor en geç 2 gün içinde İK birimine iletilir. Sözleşmenin 15. maddesine göre rapor e-posta, kargo vb. yollarla gönderilebilir.

## Uzaktan çalışma
Uzaktan çalışma haftada en fazla 2 gündür. Uzaktan çalışanlara aylık 1.500 TL ekipman desteği ödenir. Uzaktan bağlantı için VPN istemcisinin 3.5 ya da daha yeni sürümü kullanılır."""
```

LangChain ile kullanımı kısadır. Aşağıdaki kodu `langchain-text-splitters` 1.2.0 ile çalıştırdık:

```python
from langchain_text_splitters import RecursiveCharacterTextSplitter

bolucu = RecursiveCharacterTextSplitter(chunk_size=200, chunk_overlap=0)
parcalar = bolucu.split_text(METIN)
print(len(parcalar), [len(p) for p in parcalar])
```

```text
7 [28, 176, 68, 16, 192, 24, 198]
```

Yedi parça çıktı. Bu sayıların nereden geldiğini anlamak için algoritmayı kendimiz yazalım.

## Algoritmayı standart kütüphaneyle yazmak

Aşağıdaki iki fonksiyon LangChain'in algoritmasını sadeleştirilmiş biçimde izler. Tek bilinçli fark şudur: ayracı parçanın başında tutmak yerine atıyoruz ve birleştirirken geri koyuyoruz. Bu örnek metin için sonuç aynıdır; aşağıdaki çıktıyı LangChain 1.2.0'ın çıktısıyla karşılaştırdık ve bu sayfadaki bütün ayarlarda (200, örtüşmeli 200 ve 300 karakter) parçaların birebir aynı olduğunu gördük.

```python
def birlestir(bolumler, ayrac, boyut, ortusme):
    parcalar, simdiki, toplam = [], [], 0
    for bolum in bolumler:
        ek = len(ayrac) if simdiki else 0
        if simdiki and toplam + ek + len(bolum) > boyut:
            parcalar.append(ayrac.join(simdiki).strip())
            while simdiki and (toplam > ortusme or toplam + len(ayrac) + len(bolum) > boyut):
                toplam -= len(simdiki[0]) + (len(ayrac) if len(simdiki) > 1 else 0)
                simdiki.pop(0)
        simdiki.append(bolum)
        toplam += len(bolum) + (len(ayrac) if len(simdiki) > 1 else 0)
    if simdiki:
        parcalar.append(ayrac.join(simdiki).strip())
    return [p for p in parcalar if p]


def ozyinelemeli_bol(metin, ayraclar, boyut, ortusme=0):
    ayrac, kalanlar = ayraclar[-1], []
    for i, aday in enumerate(ayraclar):
        if aday == "" or aday in metin:
            ayrac, kalanlar = aday, ayraclar[i + 1:]
            break
    bolumler = [b for b in (metin.split(ayrac) if ayrac else list(metin)) if b]

    sonuc, uygunlar = [], []
    for bolum in bolumler:
        if len(bolum) < boyut:
            uygunlar.append(bolum)
            continue
        if uygunlar:
            sonuc.extend(birlestir(uygunlar, ayrac, boyut, ortusme))
            uygunlar = []
        if kalanlar:
            sonuc.extend(ozyinelemeli_bol(bolum, kalanlar, boyut, ortusme))
        else:
            sonuc.append(bolum)
    if uygunlar:
        sonuc.extend(birlestir(uygunlar, ayrac, boyut, ortusme))
    return sonuc


VARSAYILAN = ["\n\n", "\n", " ", ""]
for i, parca in enumerate(ozyinelemeli_bol(METIN, VARSAYILAN, 200)):
    print(f"{i} ({len(parca)}) {parca!r}")
```

```text
0 (28) '# İzin ve çalışma politikası'
1 (176) '## Yıllık izin\nÇalışanlar her yıl 14 iş günü yıllık izin kullanır. Beş yılını dolduranlarda bu süre 20 iş gününe çıkar. Yıllık izin talebi en az 3 iş günü önce sisteme girilir.'
2 (68) 'Yarım gün izin de kullanılabilir. Sabah yarısı 09.00-13.00 arasıdır.'
3 (16) '## Hastalık izni'
4 (192) 'Hastalık izninde doktor raporu zorunludur. İşyeri hekimi Dr. Selin Aksoy raporu onaylar. Rapor en geç 2 gün içinde İK birimine iletilir. Sözleşmenin 15. maddesine göre rapor e-posta, kargo vb.'
5 (24) 'yollarla gönderilebilir.'
6 (198) '## Uzaktan çalışma\nUzaktan çalışma haftada en fazla 2 gündür. Uzaktan çalışanlara aylık 1.500 TL ekipman desteği ödenir. Uzaktan bağlantı için VPN istemcisinin 3.5 ya da daha yeni sürümü kullanılır.'
```

`ozyinelemeli_bol` üç iş yapar:

- **Ayraç seçer.** Listede sırayla ilerler ve metinde geçen ilk ayracı seçer. `kalanlar`, seçilen ayraçtan sonraki daha küçük ayraçlardır. Boş dize (`""`) her zaman seçilebilir; o durumda `list(metin)` metni karakterlerine ayırır.
- **Böler ve ayıklar.** Metni seçilen ayraçtan böler. Boyuttan kısa bölümler `uygunlar` listesinde birikir. Boyutu aşan bir bölüm geldiğinde önce biriken kısa bölümler `birlestir` ile parçalara dönüştürülür, sonra uzun bölüm `kalanlar` listesiyle yeniden bölünür. Bu, fonksiyonun kendini çağırdığı yerdir. Küçük ayraç kalmadıysa bölüm olduğu gibi bırakılır.
- **Sırayı korur.** Kısa bölümler uzun bir bölümden önce birleştirildiği için parçalar metindeki sırayla çıkar.

`birlestir` kısa bölümleri sırayla bir "mevcut parça" listesinde (`simdiki`) toplar ve `toplam` değişkeninde uzunluğu, aralarına girecek ayraçlarla birlikte izler. Bir sonraki bölüm sınırı aşacaksa mevcut parçayı kapatır. Sonra `while` döngüsüyle mevcut parçanın başından bölüm atar: kalan uzunluk örtüşme sınırının altına inene kadar. Kalan bölümler bir sonraki parçanın başı, yani örtüşme olur. Örtüşme 0 ise döngü her şeyi atar ve yeni parça boş başlar.

## Örnek metnin çıktısını okumak

Yedi parçanın her birinin bir hikayesi var. Algoritmanın izlediği yol aşağıdaki şekilde:

<RagRecursiveChunkingTreeDiagram />

Metinde boş satır (`"\n\n"`) geçtiği için ilk bölme paragraflardan yapıldı ve beş bölüm çıktı: başlık (28 karakter), Yıllık izin bölümü (176), "Yarım gün" paragrafı (68), Hastalık izni bölümü (233) ve Uzaktan çalışma bölümü (198).

- **0 numaralı parça yalnızca başlık.** İlk iki bölüm birleşseydi `28 + 2 + 176 = 206` karakter olurdu; 200'ü aştığı için başlık tek başına kaldı.
- **1 ve 2 numaralı parçalar ayrı.** `176 + 2 + 68 = 246` de sınırı aşıyor.
- **3 numaralı parça yalnızca bir başlık satırı.** Hastalık izni bölümü 233 karakter olduğu için satır sonundan (`"\n"`) yeniden bölündü: 16 karakterlik başlık satırı ve 216 karakterlik gövde. Gövde de sınırı aşınca sözcüklerden bölündü. Başlık, gövdesinden ayrı bir parça olarak kaldı.
- **4 ve 5 numaralı parçalar.** Gövdenin sözcükleri 192 karaktere kadar toplandı; sonraki iki sözcük ("yollarla gönderilebilir.") sığmadı ve 24 karakterlik ayrı bir parça oldu.
- **6 numaralı parça.** Uzaktan çalışma bölümü 198 karakterle sınırın altında kaldı ve bütün olarak tek parça oldu.

İki sorun göze çarpıyor. 3 numaralı parça, "## Hastalık izni" yazısından başka bir şey içermiyor; bu parçanın vektörü neredeyse anlamsızdır ve getirilirse bağlama hiçbir bilgi taşımaz. 4 numaralı parça ise başlığını kaybetti; içinde "hastalık" sözcüğü geçtiği için bu örnekte sorun olmuyor, ama birçok belgede gövde başlığı tekrar etmez. 5 numaralı parça ise iki sözcükten ibaret bir kuyruktur: "yollarla gönderilebilir." tek başına neyin gönderildiğini söylemez.

::: tip Akılda tutun
Özyinelemeli bölücü bir bölümü sınıra sığmadığı için alt düzeyden bölerken başlığı gövdesinden ayırabilir ve kısa kuyruklar bırakabilir. Çıktıyı mutlaka gözle inceleyin: yalnızca başlıktan ya da birkaç sözcükten oluşan parçalar uyarı işaretidir.
:::

## Boyutu belgenin yapısına göre seçmek

Aynı metni 300 karakterle bölelim:

```python
for i, parca in enumerate(ozyinelemeli_bol(METIN, VARSAYILAN, 300)):
    print(f"{i} ({len(parca)}) {parca[:50]!r}")
```

```text
0 (276) '# İzin ve çalışma politikası\n\n## Yıllık izin\nÇalış'
1 (234) '## Hastalık izni\nHastalık izninde doktor raporu zo'
2 (198) '## Uzaktan çalışma\nUzaktan çalışma haftada en fazl'
```

Üç parça çıktı ve her biri tam olarak bir bölüm oldu. Hastalık izni bölümü (233 karakter) artık sınırın altında kaldığı için hiç bölünmedi ve başlığıyla birlikte durdu. Başlığın tek başına kalması ve kuyruk sorunu ortadan kalktı.

Buradan çıkan ders şudur: özyinelemeli bölücü, boyut sınırı belgenin tipik bölüm uzunluğundan biraz büyük olduğunda en iyi sonucu verir. Sınır tipik bölümden küçükse, bölücü neredeyse her bölümü alt düzeylerden böler ve yapı kaybolur. Kendi belgelerinizdeki bölüm ve paragraf uzunluklarının dağılımına bakın ve boyutu ona göre seçin. Bu seçim [Parça boyutu](./chunk-size) sayfasındaki kesinlik ve bütçe dengesiyle birlikte düşünülmelidir: bölümleriniz binlerce token'sa bölüm başına bir parça çok büyük kalır.

## Ayraç listesini belgeye uydurmak

Varsayılan liste paragraftan sonra doğrudan satıra ve sözcüğe iner; arada cümle düzeyi yoktur. Cümleyi korumak için listeye `". "` eklemek ilk akla gelen çözümdür. Chroma'nın Temmuz 2024 tarihli değerlendirmesinde de yazarlar varsayılan listeye `"."`, `"?"` ve `"!"` ekledi ve bunun sonuçları iyileştirdiğini bildirdi. Ama Türkçede nokta yalnızca cümle sonunda kullanılmaz. Hastalık izni paragrafını `". "` ayracıyla bölelim:

```python
hastalik = METIN.split("## Hastalık izni\n")[1].split("\n\n")[0]
for parca in hastalik.split(". "):
    print(repr(parca))
```

```text
'Hastalık izninde doktor raporu zorunludur'
'İşyeri hekimi Dr'
'Selin Aksoy raporu onaylar'
'Rapor en geç 2 gün içinde İK birimine iletilir'
'Sözleşmenin 15'
'maddesine göre rapor e-posta, kargo vb'
'yollarla gönderilebilir.'
```

Paragraf dört cümleden oluşuyor ama yedi parçaya bölündü. "Dr." bir kısaltma, "15." bir sıra sayısı, "vb." de bir kısaltmadır; üçü de `". "` ayracıyla cümle sonu sanıldı. Özyinelemeli bölücü bu bölümleri yeniden birleştirdiği için metin kaybolmaz, ama parça sınırı bu yanlış "cümle sonlarından" birine düşebilir. Cümle düzeyinde güvenilir bir bölme için kısaltmaları ve sıra sayılarını tanıyan bir cümle bölücü gerekir ([Cümle tabanlı parçalama](./sentence-based-chunking)).

Markdown gibi yapılı belgeler için başlık ayracını listenin en başına koymak (LangChain'deki `Language.MARKDOWN` listesinde olduğu gibi) bölümlerin başlıkla başlamasını sağlar. Ama başlığın gövdeden ayrılması sorununu tek başına çözmez: bir bölüm sınırı aşarsa alt düzeylerden yine bölünür. Bu sorunun kalıcı çözümü, başlık yolunu her parçaya üst veri ve metin öneki olarak taşımaktır; bu [Hiyerarşik parçalama](./hierarchical-chunking) sayfasının konusudur.

::: tip Akılda tutun
Ayraç listesine `". "` eklemek Türkçede "Dr.", "vb." ve "15." gibi yerlerde yanlış cümle sınırları üretir. Cümle düzeyinde bölmek istiyorsanız basit bir ayraç yerine Türkçe kısaltmaları tanıyan bir cümle bölücü kullanın.
:::

## Örtüşme nasıl davranır?

Şimdi 200 karakterlik bölmeye 50 karakter örtüşme ekleyelim:

```python
for i, parca in enumerate(ozyinelemeli_bol(METIN, VARSAYILAN, 200, ortusme=50)):
    print(f"{i} ({len(parca)}) {parca[:60]!r}")
```

```text
0 (28) '# İzin ve çalışma politikası'
1 (176) '## Yıllık izin\nÇalışanlar her yıl 14 iş günü yıllık izin kul'
2 (68) 'Yarım gün izin de kullanılabilir. Sabah yarısı 09.00-13.00 a'
3 (16) '## Hastalık izni'
4 (192) 'Hastalık izninde doktor raporu zorunludur. İşyeri hekimi Dr.'
5 (68) '15. maddesine göre rapor e-posta, kargo vb. yollarla gönderi'
6 (198) '## Uzaktan çalışma\nUzaktan çalışma haftada en fazla 2 gündür'
```

Yalnızca 5 numaralı parça değişti: artık 4 numaralı parçanın son 43 karakterini ("15. maddesine göre rapor e-posta, kargo vb.") tekrar ediyor ve 68 karakter. Öteki parçalar arasında hiç örtüşme yok. Nedeni algoritmada: örtüşme `birlestir` içinde, aynı listedeki bölümler arasında kurulur. Paragraflardan gelen parçalar ayrı `birlestir` çağrılarında üretildiği için birbirini tekrar etmez. Yalnızca Hastalık izni gövdesinin sözcüklerinden üretilen 4 ve 5 numaralı parçalar aynı çağrıdan çıktı.

Bu davranışın anlamı şudur: özyinelemeli bölücüde örtüşme, doğal sınırlarda (paragraf, bölüm) değil, yalnızca bir bölüm zorla küçük birimlerden bölündüğünde devreye girer. Zaten doğal sınırdan bölünen parçalar arasında tekrar gerekmez. Örtüşmenin genel bedeli ve faydası [Parça örtüşmesi](./chunk-overlap) sayfasında anlatılıyor.

## Tuzaklar

::: warning Boyutun karakterle ölçüldüğünü unutmak
`RecursiveCharacterTextSplitter` varsayılan olarak karakter sayar. Gömme modelinizin sınırı token'la verildiği için, Türkçe metinde karakterle ayarlanmış bir parça beklediğinizden çok daha fazla token tutabilir. LangChain bu durum için `from_tiktoken_encoder` ve `from_huggingface_tokenizer` metotlarını sunar; bunlar uzunluğu token'la ölçen bir bölücü kurar ([Token tabanlı parçalama](./token-based-chunking)).
:::

::: warning Son ayraç olan boş dize sözcükleri böler
Listenin son elemanı `""` her karakteri ayrı bir bölüm yapar. Boşluk içermeyen ve sınırdan uzun bir dize (uzun bir bağlantı, base64 ile kodlanmış bir veri, bir kod satırı) karakter karakter bölünür ve anlamsız parçalar çıkar. Bu tür içerikleri parçalamadan önce temizleyin ya da ayrı işleyin ([Belge temizleme](./document-cleaning)) ve çıktıda boşluk içermeyen uzun parçaları arayın.
:::

::: warning Kısa parçaları ve yalnız başlıkları atlamak
Yalnızca bir başlıktan ya da iki üç sözcükten oluşan parçalar indekste yer tutar, getirildiklerinde bağlama bilgi taşımaz ve ilk k listesinde daha yararlı bir parçanın yerini alır. Parçalamadan sonra en kısa parçaları listeleyin. Boyut sınırını artırmak, başlığı her parçaya önek olarak eklemek ya da çok kısa parçaları komşusuyla birleştirmek bu sorunu azaltır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Özyinelemeli parçalama | recursive chunking | Ayraçları büyükten küçüğe deneyerek ve gerekirse kendini yeniden çağırarak bölmek. |
| Ayraç | separator | Metnin bölündüğü dize: boş satır, satır sonu, boşluk. |
| Birleştirme | merging | Kısa bölümleri boyut sınırına kadar tek parçada toplamak. |
| Uzunluk fonksiyonu | length function | Parça uzunluğunu ölçen fonksiyon; LangChain'de varsayılanı `len`. |
| Kuyruk | tail | Bir bölümün sonunda kalan ve tek başına anlam taşımayan kısa parça. |
| Düzenli ifade | regular expression | Metin içinde desen aramak için kullanılan dil; LangChain'in Markdown ayraçları böyledir. |

## Özet

::: tip Özet
- Özyinelemeli bölücü ayraçları büyükten küçüğe dener (paragraf, satır, sözcük, karakter), sınırı aşan bölümleri bir sonraki ayraçla yeniden böler ve kısa bölümleri sınıra kadar birleştirir.
- LangChain'in `RecursiveCharacterTextSplitter` sınıfı (`langchain-text-splitters` 1.2.0) varsayılan olarak `["\n\n", "\n", " ", ""]` ayraçlarını kullanır ve karakter sayar; `from_language` Markdown gibi biçimler için hazır listeler verir.
- Standart kütüphaneyle yazdığımız sürüm, örnek metinde LangChain ile aynı yedi parçayı verdi: yalnız kalan bir başlık ve 24 karakterlik bir kuyruk dahil.
- Boyut belgenin tipik bölüm uzunluğundan biraz büyük seçildiğinde (örnekte 300 karakter) her bölüm tek parça olur ve yapı korunur.
- `". "` ayracı Türkçede "Dr.", "15." ve "vb." gibi yerlerde yanlış cümle sınırı üretir; cümle düzeyi için Türkçeyi tanıyan bir cümle bölücü gerekir.
- Örtüşme yalnızca aynı bölümden üretilen parçalar arasında oluşur; doğal sınırlardaki parçalar birbirini tekrar etmez.
:::

## Kaynaklar

- [LangChain: Recursive text splitter belgesi](https://docs.langchain.com/oss/python/integrations/splitters/recursive_text_splitter)
- [LangChain: RecursiveCharacterTextSplitter başvuru sayfası](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter)
- [LangChain: langchain-text-splitters kaynak kodu, character.py (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/character.py)
- [LangChain: langchain-text-splitters kaynak kodu, base.py (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py)
- [Smith ve Troynikov (2024): Evaluating Chunking Strategies for Retrieval (Chroma Research)](https://www.trychroma.com/research/evaluating-chunking)
- [Kamradt: 5 Levels of Text Splitting (GitHub)](https://github.com/FullStackRetrieval-com/RetrievalTutorials/blob/main/tutorials/LevelsOfTextSplitting/5_Levels_Of_Text_Splitting.ipynb)
