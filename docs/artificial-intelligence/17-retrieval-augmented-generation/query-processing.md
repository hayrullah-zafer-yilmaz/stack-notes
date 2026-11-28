---
title: Sorgu işleme (Query Processing)
description: Kullanıcının mesajını aramaya hazırlayan adımlar; Unicode normalleştirme, görünmez karakterler ve Türkçe küçük harf, arama ve cevap için iki ayrı metin, sohbet geçmişini katıp kendi başına anlaşılır soru üretmek (LangChain ve LlamaIndex karşılıkları), dil, yazım ve uzunluk sorunları, sorgu dönüşümlerinin haritası, tuzaklar ve sorgu kayıtlarındaki kişisel veri.
---

# Sorgu işleme (Query Processing)

Kullanıcının yazdığı mesaj, olduğu gibi aranmaya hazır değildir. Başında ve sonunda boşluklar, kopyala-yapıştırdan gelen görünmez karakterler, büyük harfle yazılmış sözcükler olabilir. Daha önemlisi, sohbetin ortasında sorulan "Peki yarım gün olarak kullanılabilir mi?" gibi bir soru, neyden söz ettiğini kendisi söylemez. Sorgu işleme, kullanıcının mesajını getiriciye vermeden önce yapılan bu hazırlık adımlarının bütünüdür. Bu sayfa adımların genel haritasını çiziyor; ayrıntılı dönüşüm teknikleri kendi sayfalarında anlatılıyor.

::: info Bu konuda
- Sorgu işleme nedir, hattın neresindedir?
- Temizleme: Unicode, boşluk, görünmez karakterler ve Türkçe küçük harf
- Arama için bir metin, cevap için başka bir metin
- Sohbet geçmişini katmak: kendi başına anlaşılır soru
- Dil, yazım ve uzunluk
- Sorgu dönüşümlerinin haritası
- Tuzaklar ve güvenlik
:::

## Sorgu işleme nedir?

Bir RAG isteğinde kullanıcının mesajı iki yere gider: getiriciye ve cevabı üretecek modelin prompt'una. Sorgu işleme (**query processing**), mesajın getiriciye giden kopyası üzerinde yapılan bütün hazırlıklardır. Amaç, aramanın kullanıcının gerçekten sorduğu şeyi aramasını sağlamaktır.

<RagQueryProcessingPipelineDiagram />

Adımları şöyle gruplayabiliriz:

1. **Temizleme:** Metni karakter düzeyinde düzene sokmak. Anlamı değiştirmez.
2. **Geçmişi katma:** Sohbetteki bir takip sorusunu, önceki mesajlara bakarak kendi başına anlaşılır bir soruya çevirmek.
3. **Dil ve biçim:** Sorgunun dilini belirlemek, yazım hatalarına ve çok uzun ya da çok kısa mesajlara karar vermek.
4. **Dönüşümler (isteğe bağlı):** Soruyu yeniden yazmak, genişletmek, alt sorulara bölmek, birkaç sorgu üretmek ya da doğru indekse yönlendirmek.

Bu adımların hepsi her sistemde gerekmez. İlk adım ucuzdur ve her zaman yapılır. İkinci adım sohbet arayüzlerinde gerekir. Dördüncü adımdaki her dönüşüm ek gecikme ve maliyet getirir ve ancak ölçülmüş bir sorunu çözüyorsa eklenmelidir. Bu adımların getirme hattının bütünündeki yeri [Getirme hattı](./retrieval-pipeline) sayfasında.

## Temizleme

Temizleme, anlamı değiştirmeden metni tek bir biçime getirir. Üç sorun sık görülür:

- **Unicode biçimleri.** "ü" harfi iki farklı biçimde saklanabilir: tek bir karakter olarak ya da "u" ile üzerine gelen iki noktadan oluşan iki karakter olarak. Ekranda aynı görünürler ama karşılaştırıldıklarında eşit değildirler. `unicodedata.normalize("NFC", metin)` ikinci biçimi birinciye birleştirir. Python belgelerine göre NFC önce kanonik ayrıştırma yapar, sonra karakterleri yeniden birleştirir.
- **Görünmez karakterler.** Kopyala-yapıştırla gelen sıfır genişlikli boşluk (U+200B) ya da yumuşak tire (U+00AD) görünmez, ama bir anahtar sözcüğü ikiye böler.
- **Boşluklar ve satır sonları.** Birden çok boşluk, sekme ve satır sonu tek bir boşluğa indirilir.

Türkçe için bir dördüncü konu daha vardır: büyük-küçük harf dönüşümü. Python'un `lower()` metodu "I" harfini "ı" yerine "i" yapar, "İ" harfini ise "i" ile görünmez bir noktaya çevirir. Bu tuzak ve çözümü [Çok dilli modeller](../10-large-language-models/multilingual-models) sayfasında gösterildi. Python'un daha agresif eşitleme yapan `casefold()` metodu da bu sorunu çözmez: belgelere göre Almanca "ß" harfini "ss" yapar, ama "I" harfini yine "i", "İ" harfini yine "i" ile görünmez bir noktaya çevirir. Aşağıdaki kod [Çok dilli modeller](../10-large-language-models/multilingual-models) sayfasındaki `turkce_kucult` fonksiyonunu kullanıyor.

```python
import re
import unicodedata

GORUNMEZ = dict.fromkeys(map(ord, "\u200b\u200c\u200d\u2060\ufeff\u00ad"), None)


def turkce_kucult(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def sorgu_temizle(metin):
    metin = unicodedata.normalize("NFC", metin)
    metin = metin.translate(GORUNMEZ)
    return re.sub(r"\s+", " ", metin).strip()


def anahtar_sozcuk_bicimi(metin):
    return turkce_kucult(sorgu_temizle(metin))


def kayit_icin_maskele(metin):
    return re.sub(r"\b\d{11}\b", "[KİMLİK-NO]", metin)


ham = "  İZİN\u200b   süresi \n kaç gün?  12345678901 numaralı personelim "
ayrisik = unicodedata.normalize("NFD", "izin süresi")

print(ascii(ham))
print(repr(sorgu_temizle(ham)))
print(repr(anahtar_sozcuk_bicimi(ham)))
print(repr(kayit_icin_maskele(sorgu_temizle(ham))))
print()
print(len("izin süresi"), len(ayrisik), "izin süresi" == ayrisik)
print("izin süresi" == sorgu_temizle(ayrisik))
```

```text
'  \u0130Z\u0130N\u200b   s\xfcresi \n ka\xe7 g\xfcn?  12345678901 numaral\u0131 personelim '
'İZİN süresi kaç gün? 12345678901 numaralı personelim'
'izin süresi kaç gün? 12345678901 numaralı personelim'
'İZİN süresi kaç gün? [KİMLİK-NO] numaralı personelim'

11 12 False
True
```

Kod dört fonksiyon tanımlıyor:

- **`sorgu_temizle`** önce metni NFC biçimine getiriyor. Sonra `translate` ile görünmez karakterleri siliyor: `GORUNMEZ` sözlüğü her görünmez karakterin kod numarasını `None` değerine eşliyor, `translate` da `None` ile eşlenen karakterleri atıyor. En son `\s+` düzenli ifadesi boşluk, sekme ve satır sonlarını tek boşluğa indiriyor, `strip` baştaki ve sondaki boşlukları siliyor.
- **`anahtar_sozcuk_bicimi`** temizlenmiş metni Türkçe kurallarla küçültüyor.
- **`kayit_icin_maskele`** 11 haneli sayıları (Türkiye'deki kimlik numarası uzunluğu) bir etiketle değiştiriyor. Bu fonksiyonun neden gerektiği sayfanın sonundaki güvenlik kutusunda.

İlk satırdaki `ascii` çıktısı ham metinde göremediğiniz şeyleri gösteriyor: `\u200b` (sıfır genişlikli boşluk), `\n` (satır sonu) ve fazladan boşluklar. Temizlenmiş metinde hepsi gitti. Son iki satır Unicode sorununu gösteriyor: NFD biçimindeki "izin süresi" 12 karakter, çünkü "ü" iki karakter olarak saklanıyor; olağan biçimle eşit değil. `sorgu_temizle`'den geçince eşit oluyor.

::: warning Sorguya uyguladığınız temizliği belgelere de uygulayın
Sorguyu NFC biçimine getirip belgeleri NFD biçiminde indekslerseniz, anahtar sözcük araması "süresi" sözcüğünü hiçbir belgede bulamaz. Temizleme ve küçültme kurallarını tek bir fonksiyonda tutun ve hem veri alımında hem sorguda aynı fonksiyonu çağırın. Belgeler tarafı [Belge normalleştirme](./document-normalization) sayfasında anlatılıyor.
:::

## Arama için bir metin, cevap için başka bir metin

Yukarıdaki çıktıda iki farklı temiz metin var: biri büyük harfleri koruyor, diğeri tamamen küçük harfli. Bu bilinçli bir ayrımdır, çünkü sorgu hattın farklı yerlerinde farklı biçimlerde kullanılır:

| Nereye gider? | Hangi biçim? | Neden? |
| --- | --- | --- |
| Anahtar sözcük indeksi (BM25) | Temizlenmiş ve Türkçe küçültülmüş | İndeksteki belgeler de aynı biçimde saklanır |
| Gömme modeli | Temizlenmiş, harfler korunmuş | Model eğitimde doğal metin gördü; "VPN" ile "vpn" farklı sinyal taşıyabilir |
| Cevap prompt'u | Kullanıcının orijinal mesajı | Model kullanıcının tam olarak ne yazdığını görmeli |
| Kayıtlar | Maskelenmiş | Kişisel veri kayıtlarda saklanmamalı |

Bu yüzden sorgu işleme kullanıcının mesajını **yerinde değiştirmez**. Orijinal mesajı saklar ve her hedef için ondan ayrı bir biçim türetir.

::: tip Akılda tutun
Temizleme anlamı değiştirmez, yalnızca biçimi tekleştirir. Orijinal mesajı saklayın; arama, gömme modeli, prompt ve kayıtlar için ondan ayrı biçimler türetin.
:::

## Sohbet geçmişini katmak

Sohbet arayüzlerinde kullanıcılar takip soruları sorar: "Peki yarım gün olarak kullanılabilir mi?", "Ya yurt dışında?", "Onu nasıl iptal ederim?" Bu sorular insan için açıktır, çünkü önceki mesajlar akıldadır. Getirici ise yalnızca kendisine verilen metni görür.

Çözüm, takip sorusunu geçmişle birleştirip kendi başına anlaşılır bir soruya (**standalone question**) çevirmektir. Bu işe yoğunlaştırma (**condensing**) da denir. Aşağıdaki kodda yoğunlaştırmayı bir LLM değil, birkaç kural yapıyor. **`sahte_yogunlastir` gerçek bir model değildir**; geçmişte bilinen bir konu adı arar ve takip sorusunun başına ekler. Yalnızca hattın davranışını göstermek için yazıldı.

```python
import math
import re
from collections import Counter


def vektor(metin):
    return Counter(s[:5] for s in re.findall(r"\w+", metin.lower()) if len(s) > 2)


def kosinus(a, b):
    nokta = sum(a[s] * b[s] for s in a)
    uzunluk = math.sqrt(sum(x * x for x in a.values())) * math.sqrt(sum(x * x for x in b.values()))
    return nokta / uzunluk if uzunluk else 0.0


parcalar = [
    "Yıllık izin en az 14 iş günüdür.",
    "Yıllık izin yarım gün olarak da kullanılabilir.",
    "Mazeret izni yarım gün olarak kullanılamaz.",
    "Uzaktan çalışma haftada iki gündür.",
]


def ara(sorgu):
    puanli = sorted(((kosinus(vektor(sorgu), vektor(p)), p) for p in parcalar), reverse=True)
    return puanli[0]


KONULAR = ["yıllık izin", "mazeret izni", "uzaktan çalışma"]


def sahte_yogunlastir(gecmis, mesaj):
    """SAHTE: gerçek sistemde bu işi bir LLM yapar. Burada kuralla taklit ediliyor."""
    if not gecmis:
        return mesaj
    if any(k in mesaj.lower() for k in KONULAR):
        return mesaj
    for onceki in reversed(gecmis):
        for konu in KONULAR:
            if konu in onceki.lower():
                govde = re.sub(r"^(peki|ya|o zaman)\s+", "", mesaj, flags=re.IGNORECASE)
                return f"{konu.capitalize()} {govde}"
    return mesaj


gecmis = ["Mazeret izni kaç gün?", "Mazeret izni yılda 3 gündür."]
mesaj = "Peki yarım gün olarak kullanılabilir mi?"

bagimsiz = sahte_yogunlastir(gecmis, mesaj)
print("ham mesaj   :", mesaj)
print("  en iyi    : %.2f %s" % ara(mesaj))
print("bağımsız    :", bagimsiz)
print("  en iyi    : %.2f %s" % ara(bagimsiz))
print("geçmiş yok  :", sahte_yogunlastir([], mesaj))
```

```text
ham mesaj   : Peki yarım gün olarak kullanılabilir mi?
  en iyi    : 0.73 Yıllık izin yarım gün olarak da kullanılabilir.
bağımsız    : Mazeret izni yarım gün olarak kullanılabilir mi?
  en iyi    : 1.00 Mazeret izni yarım gün olarak kullanılamaz.
geçmiş yok  : Peki yarım gün olarak kullanılabilir mi?
```

`vektor` ve `kosinus`, önceki sayfalardaki sözcük sayımına dayalı benzerliktir; `ara` en yüksek puanlı parçayı döndürür. `sahte_yogunlastir` üç durumu ayırır: geçmiş yoksa mesajı olduğu gibi döndürür; mesaj zaten bir konu adı içeriyorsa dokunmaz; içermiyorsa geçmişte en son geçen konuyu bulur, mesajın başındaki "peki", "ya" gibi bağlaçları atar ve konuyu başa ekler.

Sonuç çarpıcı. Kullanıcı mazeret iznini soruyor. Ham mesajla yapılan arama ise yıllık izin parçasını buldu: "Yıllık izin yarım gün olarak da kullanılabilir." Bu parçayla model "Evet, kullanılabilir" diye cevap verir ve yanılır. Kendi başına anlaşılır soru doğru parçayı buldu: "Mazeret izni yarım gün olarak kullanılamaz."

Puanlardaki bir ayrıntıya da dikkat edin. Soru "kullanılabilir", parça "kullanılamaz" diyor ve puan yine 1,00. İlk beş harfe indirgenince ikisi de `kulla` oluyor ve olumsuzluk kayboluyor. Benzerliğe dayalı aramanın olumsuzlukla sorunu [Anlamsal getirme](./semantic-retrieval) sayfasında ele alınıyor.

<RagQueryProcessingHistoryDiagram />

Gerçek sistemlerde yoğunlaştırmayı bir LLM yapar. Ona verilecek prompt kısa ve kesin olmalıdır. Örneğin:

```text
Aşağıda bir sohbet geçmişi ve kullanıcının son mesajı var.
Son mesajı, geçmişi görmeyen birinin de anlayacağı tek bir soru olarak yeniden yaz.
Soruyu cevaplama. Yeni bilgi ekleme. Son mesaj zaten kendi başına anlaşılırsa olduğu gibi döndür.

<gecmis>
{gecmis}
</gecmis>
<son_mesaj>
{mesaj}
</son_mesaj>
```

Çerçeve kütüphaneleri bu adımı hazır sunar. LangChain başvuru belgesine göre (Aralık 2026, `langchain_classic` paketi) `create_history_aware_retriever(llm, retriever, prompt)`, sohbet geçmişi yoksa girdiyi doğrudan getiriciye verir; geçmiş varsa prompt ve LLM ile bir arama sorgusu üretip getiriciye onu verir. LlamaIndex API başvurusuna göre (Aralık 2026) `CondenseQuestionChatEngine` önce sohbet bağlamından ve son mesajdan bağımsız bir soru üretir, sonra sorgu motorunu bu soruyla çalıştırır. Yeniden yazmanın teknikleri, prompt örnekleri ve ölçülmesi [Sorguyu yeniden yazma](./query-rewriting) sayfasında anlatılıyor.

::: tip Akılda tutun
Getirici sohbeti hatırlamaz. Takip sorularını aramadan önce kendi başına anlaşılır bir soruya çevirin, ama cevap prompt'una kullanıcının orijinal mesajını ve geçmişi verin.
:::

::: warning Yoğunlaştırma her mesajda gerekmez
Her mesaj için bir LLM çağırmak gecikmeyi ve maliyeti artırır ve bazen soruyu bozar: model soruyu cevaplamaya başlayabilir ya da geçmişten gelmeyen bir ayrıntı ekleyebilir. Geçmiş yoksa yoğunlaştırmayı atlayın. Yoğunlaştırılmış soruyu kayıtlara yazın ki yanlış cevaplarda sorunun aramada mı, yeniden yazmada mı olduğunu görebilesiniz.
:::

## Dil, yazım ve uzunluk

**Dil.** Kullanıcı Türkçe soruyor, belgeler İngilizce olabilir; ya da tersi. İki yol vardır. Birincisi, çok dilli bir gömme modeli kullanmaktır: aynı anlamdaki Türkçe ve İngilizce metinler vektör uzayında birbirine yakın düşer ([Gömme modelleri](../16-embeddings-and-vector-databases/embedding-models)). İkincisi, sorguyu belgelerin diline çevirip öyle aramaktır. Çeviri ek bir model çağrısıdır, ama anahtar sözcük araması diller arasında çalışmadığı için hibrit aramada gerekebilir. Sorgunun dilini belirlemek cevabın dilini seçmek için de yararlıdır: kullanıcı Türkçe sorduysa, bağlam İngilizce olsa bile cevap Türkçe olmalıdır.

**Karışık dil ve yazım.** "VPN connect olmuyor", "izin talebim reject edilmiş" gibi mesajlar günlük kullanımda sıktır. Yazım hataları da öyle: "mazaret izni", "yillik izin". Çok dilli gömme modelleri bu tür farklara bir ölçüde dayanıklıdır; anahtar sözcük araması ise değildir. "yillik" yazan bir sorgu, "yıllık" içeren bir belgeyle birebir eşleşmez. Bu sorgular için hibrit getirme ([Hibrit getirme](./hybrid-retrieval)) ya da sorguyu düzelten bir yeniden yazma adımı kullanılır.

**Uzunluk.** Bazı mesajlar çok kısadır: "izin?", "vpn". Bazıları çok uzundur: kullanıcı yüz satırlık bir hata kaydını yapıştırır. Çok kısa bir mesajın ne istediği belirsizdir; sistem bir netleştirme sorusu sorabilir ya da birkaç olası konuyu birlikte arayabilir. Çok uzun bir mesaj ise gömme modelinin sınırını aşar ve sessizce kesilir. Uzun mesajlardan aranacak kısmı çıkarın: hata kodları, ürün adları, son satırdaki asıl soru. Bunu yapmanın bir yolu [Sorguyu anlama](./query-understanding) sayfasında.

## Sorgu dönüşümlerinin haritası

Temizleme ve geçmişi katma "soruyu doğru okumak" içindir. Bunların ötesindeki dönüşümler "soruyu daha iyi aranır hale getirmek" içindir ve her biri farklı bir sorunu çözer:

| Sorun | Yöntem | Sayfa |
| --- | --- | --- |
| Soru belirsiz ya da sohbete bağlı | Yeniden yazma | [Sorguyu yeniden yazma](./query-rewriting) |
| Soru, belgelerdeki terimlerle örtüşmüyor | Eş anlamlı ve ilgili terim ekleme | [Sorgu genişletme](./query-expansion) |
| Tek bir arama bütün yönleri kapsamıyor | Birkaç farklı sorgu üretip birleştirme | [Çoklu sorguyla getirme](./multi-query-retrieval) |
| Soru birden çok bilgiyi birleştirmeyi gerektiriyor | Alt sorulara bölme | [Sorguyu alt sorulara bölme](./query-decomposition) |
| Kısa soru ile uzun belge birbirine benzemiyor | Varsayımsal cevap üretip onunla arama | [Varsayımsal belge gömme vektörleri](./hyde) |
| Birden çok indeks ya da araç var | Doğru indekse yönlendirme | [Sorgu yönlendirme](./query-routing) |

Bu dönüşümlerin çoğu bir LLM çağrısıdır ve getirmenin önüne eklenir. Her biri gecikme, maliyet ve yeni bir hata kaynağı getirir. Bir dönüşümü eklemeden önce, çözdüğünü düşündüğünüz sorunun gerçekten var olduğunu test kümenizde görün ve ekledikten sonra getirme ölçülerinin düzeldiğini doğrulayın ([Getirme değerlendirmesi](./retrieval-evaluation)).

::: tip Akılda tutun
Önce soruyu doğru okuyun (temizleme, geçmiş), sonra gerekiyorsa daha iyi aranır hale getirin (dönüşümler). Her dönüşüm bir maliyettir; ölçülmüş bir sorunu çözmüyorsa eklemeyin.
:::

## Tuzaklar ve güvenlik

::: warning Fazla temizlik anlamı değiştirir
Klasik arama sistemlerinde "değil", "olmayan", "hariç" gibi sözcükler bazen durak sözcük (**stop word**) sayılıp atılır. "İzin süresi 14 gün olmayan çalışanlar" sorgusundan "olmayan" silinirse soru tersine döner. Noktalama işaretlerini toptan silmek de "HATA-0809" gibi kodları "HATA 0809" yapıp anahtar sözcük eşleşmesini bozabilir. Sorgu temizliğini yalnızca biçimle sınırlı tutun; anlam taşıyan sözcüklere ve kodlara dokunmayın.
:::

::: warning Arama sorgusunu cevap prompt'una vermek
Yoğunlaştırılmış ya da genişletilmiş sorgu, kullanıcının sorusunun bir yorumudur. Bu yorumu cevap prompt'una "kullanıcının sorusu" diye koyarsanız, yeniden yazmanın yaptığı bir hata cevaba da geçer ve kullanıcı sormadığı bir soruya cevap alır. Cevap prompt'una her zaman orijinal mesajı ve geçmişi koyun.
:::

::: danger Sorgu kayıtları kişisel veri biriktirir
Kullanıcılar sorgulara kimlik numarası, telefon, sağlık bilgisi ya da müşteri adı yazar. Sorgu işleme bu metinleri hem kayıtlara yazar hem de yeniden yazma için çoğu zaman harici bir LLM'e gönderir. Kayıtlar aylarca saklanır ve geliştiriciler, analiz araçları, destek ekipleri tarafından okunur. Sorguyu kayda yazmadan önce bilinen kişisel veri kalıplarını maskeleyin (örnekteki `kayit_icin_maskele` gibi), kayıtlar için bir saklama süresi belirleyin ve harici bir modele gönderilen metnin sağlayıcının veri koşullarına uygun olduğunu kontrol edin. Maskeleme işe yarar, çünkü kayıtlara hiç yazılmayan bir veri oradan sızamaz; düzenli ifadeler her kalıbı yakalamaz, bu yüzden saklama süresi ve erişim kısıtı da gerekir. Kişisel verinin bağlamda ve prompt'ta korunması [Prompt sızıntısı](../15-prompt-engineering/prompt-leakage), kurumsal gereksinimler [Kurumsal RAG](./enterprise-rag) sayfasında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sorgu işleme | query processing | Kullanıcının mesajını getiriciye vermeden önce yapılan hazırlıklar. |
| Normalleştirme | normalization | Metni anlamını değiştirmeden tek bir biçime getirmek. |
| NFC | normal form C | Unicode karakterlerini birleşik biçimde saklayan normal biçim. |
| Kendi başına anlaşılır soru | standalone question | Sohbet geçmişini görmeyen birinin de anlayabileceği biçimde yazılmış soru. |
| Yoğunlaştırma | condensing | Geçmişi ve son mesajı tek bir bağımsız soruya çevirmek. |
| Durak sözcük | stop word | Klasik aramada çok sık geçtiği için atılan sözcük. |
| Sorgu dönüşümü | query transformation | Soruyu daha iyi aranır hale getiren yeniden yazma, genişletme, bölme gibi işlemler. |

## Özet

::: tip Özet
- Sorgu işleme, kullanıcının mesajını getiriciye hazırlar: temizleme, geçmişi katma, dil ve biçim, isteğe bağlı dönüşümler.
- Temizleme Unicode biçimini (NFC), görünmez karakterleri ve boşlukları düzene sokar. Türkçede `lower()` yerine dile uygun küçültme kullanın. Aynı kuralları belgelere de uygulayın.
- Orijinal mesajı saklayın; anahtar sözcük indeksi, gömme modeli, cevap prompt'u ve kayıtlar için ayrı biçimler türetin.
- Takip soruları aranmadan önce kendi başına anlaşılır soruya çevrilmelidir; örnekte ham mesaj yanlış izin türünün parçasını buldu. LangChain'de `create_history_aware_retriever`, LlamaIndex'te `CondenseQuestionChatEngine` bu işi yapar (Aralık 2026).
- Dil farkı için çok dilli gömme modeli ya da çeviri, yazım hataları için hibrit getirme, çok uzun mesajlar için aranacak kısmı çıkarmak gerekir.
- Yeniden yazma, genişletme, bölme, çoklu sorgu, HyDE ve yönlendirme ayrı sayfalarda; her biri ölçülmüş bir sorunu çözmelidir.
- Sorgu kayıtlarındaki kişisel veriyi maskeleyin ve saklama süresini sınırlayın.
:::

## Kaynaklar

- [Python belgeleri: unicodedata.normalize](https://docs.python.org/3/library/unicodedata.html)
- [Python belgeleri: str.casefold ve yerleşik türler](https://docs.python.org/3/library/stdtypes.html)
- [LangChain başvurusu: create_history_aware_retriever](https://reference.langchain.com/python/langchain-classic/chains/history_aware_retriever/create_history_aware_retriever)
- [LlamaIndex API başvurusu: CondenseQuestionChatEngine](https://developers.llamaindex.ai/python/framework-api-reference/chat_engines/condense_question)
