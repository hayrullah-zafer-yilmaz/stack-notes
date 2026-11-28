---
title: Getirmeyle zenginleştirilmiş üretim (Retrieval-Augmented Generation)
description: Bir LLM'in bilgi kesim tarihi, özel veri ve halüsinasyon sorunları, "önce getir, sonra üret" fikri, standart kütüphaneyle uçtan uca küçük bir RAG, Lewis ve arkadaşlarının 2020 makalesi ve terimin anlamının genişlemesi, RAG ile ince ayar ve uzun bağlamın karşılaştırılması, RAG'in çözmediği sorunlar ve güvenlik.
---

# Getirmeyle zenginleştirilmiş üretim (Retrieval-Augmented Generation)

Bir LLM, eğitim verisinde gördüklerini ağırlıklarında taşır; o veride olmayanı bilmez, ama bilmediğini de çoğu zaman söylemez. Getirmeyle zenginleştirilmiş üretim (**retrieval-augmented generation**, RAG), modele soruyu sormadan önce ilgili belgeleri bulup prompt'a koyar ve cevabı bu belgelere dayandırmasını ister. Bu sayfada RAG'in hangi sorunu çözdüğünü, uçtan uca nasıl çalıştığını, terimin nereden geldiğini, ince ayar ve uzun bağlamla nasıl karşılaştırıldığını ve neyi çözmediğini göreceksiniz.

::: info Bu konuda
- LLM'in üç eksiği: bilgi kesim tarihi, özel veri ve halüsinasyon
- Fikir: önce getir, sonra üret
- Standart kütüphaneyle uçtan uca küçük bir RAG
- Terimin kökeni: Lewis ve arkadaşları (2020)
- Terimin anlamı nasıl genişledi?
- RAG, ince ayar ve uzun bağlam
- RAG neyi çözmez?
:::

## LLM'in üç eksiği

Bir büyük dil modeli (**large language model**, LLM), ön eğitimde okuduğu metinlerden öğrendiklerini milyarlarca sayıya, yani ağırlıklarına dağıtarak saklar. Bu yolla çok şey öğrenir, ama üç konuda zayıf kalır. Üçü de [Büyük dil modelleri](../10-large-language-models/large-language-models) sayfasında anlatıldı; burada RAG açısından kısaca hatırlayalım.

1. **Bilgi kesim tarihi (knowledge cutoff).** Eğitim verisi belli bir tarihte toplanır. Model o tarihten sonra olan hiçbir şeyi bilmez: yeni bir yasa, değişen bir fiyat, dün yayımlanan bir sürüm notu modelin dünyasında yoktur.
2. **Özel veri.** Şirketinizin izin politikası, müşterinizin sözleşmesi ya da ekibinizin teknik belgeleri hiçbir zaman eğitim verisine girmedi. Model bunları bilemez.
3. **Halüsinasyon (hallucination).** Model bilmediği bir konuda da akıcı ve kendinden emin bir cevap üretebilir, çünkü görevi "doğruyu söylemek" değil, "olası bir devam üretmek"tir (bkz. [Sonraki token tahmini](../10-large-language-models/next-token-prediction)). İlk iki eksik, üçüncüsünü besler: model bilmediği şirket politikasını sorulduğunda, genel bilgisinden makul görünen bir cevap uydurur.

Bir de dördüncü, daha sessiz bir sorun vardır: model bir bilgiyi nereden bildiğini gösteremez. Cevabın doğru olup olmadığını denetlemek isteyen kullanıcıya gösterilecek bir kaynak yoktur.

## Fikir: önce getir, sonra üret

RAG'in fikri, kapalı kitap sınavını açık kitap sınavına çevirmektir. Modelden soruyu ezberinden cevaplamasını istemek yerine, önce soruyla ilgili sayfaları bulup önüne koyarsınız ve cevabı o sayfalardan çıkarmasını istersiniz. Bunun üç adımı vardır ve RAG'in adı bu adımlardan gelir:

1. **Getirme (retrieval):** Soruya göre bir belge koleksiyonundan ilgili metin parçalarını bulmak. Bu işi yapan bileşene getirici (**retriever**) denir. Belgeler önceden küçük parçalara (**chunk**) bölünüp aranabilir bir indekse yazılmıştır.
2. **Zenginleştirme (augmentation):** Bulunan parçaları, talimat ve soruyla birlikte prompt'a yerleştirmek.
3. **Üretim (generation):** LLM'in cevabı bu prompt'a, yani getirilen parçalara dayanarak üretmesi.

<RagRetrievalAugmentedGenerationLoopDiagram />

Bu düzenin üç kazancı vardır. Bilgi modelin dışında, sizin kontrolünüzdeki bir indekste durduğu için **güncellenebilir**: bir belgeyi indekse eklediğiniz anda model onu kullanabilir, yeniden eğitim gerekmez. **Özel veri** modele hiç öğretilmeden, yalnızca o isteğin prompt'unda kullanılır. Cevap belirli parçalara dayandığı için **kaynak gösterilebilir**: kullanıcı cevabın hangi belgeden geldiğini görür ve denetleyebilir.

::: tip Akılda tutun
RAG modele yeni bir şey öğretmez. Her istekte, o soru için gereken bilgiyi bulup prompt'a koyar ve modelden cevabı bu bilgiye dayandırmasını ister.
:::

## Uçtan uca küçük bir RAG

Bütün döngüyü bir kez, en basit haliyle görelim. Aşağıdaki program dört cümlelik bir şirket politikası koleksiyonunda çalışıyor. Gerçek bir gömme modeli ya da LLM kullanmıyor; ikisi de standart kütüphaneyle çalıştırılamaz:

- **Getirici**, her metni bir sözcük sayımı vektörüne (**bag of words**) çevirir ve soruyla belgeleri kosinüs benzerliğiyle karşılaştırır. Kosinüs benzerliği [Kosinüs benzerliği](../16-embeddings-and-vector-databases/cosine-similarity) konusunda anlatıldı. Gerçek sistemlerde bu vektörlerin yerini gömme vektörleri (**embedding**) alır.
- **`sahte_llm` gerçek bir model değildir.** Birkaç kuraldan oluşan, elle yazılmış bir taklittir. Prompt'ta belge yoksa, gerçek modellerin bilmediği konuda yaptığı gibi kendinden emin bir cevap "uydurur". Belge varsa, soruyla en çok ortak sözcüğü olan belge cümlesini kaynağıyla birlikte döndürür.

```python
import math
import re
from collections import Counter

belgeler = {
    "izin-1": "Kuzey Yazılım çalışanları yılda 20 iş günü ücretli yıllık izin kullanır.",
    "izin-2": "Kullanılmayan yıllık izinden en fazla 5 gün sonraki yıla devreder.",
    "uzaktan-1": "Çalışanlar haftada en fazla iki gün uzaktan çalışabilir.",
    "rapor-1": "Hastalık izninde doktor raporu ilk iş günü içinde İK birimine iletilir.",
}


def sozcukler(metin):
    return re.findall(r"\w+", metin.lower())


def vektor(metin):
    return Counter(sozcukler(metin))


def kosinus(a, b):
    ortak = sum(a[s] * b[s] for s in a if s in b)
    boy_a = math.sqrt(sum(v * v for v in a.values()))
    boy_b = math.sqrt(sum(v * v for v in b.values()))
    return ortak / (boy_a * boy_b)


def getir(soru, k=2, esik=0.2):
    soru_vektoru = vektor(soru)
    puanlar = []
    for kimlik, metin in belgeler.items():
        puanlar.append((kosinus(soru_vektoru, vektor(metin)), kimlik))
    puanlar.sort(reverse=True)
    return [(kimlik, round(puan, 3)) for puan, kimlik in puanlar[:k] if puan >= esik]


def prompt_kur(soru, bulunanlar):
    satirlar = ["Yalnızca aşağıdaki belgelere dayanarak cevap ver."]
    for kimlik, _ in bulunanlar:
        satirlar.append(f"[{kimlik}] {belgeler[kimlik]}")
    satirlar.append(f"Soru: {soru}")
    return "\n".join(satirlar)


def sahte_llm(prompt):
    # SAHTE MODEL: gerçek bir LLM değil, birkaç kuraldan ibaret.
    satirlar = prompt.splitlines()
    soru = satirlar[-1].replace("Soru: ", "")
    baglam = [s for s in satirlar if s.startswith("[")]
    if not satirlar[0].startswith("Yalnızca"):
        # Bağlam yok: "ezberden" kendinden emin bir cevap uydurur.
        if "izin" in soru.lower():
            return "Yıllık izin 14 iş günüdür."
        return "Bunun için ilgili birime e-posta göndermeniz yeterlidir."
    if not baglam:
        return "Belgelerde bu sorunun cevabı yok."
    en_iyi = max(baglam, key=lambda s: len(set(sozcukler(s)) & set(sozcukler(soru))))
    kimlik, cumle = en_iyi[1:].split("] ", 1)
    return f"{cumle} [{kimlik}]"


for soru in ["Yıllık izin kaç iş günü?", "Toplantı odası nasıl ayrılır?"]:
    print("SORU:", soru)
    print("  RAG'siz :", sahte_llm(f"Soru: {soru}"))
    bulunanlar = getir(soru)
    print("  getirilen:", bulunanlar)
    print("  RAG'li  :", sahte_llm(prompt_kur(soru, bulunanlar)))
    print()
```

```text
SORU: Yıllık izin kaç iş günü?
  RAG'siz : Yıllık izin 14 iş günüdür.
  getirilen: [('izin-1', 0.539), ('rapor-1', 0.258)]
  RAG'li  : Kuzey Yazılım çalışanları yılda 20 iş günü ücretli yıllık izin kullanır. [izin-1]

SORU: Toplantı odası nasıl ayrılır?
  RAG'siz : Bunun için ilgili birime e-posta göndermeniz yeterlidir.
  getirilen: []
  RAG'li  : Belgelerde bu sorunun cevabı yok.
```

Programı parça parça okuyalım:

- `sozcukler` metni küçük harfe çevirip sözcüklere ayırıyor; `vektor` her sözcüğün kaç kez geçtiğini sayıyor. `kosinus`, iki sayım vektörünün ne kadar aynı yönü gösterdiğini 0 ile 1 arasında bir sayıyla veriyor.
- `getir`, soruyu her belgeyle karşılaştırıyor, puanları büyükten küçüğe diziyor ve ilk `k` sonuçtan puanı `esik` değerinin üstünde olanları döndürüyor. Bu, RAG'in **getirme** adımı.
- `prompt_kur`, talimatı, bulunan belgeleri kimlikleriyle ve soruyu tek bir metinde birleştiriyor. Bu, **zenginleştirme** adımı.
- `sahte_llm(prompt_kur(...))` çağrısı **üretim** adımı.

Çıktıda üç şey görülüyor. Birincisi, RAG'siz "model" yıllık izin sorusuna kendinden emin bir yanlış verdi: 14 gün, genel bir bilgiden gelen makul ama bu şirket için yanlış bir sayı. Gerçek modellerin halüsinasyonu da çoğu zaman böyle görünür: saçma değil, makul. İkincisi, RAG'li sürüm doğru cümleyi buldu ve cevabın yanına kaynağını (`[izin-1]`) yazdı. Üçüncüsü, koleksiyonda toplantı odası hakkında bir şey yoktu; getirici eşiğin üstünde hiçbir parça bulamadı ve model "cevap yok" dedi. RAG'siz sürüm ise yine bir cevap uydurdu.

Getiricinin `rapor-1` parçasını da getirdiğine dikkat edin: soruyla yalnızca "iş günü" sözcükleri ortak, konusu bambaşka. Getirici kusursuz değildir; ilgisiz parçalar da bağlama girer ve modelin onları ayıklaması gerekir. Gerçek bir RAG sisteminin bölümün geri kalanında göreceğiniz parçaları (iyi parçalama, daha iyi getirme, yeniden sıralama, bağlamı birleştirme, değerlendirme) bu küçük programdaki her satırın daha sağlam bir halidir.

::: tip Akılda tutun
Bir RAG sistemi en az üç parçadan oluşur: soruya göre parça bulan bir getirici, bu parçaları prompt'a yerleştiren bir prompt kurucu ve cevabı üreten bir model. Getirici hiçbir şey bulamazsa, doğru davranış cevap uydurmak değil, "bilmiyorum" demektir.
:::

## Terimin kökeni: Lewis ve arkadaşları (2020)

"Retrieval-augmented generation" adı, Lewis ve arkadaşlarının Mayıs 2020'de arXiv'de yayımladığı ve NeurIPS 2020'de sunulan "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks" makalesinden gelir. Makale, bugünkü kullanımdan biraz farklı bir şey önerdi.

Yazarlar iki tür belleği birleştirdi. Parametrik bellek (**parametric memory**), modelin ağırlıklarında saklanan bilgidir. Parametrik olmayan bellek (**non-parametric memory**) ise modelin dışında duran ve aranabilen bir belge koleksiyonudur. Özgün RAG modelinde:

- **Getirici**, DPR (Dense Passage Retrieval) adlı bir yoğun getiriciydi: BERT-base tabanlı bir sorgu kodlayıcı ve bir belge kodlayıcı. Yoğun getirme [Yoğun getirme](../16-embeddings-and-vector-databases/dense-retrieval) konusunda anlatıldı.
- **Parametrik olmayan bellek**, Aralık 2018 tarihli Wikipedia'nın 100 sözcüklük parçalara bölünmesiyle elde edilen yaklaşık 21 milyon belgeydi. Arama FAISS ile, HNSW yaklaşımıyla yapılıyordu.
- **Üretici** (**generator**), yaklaşık 400 milyon parametreli BART-large adlı bir kodlayıcı-kod çözücü modeldi (bkz. [Kodlayıcı-kod çözücü modeller](../10-large-language-models/encoder-decoder-models)).
- Getirici her soru için ilk k belgeyi buluyordu (eğitimde k = 5 ya da 10). **RAG-Sequence** bütün cevabı aynı belgelere dayandırırken, **RAG-Token** cevabın her token'ında farklı bir belgeden yararlanabiliyordu.

<RagRetrievalAugmentedGenerationLewisDiagram />

Bugünkü RAG'den en önemli farkı şudur: sorgu kodlayıcı ile üretici **birlikte eğitiliyordu**. Hangi belgenin getirileceği bir etiketle söylenmiyordu; model cevabı doğru üretmeyi öğrenirken getiricinin hangi belgeleri getirmesi gerektiğini de öğreniyordu. Belge kodlayıcı ve indeks ise sabit tutuldu. Yazarlar belge kodlayıcıyı güncellemenin güçlü sonuç için gerekli olmadığını bildirdi.

Makalenin iki sonucu bugün de RAG'in temel gerekçesidir:

- **Bilgiye dayalı sorularda güçlü sonuç.** RAG, açık alanlı soru cevaplamada Natural Questions, WebQuestions ve CuratedTrec veri kümelerinde o günün en iyi sonuçlarını verdi; Natural Questions'ta RAG-Sequence'ın tam eşleşme puanı 44,5'ti. Jeopardy sorusu üretme görevinde insan değerlendiriciler RAG-Token'ın çıktısını örneklerin %42,7'sinde, yalnızca BART'ınkini ise %7,1'inde daha olgusal buldu.
- **İndeksi değiştirerek bilgiyi güncellemek.** Yazarlar bir de Aralık 2016 tarihli Wikipedia'dan indeks kurdu ve iki tarih arasında değişen 82 dünya liderini `Who is {position}?` (`{görev} kimdir?`) kalıbıyla sordu. 2016 indeksiyle 2016 liderlerinin %70'i, 2018 indeksiyle 2018 liderlerinin %68'i doğru bulundu. İndeksler karıştırıldığında doğruluk %12'ye ve %4'e düştü. Yani modelin bilgisi, yeniden eğitilmeden, yalnızca indeksi değiştirerek güncellenebiliyordu.

::: tip Akılda tutun
Özgün RAG (2020), bir getirici ile bir üreticiyi birlikte eğitilen tek bir model olarak tanımladı. Bilginin ağırlıklarda değil değiştirilebilir bir indekste durması, RAG'in o günden bu yana en önemli fikridir.
:::

## Terimin anlamı nasıl genişledi?

2022'nin sonundan itibaren talimatla ayarlanmış sohbet modelleri yaygınlaşınca RAG sözcüğü daha geniş bir anlam kazandı. Bugün "RAG" dendiğinde çoğu zaman şu kastedilir: **eğitilmemiş, hazır bir LLM'in prompt'una, bir arama sisteminin bulduğu metni koymak.** Getirici ile model birlikte eğitilmez; birbirlerinden habersiz iki ayrı bileşendir ve aralarındaki tek bağ prompt'tur. Getirici de artık yalnızca yoğun bir vektör araması olmak zorunda değildir: BM25 gibi anahtar sözcük araması, ikisinin birleşimi olan hibrit arama, bir web arama motoru, bir SQL sorgusu ya da bir bilgi grafı olabilir.

Gao ve arkadaşlarının Aralık 2023'te arXiv'de yayımladığı "Retrieval-Augmented Generation for Large Language Models: A Survey" çalışması, bu geniş anlamdaki RAG'in gelişimini üç kalıpta toplar: getir-ekle-üret düzenindeki **basit RAG** (**naive RAG**), getirmeden önce ve sonra iyileştirmeler ekleyen **gelişmiş RAG** (**advanced RAG**) ve hattı değiştirilebilir modüllerden kuran **modüler RAG** (**modular RAG**). Bu kalıpların her biri bu bölümde ayrı bir sayfada anlatılıyor: [Basit RAG](./naive-rag), [Gelişmiş RAG](./advanced-rag) ve [Modüler RAG](./modular-rag). Getirmenin ne zaman ve kaç kez yapılacağına modelin kendisinin karar verdiği yaklaşımlar ise [Ajan tabanlı RAG](./agentic-rag) gibi sayfalarda.

Bu bölümde RAG sözcüğünü bu geniş anlamda kullanıyoruz: cevabı üretmeden önce dışarıdan bilgi getirip prompt'a koyan her sistem.

## RAG, ince ayar ve uzun bağlam

Modele bilmediği bilgiyi vermenin tek yolu RAG değildir. İki seçenek daha vardır:

- **İnce ayar (fine-tuning):** Modeli kendi verinizle biraz daha eğitip bilgiyi ağırlıklarına yerleştirmek (bkz. [Denetimli ince ayar](../10-large-language-models/supervised-fine-tuning)).
- **Uzun bağlam (long context):** Bütün belgeleri her istekte prompt'a koymak. Bugün bazı modellerin bağlam penceresi (**context window**) yüz binlerce token'a ulaşıyor (bkz. [Bağlam uzunluğu](../10-large-language-models/context-length)).

| | RAG | İnce ayar | Uzun bağlam |
| --- | --- | --- | --- |
| Bilgi nerede durur? | Dış indekste; her istekte ilgili parçalar prompt'a girer | Model ağırlıklarında | Her istekte prompt'un içinde, tamamı |
| Bilgiyi güncellemek | Belgeyi indekse eklemek ya da silmek | Yeniden eğitmek | Bir sonraki isteğe yeni metni koymak |
| Kaynak göstermek | Kolay: parça kimliği ve belge adı bilinir | Zor: bilginin nereden geldiği bilinmez | Mümkün: belgeler etiketlenebilir |
| İstek başına maliyet | Getirme ve kısa bir prompt | Düşük; bilgi zaten ağırlıklarda | Yüksek; önbellekle azaltılabilir |
| En iyi olduğu yer | Büyük, sık değişen, özel bilgi | Biçim, üslup, görev davranışı | Küçük koleksiyonlar, bütün metni gerektiren sorular |
| Zayıf yanı | Getirme hata yapabilir | Yeni olguları güvenilir öğretmek zor | Maliyet, gecikme, uzun bağlamda dikkat kaybı |

**RAG ile ince ayar.** Ovadia ve arkadaşlarının Aralık 2023'te arXiv'de yayımladığı "Fine-Tuning or Retrieval? Comparing Knowledge Injection in LLMs" çalışması, modele bilgi eklemenin bu iki yolunu karşılaştırdı. Gözetimsiz ince ayar (metinleri modele yalnızca okutmak) bir miktar kazanç sağladı, ama RAG hem modelin eğitimde gördüğü bilgilerde hem de tamamen yeni bilgilerde sürekli olarak daha iyi sonuç verdi. Yazarlar, modelin ince ayarla yeni bir olguyu öğrenebilmesi için aynı olgunun birçok farklı biçimde yazılmış haline maruz kalmasının yardımcı olabileceğini de bildirdi. Bu ikisi birbirinin rakibi de değildir: ince ayar modele **nasıl** cevap vereceğini (biçim, üslup, alan dili), RAG ise **neyi** bileceğini vermek için daha uygundur. İkisi birlikte de kullanılabilir.

**RAG ile uzun bağlam.** Koleksiyonunuz küçükse en basit çözüm, hepsini prompt'a koymaktır. Anthropic, Eylül 2024'te yayımladığı "Introducing Contextual Retrieval" yazısında bunu açıkça önerdi: bilgi tabanınız 200.000 token'dan (yaklaşık 500 sayfa) küçükse, onu bütünüyle prompt'a koyabilirsiniz ve RAG'e gerek kalmayabilir. Aynı yazı, sık kullanılan prompt'ları istekler arasında saklayan prompt önbelleğinin (**prompt caching**) gecikmeyi iki kattan fazla ve maliyeti %90'a kadar azaltabildiğini bildirdi. Li ve arkadaşlarının "Retrieval Augmented Generation or Long-Context LLMs?" çalışması (EMNLP 2024) da yeterli kaynak ayrıldığında uzun bağlamın ortalamada RAG'den daha iyi sonuç verdiğini, ama RAG'in belirgin biçimde daha ucuz kaldığını buldu. Yazarların önerdiği Self-Route yöntemi, her soruyu modelin kendi değerlendirmesine göre RAG'e ya da uzun bağlama yönlendirerek uzun bağlama yakın başarıyı çok daha düşük maliyetle koruyor.

Koleksiyon büyüdükçe (binlerce belge, milyonlarca token) uzun bağlam ya pencereye sığmaz ya da her istekte bütün koleksiyonu okutmak pahalılaşır. Uzun bağlamda bilginin ortada kaybolabileceği de bilinmektedir (bkz. [Ortada kaybolma sorunu](./lost-in-the-middle)). Bu yüzden pratik kural şöyledir: küçük ve sabit bir koleksiyonda önce bütün metni prompt'a koymayı deneyin; koleksiyon büyükse, sık değişiyorsa ya da kullanıcıya göre farklı belgeler görünmesi gerekiyorsa RAG kurun.

::: tip Akılda tutun
Bilgiyi modele vermenin üç yolu vardır: ağırlıklara (ince ayar), her isteğin prompt'una bütünüyle (uzun bağlam) ya da her isteğin prompt'una yalnızca ilgili parçalarıyla (RAG). Davranışı ince ayarla, bilgiyi RAG ya da uzun bağlamla verin.
:::

## RAG neyi çözmez?

RAG halüsinasyonu azaltır, ama ortadan kaldırmaz. Hatanın kaynağı modelden getiriciye ve belgelere de taşınır. Tipik sorunlar şunlardır:

- **Getirme yanlış parçayı getirir ya da doğru parçayı kaçırır.** Model yalnızca önüne konanı görür. Doğru parça bağlamda yoksa, en iyi model bile ya "bilmiyorum" der ya da yanlış parçadan yanlış bir cevap çıkarır. Getirmenin kalitesi, bütün sistemin tavanıdır.
- **Model bağlamı yanlış kullanır.** Doğru parça bağlamda olsa da model onu gözden kaçırabilir, yanlış okuyabilir ya da kendi ezberindeki bilgiyle karıştırabilir. Magesh ve arkadaşlarının Mayıs 2024'te yayımladığı "Hallucination-Free?" çalışması, RAG kullanan ticari hukuk araştırma araçlarını (Lexis+ AI ve Thomson Reuters'ın araçları) test etti. Satıcılar RAG'in halüsinasyonu "ortadan kaldırdığını" söylese de araçlar sorguların %17 ile %33'ünde halüsinasyon üretti. Bu oran genel amaçlı GPT-4'ten düşüktü, ama sıfır değildi.
- **Belgelerin kendisi yanlış, eski ya da çelişkilidir.** RAG, belgelere sadık bir cevap üretir; belge yanlışsa cevap da yanlıştır. Eski ve yeni politika aynı indeksteyse model hangisini kullanacağını tahmin etmek zorunda kalır (bkz. [Belge sürümleme](./document-versioning)).
- **Bütün koleksiyona yayılan sorular.** "Bu raporların ortak temaları neler?" gibi bir sorunun cevabı tek bir parçada değil, yüzlerce parçanın toplamındadır. İlk k parçayı getiren basit bir RAG bu soruyu iyi cevaplayamaz; [GraphRAG yaklaşımı](./graphrag) ve [RAPTOR yaklaşımı](./raptor) bu tür sorular için geliştirildi.
- **Akıl yürütme ve hesap.** Doğru belgeyi bulmak, belgedeki sayılarla doğru hesap yapmayı garanti etmez.

Bu sorunların her biri ölçülerek fark edilir. RAG'i değerlendirmenin yolu, getirmeyi ve üretimi ayrı ayrı ölçmektir; bu bölümün son grubu bu işe ayrıldı (bkz. [RAG değerlendirmesi](./rag-evaluation)).

::: warning "RAG kullanıyoruz, halüsinasyon olmaz" demeyin
RAG, cevabı belgelere bağlar ama modeli belgelere uymaya zorlamaz. Ölçmeden, belgelerde olmayan bir şeyi söylemeyeceğini varsaymayın. Cevaptaki iddiaların getirilen bağlamla desteklenip desteklenmediğini [Dayanaklılık ve sadakat değerlendirmesi](./faithfulness-evaluation) ile ölçün ve kullanıcıya her zaman kaynakları gösterin.
:::

::: danger Bilgi tabanı yeni bir saldırı yüzeyidir
RAG'de modelin okuduğu metni artık siz değil, indekse belge koyabilen herkes belirler. Zou ve arkadaşlarının "PoisonedRAG" çalışması (USENIX Security 2025), milyonlarca metin içeren bir bilgi tabanına hedef soru başına yalnızca beş kötü niyetli metin eklemenin, modele saldırganın seçtiği cevabı %90 başarıyla verdirebildiğini gösterdi. Getirilen bir belgeye gizlenmiş talimatlar da modeli yönlendirebilir (dolaylı istem enjeksiyonu; bkz. [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection)). Önlem olarak indekse yalnızca kimin, hangi kaynaktan belge ekleyebileceğini sınırlayın, her parçanın kaynağını üst veri olarak saklayın ve getirilen metni her zaman talimat değil veri olarak işleyin. Böylece kötü niyetli bir metin hem indekse girmekte zorlanır hem de girdiğinde izi sürülebilir. Ayrıntılar [Bağlam ekleme](./context-injection) sayfasında.
:::

::: danger Getirme, yetki denetiminden geçmelidir
Bir RAG sistemi, kullanıcının görmeye yetkisi olmayan bir belgeyi getirip prompt'a koyarsa, model o belgenin içeriğini cevabında kullanıcıya aktarabilir. Modele "bu kullanıcıya gizli bilgileri gösterme" demek bir güvenlik önlemi değildir. Her parçayı yetki bilgisiyle birlikte indeksleyin ve getirme sırasında, model hiçbir şey görmeden önce, kullanıcının yetkisine göre filtreleyin. Konu [RAG'de üst veri filtreleme](./metadata-filtering) ve [Çok kiracılı RAG](./multi-tenant-rag) sayfalarında ayrıntılı anlatılıyor.
:::

## Bölümün ilk sayfaları

Bu sayfa RAG'in bütün resmini verdi. Sıradaki sayfalar bu resmi parçalarına ayırıyor: [RAG mimarisi](./rag-architecture) bileşenleri, [RAG hattı](./rag-pipeline) çevrim dışı indeksleme ile çevrim içi sorgu hattını, [Getirme hattı](./retrieval-pipeline) ve [Üretim hattı](./generation-pipeline) sorgudan cevaba uzanan adımları anlatıyor. [Bilgiye dayandırma](./knowledge-grounding) modelin cevabını kaynaklara nasıl bağlayacağınızı, [Dış bilgi getirme](./external-knowledge-retrieval) bilginin hangi kaynaklardan gelebileceğini, [Bağlam ekleme](./context-injection) de getirilen metnin prompt'a nasıl güvenle yerleştirileceğini gösteriyor.

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Getirmeyle zenginleştirilmiş üretim | retrieval-augmented generation (RAG) | Cevabı üretmeden önce ilgili belgeleri getirip prompt'a koyan yaklaşım. |
| Getirme / getirici | retrieval / retriever | Soruya göre ilgili parçaları bulma işi ve bu işi yapan bileşen. |
| Üretim / üretici | generation / generator | Cevabı üreten adım ve model. |
| Parça | chunk | Belgenin getirilebilir küçük bölümü. |
| Parametrik bellek | parametric memory | Modelin ağırlıklarında saklanan bilgi. |
| Parametrik olmayan bellek | non-parametric memory | Modelin dışında duran, aranabilen belge koleksiyonu. |
| Bilgi kesim tarihi | knowledge cutoff | Eğitim verisinin toplandığı son tarih. |
| Halüsinasyon | hallucination | Modelin akıcı ama yanlış ya da uydurma bilgi üretmesi. |
| İnce ayar | fine-tuning | Hazır bir modeli kendi verinizle biraz daha eğitmek. |
| Bağlam penceresi | context window | Modelin bir istekte okuyabildiği en fazla token sayısı. |
| Prompt önbelleği | prompt caching | Tekrar eden prompt önekini istekler arasında saklayıp yeniden kullanmak. |

## Özet

::: tip Özet
- LLM'ler bilgi kesim tarihinden sonrasını ve özel verinizi bilmez; bilmediklerinde de akıcı bir cevap uydurabilir (halüsinasyon).
- RAG üç adımdır: soruya göre ilgili parçaları getir, bunları prompt'a ekle, cevabı bu parçalara dayanarak üret. Bilgi değiştirilebilir bir indekste durur ve kaynak gösterilebilir.
- Terim, Lewis ve arkadaşlarının NeurIPS 2020 makalesinden gelir: DPR getirici, BART-large üretici ve 21 milyon Wikipedia parçası birlikte eğitildi; indeksi değiştirmek modelin bilgisini güncelledi.
- Bugün RAG daha geniş anlamda, hazır bir LLM'in prompt'una herhangi bir arama sisteminin bulduğu metni koymak demektir.
- İnce ayar davranış ve biçim için, RAG ve uzun bağlam bilgi için daha uygundur. Küçük koleksiyonlarda bütün metni prompt'a koymak (Anthropic, 2024: 200.000 token'ın altı) RAG'den basit olabilir.
- RAG halüsinasyonu azaltır ama sıfırlamaz: getirme hataları, bağlamın yanlış kullanılması, eski ya da yanlış belgeler sorun olmaya devam eder (hukuk araçlarında %17–33, Magesh ve arkadaşları, 2024).
- Bilgi tabanı bir saldırı yüzeyidir ve getirme yetki denetiminden geçmelidir.
:::

## Kaynaklar

- [Lewis ve arkadaşları (2020): Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (arXiv)](https://arxiv.org/abs/2005.11401)
- [Gao ve arkadaşları (2023): Retrieval-Augmented Generation for Large Language Models: A Survey (arXiv)](https://arxiv.org/abs/2312.10997)
- [Ovadia ve arkadaşları (2023): Fine-Tuning or Retrieval? Comparing Knowledge Injection in LLMs (arXiv)](https://arxiv.org/abs/2312.05934)
- [Li ve arkadaşları (2024): Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach (arXiv)](https://arxiv.org/abs/2407.16833)
- [Anthropic (2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [Magesh ve arkadaşları (2024): Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools (arXiv)](https://arxiv.org/abs/2405.20362)
- [Zou ve arkadaşları (2024): PoisonedRAG: Knowledge Corruption Attacks to Retrieval-Augmented Generation of Large Language Models (arXiv)](https://arxiv.org/abs/2402.07867)
