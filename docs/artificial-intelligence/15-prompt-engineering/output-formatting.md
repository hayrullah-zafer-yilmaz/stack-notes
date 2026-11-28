---
title: Çıktı biçimlendirme (Output Formatting)
description: Cevabın biçimini prompt'ta tanımlamak, çıktı biçimi merdiveni (serbest metin, tek etiket, satır biçimi, JSON, şemaya bağlı çıktı), biçim tarifinin dört parçası, Python ile etiket normalleştirme ve Türkçe büyük küçük harf tuzağı, satır biçimini ayrıştırmak, sayı ve tarih biçimleri, eksik bilgi, uzunluk ve kesilme, ne zaman JSON'a geçileceği.
---

# Çıktı biçimlendirme (Output Formatting)

Modelden aldığınız cevap bazen bir insanın okuyacağı bir paragraftır, bazen de bir programın tek satırla okuyup kullanacağı bir değer. İkincisinde cevabın **biçimi** içeriği kadar önemlidir: "iade" yerine "İade talebi." yazan bir model, içerik doğru olsa bile programınızı bozar. Çıktı biçimlendirme (**output formatting**), cevabın şeklini prompt'ta açıkça tanımlamak ve cevabı programla güvenle okunabilir hale getirmektir. Bu sayfada hangi biçimi seçeceğinizi, biçimi nasıl tarif edeceğinizi ve gelen cevabı kodla nasıl okuyacağınızı göreceksiniz.

::: info Bu konuda
- Çıktıyı kim okuyacak: insan mı, program mı?
- Çıktı biçimi merdiveni: serbest metinden şemaya bağlı JSON'a
- Bir biçim tarifinin dört parçası
- Python ile etiket okuma ve normalleştirme
- "Anahtar: değer" satırlarını ayrıştırmak
- Sayılar, tarihler ve eksik bilgi
- Uzunluk sınırı ve kesilen cevaplar
- Ne zaman JSON'a ve API düzeyindeki yapılandırılmış çıktıya geçmeli?
:::

## Çıktıyı kim okuyacak?

Biçimi seçmeden önce tek bir soruyu cevaplayın: bu cevabı kim okuyacak?

- **Bir insan okuyacaksa** (bir sohbet penceresi, bir e-posta taslağı, bir rapor), biçim okunabilirlik içindir. Başlıklar, kısa paragraflar, gerekirse bir liste. Küçük biçim farkları sorun değildir.
- **Bir program okuyacaksa** (bir yönlendirme kuralı, bir veritabanı kaydı, bir başka prompt'un girdisi), biçim bir sözleşmedir. Program "iade" bekliyorsa, "İade" bile bir hatadır.

Çoğu gerçek sistemde ikisi birlikte bulunur: cevabın bir kısmı programa (ekip, öncelik), bir kısmı insana (özet) gider. Bu durumda bile programın okuyacağı kısım kesin bir biçimle tarif edilmelidir. Bir prompt'un bölümleri içinde "Çıktı biçimi" bölümünün yeri [Yapılandırılmış prompt](./structured-prompting) konusunda anlatılıyor.

::: tip Akılda tutun
Cevabı bir program okuyacaksa, biçim bir zevk meselesi değil, bir sözleşmedir. Sözleşmeyi prompt'ta yazın, kodda denetleyin.
:::

## Çıktı biçimi merdiveni

Modelden isteyebileceğiniz biçimleri, ne kadar kolay ayrıştırıldıklarına göre bir merdiven gibi sıralayabilirsiniz:

<PeOutputFormatLadderDiagram />

1. **Serbest metin.** Paragraf ya da Markdown. İnsan içindir. Programın okuması gerekmiyorsa en doğal seçimdir. Markdown çıktısının riskleri [Markdown prompt'u](./markdown-prompting) konusunda.
2. **Tek etiket.** Cevap, önceden belirlenmiş birkaç sözcükten biridir: `iade`, `fatura`, `teknik`, `diger`. Sınıflandırma işlerinin çoğu için yeterlidir.
3. **Satır biçimi.** Her satırda bir alan: `Ekip: iade`, `Oncelik: 2`. Birkaç basit alanı JSON'a gerek kalmadan taşır.
4. **Prompt ile istenen JSON.** İç içe alanlar, listeler, birden fazla kayıt. Ayrıntılar [JSON prompt'u](./json-prompting) konusunda.
5. **Şemaya bağlı JSON.** Biçimi API garanti eder. Ayrıntılar [Şema tabanlı prompt](./schema-based-prompting) konusunda.

Sağa doğru gittikçe ayrıştırma kolaylaşır ve hatalar azalır, ama prompt'u ve kodu hazırlamak biraz daha emek ister. Tek bir etiketin yeteceği yerde JSON istemek gereksizdir: JSON'un kendisi de bozulabilir, ve model `{"ekip": "iade"}` yazmak için tek sözcükten fazla token harcar.

## Bir biçim tarifinin dört parçası

"Cevabı kısa tut" bir biçim tarifi değildir. İyi bir biçim tarifi dört soruyu cevaplar:

1. **Şekil:** Cevap neye benzeyecek? Tek sözcük mü, üç satır mı, bir tablo mu?
2. **İzin verilen değerler:** Bir alan hangi değerleri alabilir? Bir liste mi, bir sayı aralığı mı, serbest metin mi?
3. **Eksik durum:** Bilgi girdide yoksa ne yazılacak?
4. **Fazlası:** Cevaptan önce ya da sonra başka bir şey yazılabilir mi?

Bu dört parçayı içeren bir tarif şöyle görünür:

```text
Cevabını tam olarak şu üç satır olarak yaz, başka hiçbir şey yazma:

Ozet: <en fazla iki cümle>
Ekip: <iade, fatura, teknik ya da diger>
Tutar: <ondalık ayırıcı olarak nokta kullanılan sayı, örneğin 1249.90; metinde tutar yoksa YOK>

Örnek:
Ozet: Ürün kargoda ezilmiş. Müşteri iade istiyor.
Ekip: iade
Tutar: YOK
```

Tarifte şunlara dikkat edin. Alan adları ASCII harflerle yazıldı (`Ozet`), böylece kodun eşleştirmesi kolaylaştı. Her alanın izin verilen değerleri açıkça listelendi. "Tutar" için hem sayının nasıl yazılacağı hem de tutar yoksa ne yazılacağı belirtildi. Sondaki örnek, tarifin somut bir halini gösteriyor. Model bir şablonu tarif etmekten çok bir örneği taklit etmekte iyidir. Örneklerle biçim gösterme [Tek örnekli prompt](./one-shot-prompting) konusunda ayrıntılı anlatılıyor.

Anthropic'in prompt yazma rehberi (2026) biçim için iki pratik öneri daha verir. Birincisi, ne **yapılmayacağını** değil ne **yapılacağını** söyleyin: "Markdown kullanma" yerine "Cevabın akıcı paragraflardan oluşsun". İkincisi, prompt'unuzun kendi biçimi cevabın biçimini etkileyebilir: Markdown'la dolu bir prompt, Markdown'lu cevap getirmeye daha yatkındır.

::: warning Örnek ile tarif çelişirse örnek kazanır
Tarifte "en fazla iki cümle" yazıp örnekte dört cümlelik bir özet gösterirseniz, model büyük olasılıkla örneğe uyar. Örneğinizi tarife göre yazın ve tarifi değiştirdiğinizde örneği de güncelleyin.
:::

::: tip Akılda tutun
Biçim tarifi dört soruyu cevaplamalıdır: şekil, izin verilen değerler, eksik durum ve cevabın dışında bir şey yazılıp yazılmayacağı. Tarifin yanına uyumlu bir örnek koyun.
:::

## Tek etiketi okumak

En basit biçim olan tek etiketle başlayalım. İyi bir prompt'la bile model zaman zaman `İADE`, `Fatura.`, `**diğer**` ya da `Ekip: teknik` yazar. Programınız bu farkları zararsız olanlar ve olmayanlar olarak ayırmalıdır.

Türkçe metinlerde bir tuzak var: Python'un `lower` metodu Türkçedeki noktalı ve noktasız i ayrımını bilmez. `"İADE".lower()` dört harfli `iade` değil, sonunda gizli bir birleştirici nokta taşıyan beş karakterli bir metin üretir ve `"iade"` ile eşit çıkmaz. `"I"` ise `ı` yerine `i` olur. Bu tuzak ve Türkçe kurallarıyla küçük harfe çeviren `tr_kucuk` fonksiyonu [Prompt kısıtları](./prompt-constraints) konusunda adım adım gösteriliyor; aşağıda aynı fonksiyonu kullanacağız.

Aşağıdaki fonksiyon modelin cevabını zararsız farklardan arındırır ve izin verilen etiketlerden birine eşler. Eşleşmezse `None` döndürür:

```python
import unicodedata

ETIKETLER = {"iade", "fatura", "teknik", "diger"}
ES_ANLAMLILAR = {"geri gönderim": "iade", "ödeme": "fatura", "diğer": "diger"}


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def etiketi_oku(cevap):
    temiz = unicodedata.normalize("NFC", cevap).strip().strip(".!\"'`*")
    temiz = tr_kucuk(temiz)
    if temiz.startswith("ekip:"):
        temiz = temiz.removeprefix("ekip:").strip()
    temiz = ES_ANLAMLILAR.get(temiz, temiz)
    return temiz if temiz in ETIKETLER else None


for cevap in ["iade", "İADE", " Fatura.\n", "Ekip: teknik", "**diğer**", "Geri gönderim", "Bence iade"]:
    print(f"{cevap!r:20} → {etiketi_oku(cevap)}")
```

```text
'iade'               → iade
'İADE'               → iade
' Fatura.\n'         → fatura
'Ekip: teknik'       → teknik
'**diğer**'          → diger
'Geri gönderim'      → iade
'Bence iade'         → None
```

Fonksiyon adım adım şunları yapar:

1. `unicodedata.normalize("NFC", ...)` aynı harfin farklı Unicode yazımlarını birleştirir. "ş" harfi tek bir karakter olarak da, "s" ile altına eklenen bir işaret olarak da yazılabilir; NFC ikisini de tek karaktere çevirir.
2. İlk `strip()` baştaki ve sondaki boşlukları atar. İkinci `strip` çağrısı ise iki uçtaki nokta, ünlem, tırnak, ters tırnak ve yıldız karakterlerini siler; yıldızlar Markdown'daki kalın yazı işaretinden gelir.
3. `tr_kucuk` önce `I`'yı `ı`'ya, `İ`'yi `i`'ye çevirir, sonra `lower` uygular.
4. `Ekip:` ön ekiyle gelen cevaplarda ön eki siler. Model biçim tarifindeki satırı tek etiket isteğine taşımış olabilir.
5. `ES_ANLAMLILAR` sözlüğü, gözlemlediğiniz eş anlamlıları izinli etikete eşler.

Son satır önemlidir: "Bence iade" reddedildi. İçinde "iade" geçiyor diye bunu kabul etmek cazip gelir, ama "iade değil, fatura sorunu" gibi bir cevapta da "iade" geçer. Fonksiyon yalnızca tam eşleşmeyi kabul eder ve emin olamadığı her durumda `None` döndürür. `None` gelen cevabı yeniden isteyebilir ya da bir insana gönderebilirsiniz.

<PeOutputParsePipelineDiagram />

::: warning Eş anlamlı listesini tahminle büyütmeyin
`ES_ANLAMLILAR` sözlüğüne aklınıza gelen her sözcüğü eklemek, yanlış eşleşmelere kapı açar. Sözlüğe yalnızca gerçek cevaplarda gözlemlediğiniz ve anlamı tartışmasız olan karşılıkları ekleyin. Sık görülen bir eş anlamlı, prompt'un düzeltilmesi gerektiğinin de işaretidir: izinli etiketleri prompt'ta daha açık yazın.
:::

::: tip Akılda tutun
Normalleştirme yalnızca zararsız farkları silmelidir: boşluk, noktalama, büyük küçük harf, Unicode biçimi. Anlamı yorumlamaya başladığınız an, normalleştirme değil tahmin yapıyorsunuzdur.
:::

## "Anahtar: değer" satırlarını ayrıştırmak

Birkaç alan gerektiğinde satır biçimi JSON'dan daha basit bir seçenektir. Yukarıdaki biçim tarifine uyan cevabı okuyan bir fonksiyon yazalım. Fonksiyon beklenen alanları toplar ve bulduğu her sorunu bir listeye ekler:

```python
BEKLENEN = {"Ozet", "Ekip", "Tutar"}


def satirlari_oku(cevap):
    alanlar, sorunlar = {}, []
    for satir in cevap.strip().splitlines():
        if not satir.strip():
            continue
        anahtar, ayrac, deger = satir.partition(":")
        anahtar = anahtar.strip()
        if not ayrac:
            sorunlar.append(f"iki nokta yok: {satir!r}")
        elif anahtar not in BEKLENEN:
            sorunlar.append(f"beklenmeyen alan: {anahtar}")
        elif anahtar in alanlar:
            sorunlar.append(f"tekrarlanan alan: {anahtar}")
        else:
            alanlar[anahtar] = deger.strip()
    for eksik in sorted(BEKLENEN - alanlar.keys()):
        sorunlar.append(f"eksik alan: {eksik}")
    return alanlar, sorunlar


def tutari_oku(metin):
    if metin.upper() == "YOK":
        return None
    return float(metin)


iyi = "Ozet: Ürün ezik geldi, müşteri iade istiyor.\nEkip: iade\nTutar: 1249.90"
alanlar, sorunlar = satirlari_oku(iyi)
print(alanlar, sorunlar)
print(tutari_oku(alanlar["Tutar"]))

kotu = "Tabii, işte özet:\nOzet: Fatura iki kez kesilmiş.\nEkip: fatura\nEkip: teknik"
print(satirlari_oku(kotu)[1])

try:
    tutari_oku("1.249,90")
except ValueError as hata:
    print("✗", hata)
```

```text
{'Ozet': 'Ürün ezik geldi, müşteri iade istiyor.', 'Ekip': 'iade', 'Tutar': '1249.90'} []
1249.9
['beklenmeyen alan: Tabii, işte özet', 'tekrarlanan alan: Ekip', 'eksik alan: Tutar']
✗ could not convert string to float: '1.249,90'
```

`partition(":")` satırı **ilk** iki noktadan böler ve üç parça döndürür: önceki kısım, iki noktanın kendisi ve sonraki kısım. İlk iki noktadan bölmek önemlidir, çünkü özet metninin içinde de iki nokta geçebilir ("Saat 14:30'da aradı"). İki nokta hiç yoksa ortadaki parça boş gelir ve fonksiyon bunu bir sorun olarak kaydeder.

İkinci cevapta üç sorun yakalandı. "Tabii, işte özet:" satırı, modelin biçim dışında yazdığı bir giriş cümlesidir; iki nokta içerdiği için bir alan gibi okundu ve bilinmeyen alan olarak reddedildi. `Ekip` iki kez yazılmıştı; fonksiyon ilkini tuttu ve ikinciyi bir sorun olarak kaydetti. Hangisinin doğru olduğunu tahmin etmek yerine durumu bildirmek daha güvenlidir. `Tutar` satırı hiç yoktu.

Bu fonksiyon hataları fırlatmak yerine bir liste olarak döndürür. Bu bilinçli bir seçimdir: bütün sorunları birlikte görmek, modelden düzeltme isterken ona somut bir liste vermenizi sağlar. Hata mesajıyla yeniden deneme kalıbı [JSON prompt'u](./json-prompting) konusunda kodlanıyor.

## Sayılar, tarihler ve eksik bilgi

Son satırdaki hata Türkçe metinlerle çalışırken sık karşılaşılan bir sorundur. Türkiye'de `1.249,90` yazılan tutar, Python'un ve JSON'un beklediği biçimde `1249.90` olarak yazılır. Model girdideki yazımı kopyalamaya yatkındır: fatura metninde `1.249,90 TL` geçiyorsa, cevapta da aynısını yazabilir. Bu yüzden biçim tarifinde sayı yazımını açıkça belirttik: "ondalık ayırıcı olarak nokta".

Aynı durum tarihler için de geçerlidir. `03/04/2025` Türkiye'de 3 Nisan, ABD'de 4 Mart okunur. Tarih isteyen her biçim tarifinde `YYYY-MM-DD` gibi kesin bir biçim yazın ve gelen değeri kodla denetleyin. Tarihleri ISO biçimine çevirme ve doğrulama örneği [Örneksiz öğrenme](../10-large-language-models/zero-shot-learning) konusunda var.

Eksik bilgi için açık bir değer tanımlamak, biçim tarifinin en çok unutulan parçasıdır. Tarifte "Tutar" alanı zorunluysa ve metinde tutar yoksa, model alanı boş bırakmak yerine makul görünen bir sayı uydurabilir. Bu uydurmaya halüsinasyon (**hallucination**) denir. `YOK` gibi açık bir değer, modele "bilmiyorum" deme yolu açar ve kodunuz da bu değeri ayrıca ele alır.

::: warning Yerel biçimleri kodda "düzeltmeyin"
`1.249,90` metnini görünce noktaları silip virgülü noktaya çevirmek cazip gelir. Ama aynı kod `1.249` metnini (bin iki yüz kırk dokuz mu, bir virgül iki yüz kırk dokuz mu?) yanlış okuyabilir. Belirsiz bir değeri tahminle çevirmek yerine reddedin ve modelden tarifteki biçimde yeniden isteyin.
:::

::: tip Akılda tutun
Sayı, tarih ve para birimi için kesin bir yazım belirtin. Her alan için "bilgi yoksa ne yazılacak" sorusunu cevaplayın. Böylece model uydurmak zorunda kalmaz.
:::

## Uzunluk sınırı ve kesilen cevaplar

"En fazla iki cümle" ya da "en fazla 50 sözcük" gibi uzunluk sınırları da biçimin bir parçasıdır. Modeller sözcük ve cümle sayısını yaklaşık tutar ama kesin saymaz, çünkü metni sözcüklerle değil token'larla üretir. Uzunluk önemliyse kodla ölçün ve sınırı aşan cevabı reddedin ya da kısaltmasını isteyin. Uzunluk, kapsam ve üslup sınırlarının yazımı [Prompt kısıtları](./prompt-constraints) konusunda anlatılıyor.

API'deki en fazla çıktı token'ı ayarı ise başka bir şeydir: o sınıra ulaşıldığında model cümlenin ortasında durur. Satır biçiminde bu, son satırın eksik kalması demektir. API'nin döndürdüğü durma nedenini her zaman kontrol edin. Ayrıntılar [En fazla çıktı token'ı](../10-large-language-models/max-output-tokens) ve [Durdurma dizileri](../10-large-language-models/stop-sequences) konularında.

::: warning Kesilen cevap geçerli görünebilir
Satır biçiminde kesilme her zaman göze çarpmaz. `Ozet: Ürün kargoda ezil` gibi yarım kalmış bir satır, `satirlari_oku` için hala geçerli bir alandır. Bu yüzden ayrıştırıcının "geçerli" demesi yeterli değildir; durma nedeninin token sınırı olmadığını da denetleyin.
:::

## Ne zaman JSON'a geçmeli?

Satır biçimi şu koşullarda yeterlidir: alan sayısı azdır, alanlar iç içe değildir ve değerler tek satıra sığar. Şu durumlarda JSON'a geçin:

- **İç içe veri:** Bir siparişin birden fazla ürünü ve her ürünün kendi alanları varsa.
- **Listeler:** Bir metinden değişken sayıda kişi, tarih ya da madde çıkarıyorsanız.
- **Çok satırlı değerler:** Özetin kendisi birden fazla paragraf içerebiliyorsa, satır biçimi bozulur.
- **Başka bir program tüketecekse:** Çıktıyı bir API'ye ya da veritabanına doğrudan aktarıyorsanız, ortak bir biçim kullanmak dönüşüm kodunu ortadan kaldırır.

Biçim hatalarının oranı yüksekse, ya da bir hatanın bedeli büyükse, merdivenin en üst basamağına çıkın: API'nin şemaya bağlı yapılandırılmış çıktısı. Bu özellik çıktıyı üretim sırasında şemaya uydurur. Mekanizması [Yapılandırılmış çıktı](../10-large-language-models/structured-output) konusunda anlatılıyor.

::: tip Akılda tutun
Önce görevin gerektirdiği en basit biçimi seçin. Veri iç içe geçtiğinde JSON'a, biçim hataları pahalıya patladığında şemaya bağlı çıktıya geçin. Her basamakta cevabı kodla doğrulayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çıktı biçimlendirme | Output formatting | Cevabın şeklini prompt'ta tanımlamak ve cevabı programla okunabilir kılmak. |
| Biçim tarifi | Format specification | Cevabın şeklini, izinli değerleri, eksik durumu ve sınırlarını anlatan prompt bölümü. |
| Etiket | Label | Sınıflandırmada önceden belirlenmiş cevaplardan biri. |
| Normalleştirme | Normalization | Zararsız farkları (boşluk, büyük küçük harf, Unicode biçimi) silerek metni tek bir biçime getirmek. |
| Ayrıştırma | Parsing | Metni yapılarına ayırıp programın kullanabileceği veriye çevirmek. |
| Halüsinasyon | Hallucination | Modelin gerçeğe dayanmayan ama makul görünen bilgi üretmesi. |
| Yapılandırılmış çıktı | Structured output | Cevabın şemaya uyan JSON gibi önceden tarif edilmiş bir biçimde alınması. |

## Özet

::: tip Özet
- Önce cevabı kimin okuyacağına karar verin. Program okuyacaksa biçim bir sözleşmedir.
- Biçimler bir merdiven oluşturur: serbest metin, tek etiket, satır biçimi, JSON ve şemaya bağlı JSON. Görevin gerektirdiği en basit basamağı seçin.
- Biçim tarifi şekli, izinli değerleri, eksik durumu ve cevabın dışında bir şey yazılıp yazılmayacağını söyler. Yanına tarife uyan bir örnek koyun.
- Türkçe metinlerde `lower` yerine Türkçe kurallarıyla küçük harfe çevirin; `"İ".lower()` iki karakter üretir.
- Normalleştirme yalnızca zararsız farkları silmeli, emin olunamayan cevaplar reddedilmelidir.
- Sayı ve tarih için kesin bir yazım, eksik bilgi için açık bir değer belirtin.
- Durma nedenini kontrol edin; kesilen bir cevap ayrıştırıcıdan geçebilir.
:::

## Kaynaklar

- [Anthropic belgeleri: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Python belgeleri: str.lower](https://docs.python.org/3/library/stdtypes.html#str.lower)
- [Python belgeleri: unicodedata.normalize](https://docs.python.org/3/library/unicodedata.html#unicodedata.normalize)
- [Python belgeleri: str.partition](https://docs.python.org/3/library/stdtypes.html#str.partition)
