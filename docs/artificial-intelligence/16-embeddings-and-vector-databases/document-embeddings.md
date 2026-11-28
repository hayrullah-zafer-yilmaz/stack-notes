---
title: Belge gömme vektörleri (Document Embeddings)
description: Uzun belgeleri vektöre çevirmenin sorunları, modelin uzunluk sınırı ve anlamın seyrelmesi, sabit boyutlu, örtüşmeli, başlığa ve paragrafa göre parçalama, parça boyutu seçimi, parçalara üst veri eklemek, parça vektörlerinin ortalaması ile parça başına saklama, geç parçalama ve standart kütüphaneyle parçalayıcılar.
---

# Belge gömme vektörleri (Document Embeddings)

Bir cümleyi vektöre çevirmek kolaydır; peki on sayfalık bir sözleşmeyi, bir ürün kılavuzunu ya da bir yardım merkezinin bütün sayfalarını? Gömme modellerinin okuyabildiği metin uzunluğu sınırlıdır ve tek bir vektör, uzun bir belgedeki bütün konuları birden iyi taşıyamaz. Bu sayfada uzun belgeleri parçalara bölmeyi, parça boyutunu seçmeyi ve belge düzeyinde arama yapmanın yollarını göreceksiniz.

::: info Bu konuda
- Uzun belgelerin iki sorunu: kesilme ve seyrelme
- Parçalama yolları: sabit boyut, örtüşme, yapıya göre
- Parça boyutu nasıl seçilir?
- Her parçaya üst veri eklemek
- Ortalama vektör mü, parça başına vektör mü?
- Geç parçalama
- Tuzaklar ve güvenlik
:::

## Uzun belgelerin iki sorunu

[Cümle gömme vektörleri](./sentence-embeddings) konusunda gördüğünüz modeller, bir cümleyi ya da kısa bir paragrafı tek bir vektöre çevirmek için eğitilir. Bir belgenin tamamını aynı modele verdiğinizde iki sorun çıkar.

**1. Kesilme.** Her modelin okuyabildiği en fazla token sayısı vardır. `all-MiniLM-L6-v2` model kartına göre (2026) bu sınır 256 alt sözcük parçasıdır ve daha uzun girdiler varsayılan olarak kesilir. On sayfalık bir belgenin yalnızca ilk paragrafı vektöre girer, gerisi hiç okunmaz ve hata mesajı da çıkmaz. Daha uzun girdi kabul eden modeller de vardır, ama her modelin bir sınırı vardır.

**2. Seyrelme.** Sınır sorun olmasa bile, tek bir vektör sabit sayıda sayıdan oluşur. Bir yardım merkezi sayfası kargo, iade ve ödeme konularını birlikte anlatıyorsa, vektörü bu üç konunun bir karışımı olur. "İade nasıl yapılır?" sorusu bu karışıma ancak kısmen benzer; belgenin iade kısmı ne kadar net olursa olsun, kargo ve ödeme kısımları benzerliği aşağı çeker.

Bu iki sorunun ortak çözümü, belgeyi daha küçük parçalara (**chunk**) bölmek ve her parçayı ayrı bir vektöre çevirmektir. Bu işleme parçalama (**chunking**) denir.

::: tip Akılda tutun
Uzun bir belgeyi tek vektöre çevirmek iki sorun doğurur: modelin sınırını aşan kısım sessizce kesilir, sığan kısımda ise konular birbirine karışıp seyrelir. Çözüm, belgeyi parçalara bölüp her parçayı ayrı vektöre çevirmektir.
:::

## Parçalama yolları

<VecChunkingStrategiesDiagram />

### Sabit boyutlu parçalar ve örtüşme

En basit yol, metni eşit uzunlukta parçalara bölmektir. Uzunluk karakter, sözcük ya da token olarak ölçülebilir. Gerçek sistemlerde token saymak en doğrusudur, çünkü modelin sınırı token cinsindendir; standart kütüphaneyle token sayamayacağımız için aşağıdaki örnek sözcük sayıyor.

Sabit boyutlu parçalamanın sorunu, sınırların anlamı umursamamasıdır: bir cümle, hatta "kargo ücreti" gibi bir ifade iki parçanın arasında bölünebilir. Bunu azaltmak için parçalar örtüşmeli (**overlap**) yapılır: her parça, bir öncekinin son birkaç sözcüğüyle başlar.

```python
def sabit_parcala(metin, boyut=8, ortusme=3):
    if ortusme >= boyut:
        raise ValueError("örtüşme, parça boyutundan küçük olmalı")
    sozcukler = metin.split()
    adim = boyut - ortusme
    parcalar = []
    for bas in range(0, len(sozcukler), adim):
        parcalar.append(" ".join(sozcukler[bas:bas + boyut]))
        if bas + boyut >= len(sozcukler):
            break
    return parcalar


metin = ("İade talebinizi sipariş tarihinden itibaren 14 gün içinde oluşturabilirsiniz. "
         "Ürün kullanılmamış ve orijinal ambalajında olmalıdır. "
         "Kargo ücreti iade sebebi bizden kaynaklanıyorsa tarafımızca karşılanır.")

print(len(metin.split()), "sözcük")
for i, p in enumerate(sabit_parcala(metin), 1):
    print(i, p)
print()
for i, p in enumerate(sabit_parcala(metin, ortusme=0), 1):
    print(i, p)
print(sabit_parcala(metin, boyut=5, ortusme=5))
# ✗ ValueError: örtüşme, parça boyutundan küçük olmalı
```

```text
23 sözcük
1 İade talebinizi sipariş tarihinden itibaren 14 gün içinde
2 14 gün içinde oluşturabilirsiniz. Ürün kullanılmamış ve orijinal
3 kullanılmamış ve orijinal ambalajında olmalıdır. Kargo ücreti iade
4 Kargo ücreti iade sebebi bizden kaynaklanıyorsa tarafımızca karşılanır.

1 İade talebinizi sipariş tarihinden itibaren 14 gün içinde
2 oluşturabilirsiniz. Ürün kullanılmamış ve orijinal ambalajında olmalıdır. Kargo
3 ücreti iade sebebi bizden kaynaklanıyorsa tarafımızca karşılanır.
```

Kodu adım adım okuyalım:

- `adim`, bir parçanın başından sonrakinin başına kaç sözcük atlanacağıdır: 8 - 3 = 5. Her parça 8 sözcüktür ve bir öncekinin son 3 sözcüğünü tekrar eder.
- Döngü 0, 5, 10, ... konumlarından başlayan dilimleri alır. Bir parça metnin sonuna ulaştığında `break` ile durur; böylece sonda yalnızca tekrar eden sözcüklerden oluşan gereksiz bir parça üretilmez.
- Örtüşme boyuttan küçük değilse `adim` sıfır ya da negatif olur ve döngü hiç ilerlemez. Fonksiyon bu durumu en başta `ValueError` ile reddeder; son satır bu hatayı gösteriyor.

İki çıktıyı karşılaştırın. Örtüşmesiz bölmede 2. parça "Kargo" sözcüğüyle bitiyor, 3. parça "ücreti" ile başlıyor: "kargo ücreti" ifadesi iki parçaya bölündü ve hiçbir parça onu tam taşımıyor. Örtüşmeli bölmede 4. parça "Kargo ücreti iade sebebi ..." diye eksiksiz başlıyor. Bedeli de görünür: örtüşmeyle 23 sözcük 4 parçaya (toplam 31 sözcük), örtüşmesiz 3 parçaya bölündü. Örtüşme, saklanacak vektör sayısını ve vektöre çevirme maliyetini artırır.

### Yapıya göre parçalar

Belgelerin çoğunun bir yapısı vardır: başlıklar, paragraflar, liste maddeleri. Bu yapıyı izleyen parçalar, genellikle sabit boyutlu parçalardan daha anlamlıdır, çünkü yazar konuları zaten başlık ve paragraflarla ayırmıştır. Aşağıdaki kod bir Markdown belgesini başlıklarına göre böler ve her parçaya hangi başlık altında durduğunu yazar:

```python
belge = """# Yardım merkezi
## Kargo
Siparişler 2 iş günü içinde kargoya verilir.
Kargo takip numarası e-postayla gönderilir.

## İade
İade talebi 14 gün içinde oluşturulmalıdır.

Ürün kullanılmamış olmalıdır.
## Ödeme
Kredi kartı ve havale kabul edilir."""


def basliga_gore_parcala(metin, belge_kimligi):
    parcalar = []
    yol = []
    satirlar = []

    def kaydet():
        govde = " ".join(s for s in satirlar if s.strip())
        if govde:
            parcalar.append({"belge": belge_kimligi, "baslik": " > ".join(yol),
                             "sira": len(parcalar), "metin": govde})
        satirlar.clear()

    for satir in metin.splitlines():
        if satir.startswith("#"):
            kaydet()
            duzey = len(satir) - len(satir.lstrip("#"))
            yol[duzey - 1:] = [satir.lstrip("#").strip()]
        else:
            satirlar.append(satir)
    kaydet()
    return parcalar


for parca in basliga_gore_parcala(belge, "yardim.md"):
    print(parca)
```

```text
{'belge': 'yardim.md', 'baslik': 'Yardım merkezi > Kargo', 'sira': 0, 'metin': 'Siparişler 2 iş günü içinde kargoya verilir. Kargo takip numarası e-postayla gönderilir.'}
{'belge': 'yardim.md', 'baslik': 'Yardım merkezi > İade', 'sira': 1, 'metin': 'İade talebi 14 gün içinde oluşturulmalıdır. Ürün kullanılmamış olmalıdır.'}
{'belge': 'yardim.md', 'baslik': 'Yardım merkezi > Ödeme', 'sira': 2, 'metin': 'Kredi kartı ve havale kabul edilir.'}
```

Kod şöyle çalışıyor:

- Fonksiyon belgeyi satır satır okur. `#` ile başlayan bir satır yeni bir başlıktır: o ana kadar toplanan satırlar `kaydet()` ile bir parça olarak kaydedilir.
- `duzey`, satırın başındaki `#` sayısıdır: `#` birinci, `##` ikinci düzey başlık. `yol[duzey - 1:] = [...]` başlık yolunu günceller: ikinci düzey yeni bir başlık geldiğinde, eski ikinci düzey başlığın yerine geçer ama birinci düzey başlık ("Yardım merkezi") korunur.
- `kaydet` boş satırları atar, kalan satırları birleştirir ve parçayı bir sözlük olarak listeye ekler. Yalnızca başlıktan oluşan "Yardım merkezi" bölümünün gövdesi boş olduğu için parça üretilmedi.
- Her parça, metninin yanında hangi belgeden geldiğini, başlık yolunu ve belgedeki sırasını taşır.

İade bölümündeki iki paragraf, araya boş satır girdiği halde aynı parçada kaldı, çünkü ikisi de aynı başlığın altında. Paragrafa göre bölmek isteseydiniz boş satırları da sınır sayabilirdiniz. Gerçek belgelerde bir bölüm çok uzunsa, yapıya göre bölmeyi sabit boyutlu bölmeyle birleştirmek yaygın bir yoldur: önce başlıklara göre bölün, sınırı aşan bölümleri ayrıca sabit boyutlu, örtüşmeli parçalara ayırın.

Başka yollar da vardır. Cümle sınırlarına göre bölmek, art arda gelen ve vektörleri birbirine benzeyen cümleleri birleştiren "anlamsal" parçalama ya da bir LLM'e belgeyi bölümlere ayırtmak bunlardan bazılarıdır. Hangisinin daha iyi olduğu belgelerinize bağlıdır ve ölçmeden bilinemez.

::: tip Akılda tutun
Önce belgenin kendi yapısını (başlık, paragraf) kullanın; çok uzun bölümleri sabit boyutlu ve örtüşmeli parçalara ayırın. Örtüşme, sınırda bölünen ifadeleri korur ama saklama maliyetini artırır.
:::

## Parça boyutu nasıl seçilir?

Parça boyutu bir dengedir:

| | Küçük parçalar (bir iki cümle) | Büyük parçalar (birkaç paragraf) |
| --- | --- | --- |
| İsabet | Vektör tek bir fikre odaklanır; sorguyla eşleşen fikir net bulunur | Birkaç konu bir vektörde karışır, seyrelme artar |
| Bağlam | "Bu süre", "o ürün" gibi ifadeler neye işaret ettiğini kaybeder | Parça kendi başına anlaşılır |
| Sınır | Modelin uzunluk sınırına takılmaz | Sınırı aşıp kesilebilir |
| Maliyet | Çok sayıda vektör: daha çok bellek ve vektöre çevirme işi | Daha az vektör |

İyi bir başlangıç noktası, parçaların modelin sınırının rahatça altında kalması ve her parçanın tek başına okunduğunda anlaşılır olmasıdır. Ardından birkaç boyutu, kendi belgeleriniz ve gerçek sorgularınızla deneyip sonuçları ölçün. Ölçme yolları [Gömme değerlendirme](./embedding-evaluation) konusunda anlatılır.

Parçaların bir LLM'e verileceği RAG sistemlerinde parça boyutu ayrıca modelin bağlam penceresini de etkiler. RAG, [RAG bölümünde](../17-retrieval-augmented-generation/) ayrıntılı anlatılıyor; parça boyutunun seçimi için [Parça boyutu](../17-retrieval-augmented-generation/chunk-size) konusuna bakın.

::: warning Parçayı belgeden koparmak
"Bu süre 14 gündür." cümlesi tek başına bir parça olursa, vektörü "süre" ile ilgili her soruya benzeyebilir, ama neyin süresi olduğunu bilmez. Parça kendi başına anlaşılmıyorsa, metninin başına belge başlığını ve bölüm başlığını eklemek sık kullanılan bir yoldur: "Yardım merkezi > İade: Bu süre 14 gündür." Böylece vektör, parçanın hangi bağlamda durduğunu da taşır.
:::

## Her parçaya üst veri eklemek

Yukarıdaki başlık parçalayıcı her parçaya `belge`, `baslik` ve `sira` alanlarını ekledi. Bu bilgilere üst veri (**metadata**) denir ve parçalamanın ayrılmaz bir parçasıdır:

- **Belge kimliği**, aramada bir parça bulunduğunda kullanıcıya hangi belgeyi göstereceğinizi söyler. Aynı belgeden gelen birden fazla parçayı birleştirmeye de yarar.
- **Başlık yolu ve sıra**, bulunan parçanın komşu parçalarını getirmeyi ya da sonucu "Yardım merkezi > İade" diye göstermeyi sağlar.
- **Tarih, dil, erişim yetkisi** gibi alanlar, aramayı daraltmaya yarar: "yalnızca 2026 belgeleri", "yalnızca bu kullanıcının görebildiği belgeler". Bu konu [Üst veri filtreleme](./metadata-filtering) sayfasında anlatılır.

## Ortalama vektör mü, parça başına vektör mü?

Bir belgeyi parçaladıktan sonra iki yol vardır:

1. **Belge vektörü**: Parça vektörlerinin ortalamasını alıp belge başına tek bir vektör saklamak. Az yer tutar ve "bu belge genel olarak neyle ilgili?" sorusuna cevap verir.
2. **Parça başına vektör**: Her parçanın vektörünü ayrı saklamak ve sorguyu parçalarla karşılaştırmak. Bir belgenin puanı, en çok benzeyen parçasının puanı olarak alınabilir.

<VecChunkVsAverageDiagram />

Farkı görmek için [Gömme vektörleri](./embeddings) sayfasındakine benzer oyuncak bir gömme fonksiyonu kullanalım. Fonksiyonun üç ekseni var: kargo, iade ve ödeme. Gerçek bir model değildir; yalnızca fikri göstermek için anahtar sözcük sayar.

```python
import math

eksenler = [
    {"kargo", "kargoya", "takip", "teslimat"},
    {"iade", "geri", "değişim", "kullanılmamış"},
    {"kart", "kredi", "havale", "ödeme"},
]


def oyuncak_gomme(metin):
    sozcukler = metin.lower().replace(".", "").replace(",", "").split()
    v = [sum(s in eksen for s in sozcukler) for eksen in eksenler]
    uzunluk = math.sqrt(sum(x * x for x in v)) or 1.0
    return [x / uzunluk for x in v]


def kosinus(a, b):
    nokta = sum(x * y for x, y in zip(a, b))
    ua, ub = math.sqrt(sum(x * x for x in a)), math.sqrt(sum(y * y for y in b))
    return nokta / (ua * ub) if ua and ub else 0.0


belgeler = {
    "yardım": ["Siparişler kargoya verilir, takip numarası gönderilir.",
               "İade talebi 14 gün içinde, ürün kullanılmamış olmalı.",
               "Kredi kart ve havale ile ödeme kabul edilir."],
    "değişim": ["Değişim ve iade için ürünü kargo ile geri gönderin."],
}
sorgu = oyuncak_gomme("iade nasıl yapılır")

for ad, parcalar in belgeler.items():
    vektorler = [oyuncak_gomme(p) for p in parcalar]
    ortalama = [sum(s) / len(vektorler) for s in zip(*vektorler)]
    en_iyi = max(kosinus(sorgu, v) for v in vektorler)
    print(f"{ad:8} ortalama vektör: {kosinus(sorgu, ortalama):.2f}   en iyi parça: {en_iyi:.2f}")
```

```text
yardım   ortalama vektör: 0.58   en iyi parça: 1.00
değişim  ortalama vektör: 0.95   en iyi parça: 0.95
```

`oyuncak_gomme` her eksenden kaç anahtar sözcük geçtiğini sayar ve vektörü birim uzunluğa getirir. `kosinus` iki vektör arasındaki açıya bakan benzerliği hesaplar ([Kosinüs benzerliği](./cosine-similarity)); vektörlerden biri sıfırsa 0 döndürür. Döngü her belge için iki puan hesaplar: parça vektörlerinin ortalamasıyla benzerlik ve en benzer parçanın benzerliği.

"yardım" belgesinde iade sorusunun cevabını birebir veren bir parça var ve o parçanın benzerliği 1,00. Ama üç parçanın ortalaması alındığında kargo ve ödeme parçaları vektörü başka yönlere çekiyor; benzerlik 0,58'e düşüyor. "değişim" belgesi ise tek parçalık, iade ve kargodan birlikte söz eden bir cümle: 0,95.

Sonuç olarak sıralama yer değiştiriyor. Ortalama vektörle "değişim" belgesi önde (0,95 > 0,58), parça başına aramada "yardım" belgesi önde (1,00 > 0,95). Kullanıcının sorusunu doğrudan cevaplayan parça "yardım" belgesinde olduğu için, bu örnekte parça başına arama daha doğru sonucu veriyor.

Bu yüzden arama ve RAG sistemlerinde parça başına vektör saklamak yaygın yoldur. Belge vektörleri ise "bu belgeye benzeyen belgeleri bul", belgeleri konulara göre kümelemek ya da çok kaba bir ilk eleme yapmak gibi işlerde işe yarar. Vektörlerin nasıl saklandığı [Vektör depolama](./vector-storage) konusunda anlatılır.

::: tip Akılda tutun
Parça vektörlerinin ortalaması, belgenin genel konusunu verir ama tek bir parçadaki net cevabı seyreltir. Belirli sorulara cevap arıyorsanız parça başına vektör saklayın ve belgeyi en iyi parçasının puanıyla değerlendirin.
:::

## Geç parçalama

Parçalamanın bir yan etkisi, her parçanın belgenin geri kalanını görmeden vektöre çevrilmesidir. "Şehrin nüfusu 3,85 milyonu aşar" cümlesi tek başına bir parça olursa, hangi şehirden söz edildiğini vektör bilmez.

Michael Günther ve arkadaşlarının Eylül 2024'te arXiv'de yayımladığı "Late Chunking" çalışması bu sorun için geç parçalama (**late chunking**) yöntemini önerdi. Yöntem, uzun girdileri okuyabilen ve ortalama havuzlama kullanan gömme modelleri için tasarlandı:

1. **Olağan (erken) parçalama**: Metin önce parçalara bölünür, her parça modelden **ayrı ayrı** geçirilir ve kendi token vektörlerinin ortalaması alınır.
2. **Geç parçalama**: Metnin tamamı (ya da modele sığan en büyük kısmı) modelden **bir kez** geçirilir; her token'ın vektörü bütün belgeyi görerek oluşur. Parça sınırları ancak bundan sonra uygulanır: her parçanın vektörü, kendi aralığındaki token vektörlerinin ortalamasıdır.

<VecLateChunkingDiagram />

Makaledeki örnekte, Berlin hakkındaki bir Wikipedia metni cümlelere bölündü ve her cümlenin "Berlin" sorgusuna benzerliği ölçüldü. "Its more than 3.85 million inhabitants ..." (Onun 3,85 milyonu aşan nüfusu ...) cümlesinin benzerliği olağan parçalamada 0,7084, geç parçalamada 0,8249 oldu. "The city is also one of the states of Germany" (Şehir aynı zamanda Almanya'nın eyaletlerinden biridir) cümlesininki 0,7535'ten 0,8498'e çıktı. "Berlin" adını zaten içeren ilk cümlede ise fark çok küçüktü (0,8486'dan 0,8495'e). Yazarlara göre geç parçalama, "Berlin" bilgisini "its" ve "the city" gibi ifadelerin vektörlerine taşıdı.

Makale, birkaç getirme veri kümesi ve modelin ortalamasında geç parçalamanın sonuçları nDCG@10 adlı sıralama ölçüsünde 1,5 ile 1,9 puan arasında iyileştirdiğini bildirdi ve ek eğitim gerektirmediğini vurguladı. Kazanç küçük parçalarda daha belirgindi; bazı görevlerde büyük parçalarla olağan parçalama daha iyi sonuç verdi. Yöntemin bir koşulu da vardır: belgenin tamamını tek seferde okuyabilen, uzun bağlamlı bir gömme modeli gerekir.

::: tip Akılda tutun
Olağan parçalamada her parça belgenin geri kalanını görmeden vektöre çevrilir. Geç parçalama önce bütün belgeyi modelden geçirir, sonra parça vektörlerini oluşturur; böylece "o", "bu şehir" gibi ifadeler belgenin bağlamını taşır.
:::

## Tuzaklar ve güvenlik

::: warning Tabloları ve kodu düz metin gibi bölmek
Sabit boyutlu bir parçalayıcı bir tabloyu satırlarının ortasından, bir kod bloğunu da bir fonksiyonun ortasından bölebilir. Ortaya çıkan parçalarda başlık satırı ya da fonksiyon adı kaybolur ve vektörler anlamsızlaşır. Tabloları, kod bloklarını ve listeleri parçalamadan önce ayırt edin; bunları bütün olarak ya da başlık satırını her parçaya tekrar ekleyerek bölün.
:::

::: warning Parçalama ayarlarını değiştirip eski vektörleri tutmak
Parça boyutunu, örtüşmeyi ya da parçalama yöntemini değiştirdiğinizde, eski parçalar ve vektörler artık yeni ayarlarla uyumsuzdur. Aynı belge hem eski hem yeni parçalarla iki kez bulunabilir. Ayarları değiştirdiğinizde bütün belgeleri yeniden parçalayıp yeniden vektöre çevirin ve hangi ayarla üretildiklerini üst veri olarak saklayın. Bu konu [Gömme kayması](./embedding-drift) sayfasında ele alınır.
:::

::: danger Parçalar belgenin erişim kurallarını kaybetmemeli
Bir belgeyi parçalara böldüğünüzde, belgenin "yalnızca insan kaynakları görebilir" gibi erişim kuralları kendiliğinden parçalara geçmez. Bir arama sisteminde bu kurallar parçalara üst veri olarak eklenmezse, gizli bir belgenin bir parçası yetkisiz bir kullanıcının arama sonucunda görünebilir. Her parçaya, geldiği belgenin erişim bilgisini ekleyin ve aramayı her zaman bu bilgiye göre filtreleyin ([Üst veri filtreleme](./metadata-filtering)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Belge gömme vektörü | Document embedding | Bir belgenin tamamını temsil eden vektör. |
| Parça | Chunk | Bir belgenin ayrı ayrı vektöre çevrilen küçük bölümü. |
| Parçalama | Chunking | Belgeyi parçalara bölme işlemi. |
| Örtüşme | Overlap | Art arda gelen parçaların paylaştığı ortak metin. |
| Kesilme | Truncation | Modelin sınırını aşan girdinin fazlasının atılması. |
| Üst veri | Metadata | Bir parçanın metni dışındaki bilgiler: belge kimliği, başlık, tarih, yetki. |
| Geç parçalama | Late chunking | Önce belgenin tamamını modelden geçirip sonra parça vektörlerini oluşturmak. |
| Getirme | Retrieval | Bir sorguya uygun belgeleri ya da parçaları bulup getirmek. |

## Özet

::: tip Özet
- Uzun bir belgeyi tek vektöre çevirmek iki sorun doğurur: sınırı aşan kısım sessizce kesilir (`all-MiniLM-L6-v2` için 256 alt sözcük parçası), sığan kısımda konular seyrelir.
- Belgeler parçalara bölünür: sabit boyutlu (tercihen örtüşmeli) ya da başlık ve paragraf gibi yapıya göre. İkisini birleştirmek yaygındır.
- Parça boyutu isabet, bağlam, sınır ve maliyet arasında bir dengedir; kendi verinizle ölçerek seçin.
- Her parçaya belge kimliği, başlık yolu, sıra ve erişim bilgisi gibi üst veriler ekleyin.
- Parça vektörlerinin ortalaması net cevapları seyreltir; arama için parça başına vektör saklamak yaygındır.
- Geç parçalama (2024) belgenin tamamını modelden bir kez geçirip parça vektörlerini sonra oluşturur ve parçaların bağlamı kaybetmesini azaltır.
- Parçalar, geldikleri belgenin erişim kurallarını taşımalıdır.
:::

## Kaynaklar

- [Hugging Face: sentence-transformers/all-MiniLM-L6-v2 model kartı](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)
- [Günther ve arkadaşları (2024): Late Chunking: Contextual Chunk Embeddings Using Long-Context Embedding Models (arXiv)](https://arxiv.org/abs/2409.04701)
- [Reimers ve Gurevych (2019): Sentence-BERT (arXiv)](https://arxiv.org/abs/1908.10084)
