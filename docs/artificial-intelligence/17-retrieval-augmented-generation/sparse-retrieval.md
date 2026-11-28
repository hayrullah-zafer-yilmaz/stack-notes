---
title: "RAG'de seyrek getirme (Sparse Retrieval)"
description: Seyrek getirmenin RAG hattındaki yeri, kodlar, adlar, nadir terimler ve kapsam dışı sorularda yoğun getirmeye karşı kazandırdıkları, parça düzeyinde BM25 (IDF'nin parçalarla hesaplanması, parçaya başlık eklemek, uzunluk düzeltmesi ve araçların farklı varsayılanları), eşleşmenin olmaması ve kapsama oranıyla "iyi sonuç yok" kararı, eş anlamlılarda ve Türkçe eklerde tipik hatalar, soru türüne göre ölçmek, tuzaklar ve kişisel verinin birebir bulunması.
---

# RAG'de seyrek getirme (Sparse Retrieval)

Bir çalışan RAG asistanına "E-4021 hatası ne anlama geliyor?" diye soruyor. Yoğun getirici, hata mesajlarıyla ilgili bütün parçaları "konuca yakın" bulur ve E-4012 parçasını öne koyabilir. Sözcük eşleştiren bir getirici ise "4021" terimini yalnızca tek bir parçada bulur ve onu hemen getirir. Bu sayfa, seyrek getirmenin RAG hattında hangi soruları kurtardığını, parça düzeyinde nasıl ayarlandığını, sonuç bulamadığını nasıl anladığını ve nerede tökezlediğini anlatıyor.

::: info Bu konuda
- Kısa hatırlatma: seyrek getirme ve BM25
- RAG'de kurtardığı sorular
- Aynı test kümesinde yoğun ve seyrek getirme
- Parça düzeyinde BM25: IDF, başlıklar ve uzunluk
- "İyi sonuç yok" kararı: eşleşme ve kapsama
- Seyrek getirmenin RAG'de tökezlediği sorular
- Tuzaklar ve güvenlik
:::

## Kısa hatırlatma

Seyrek getirme (**sparse retrieval**), sorguyu ve belgeleri sözlük boyutunda, değerlerinin çoğu sıfır olan vektörlerle temsil eder. Puana yalnızca sorgu ile belgenin ortak terimleri katkı yapar ve arama, ters indeks (**inverted index**) sayesinde yalnızca sorgu terimlerini içeren belgeleri okur. Terim ağırlıkları en yaygın olarak BM25 formülüyle hesaplanır: terimin parçada kaç kez geçtiği, koleksiyonda ne kadar nadir olduğu (IDF) ve parçanın uzunluğu. Ağırlıkları bir dil modeliyle tahmin eden SPLADE gibi öğrenilmiş seyrek modeller de vardır. Bunların hepsi Bölüm 16'da anlatıldı: [Seyrek getirme](../16-embeddings-and-vector-databases/sparse-retrieval), [BM25 sıralama fonksiyonu](../16-embeddings-and-vector-databases/bm25) ve metnin terimlere nasıl ayrıldığı için [Tam metin araması](../16-embeddings-and-vector-databases/full-text-search). Bir önceki sayfa, [RAG'de yoğun getirme](./dense-retrieval), aynı soruları vektörlerle arıyordu; bu sayfa aynı koleksiyonu ve aynı test kümesini kullanıyor.

## RAG'de kurtardığı sorular

Seyrek getirme, cevabın **tam yazımı önemli** bir dizgeye bağlı olduğu sorularda güçlüdür. Bir RAG sisteminde bu sorular azımsanmayacak kadar çoktur:

- **Kodlar ve numaralar:** hata kodları (`E-4021`), ürün ve parça numaraları, sürüm numaraları, sipariş ve talep numaraları.
- **Özel adlar:** kişi, ekip, müşteri, proje ve ürün adları.
- **Belge içi referanslar:** madde numaraları ("Madde 7.2"), form adları, dosya adları.
- **Yeni terimler:** gömme modeli eğitildikten sonra ortaya çıkmış bir ürün adı ya da şirketinize özgü bir kısaltma. Model bu dizgeyi hiç görmemiştir; BM25 için ise sıradan, nadir ve dolayısıyla değerli bir terimdir.
- **Birebir alıntılar:** kullanıcının yapıştırdığı bir hata mesajı ya da bir cümle.

Anthropic'in "Introducing Contextual Retrieval" yazısı (Eylül 2024) aynı noktayı bir örnekle anlatır: teknik destek belgelerinde "Error code TS-999" diye arayan bir kullanıcıya gömme modeli hata kodlarıyla ilgili genel içerik döndürebilir ama tam "TS-999" eşleşmesini kaçırabilir; BM25 ise bu dizgeyi doğrudan arar. Yazıya göre BM25, benzersiz tanımlayıcılar ya da teknik terimler içeren sorgularda özellikle etkilidir.

Bunlara bir tane daha eklemek gerekir: **kapsam dışı sorular.** Yoğun getirici her soruya bir şey döndürür. Seyrek getirici ise soruyla ortak terimi olmayan bir koleksiyonda hiçbir şey döndürmez ve bu "bulamadım" demenin doğal bir sinyalidir. Aşağıda bunun sınırlarını da göreceğiz.

## Aynı test kümesinde yoğun ve seyrek getirme

Aşağıdaki kod, önceki sayfadaki on iki parçalık şirket içi bilgi tabanını BM25 ile arıyor. BM25 uygulaması [BM25 sıralama fonksiyonu](../16-embeddings-and-vector-databases/bm25) sayfasındakiyle aynı formülü kullanıyor (k1 = 1,2, b = 0,75, Lucene türü IDF); burada bir fonksiyonun içine alındı ki aynı kodla başka koleksiyonlar da indekslenebilsin. `sahte_llm` gerçek bir LLM değildir; kuralları önceki sayfadakiyle aynıdır: bağlam boşsa "YOK" der, doluysa soruyla en çok sözcük paylaşan parçaya dayanır ve "bilmiyorum" demeyi bilmez. Test kümesi de aynıdır.

```python
import math
import re
from collections import Counter

parcalar = {
    "izin#1": "Yıllık izin hakkı, kıdemi bir ile beş yıl arasında olan çalışanlar için yılda 14 iş günüdür.",
    "izin#2": "Kıdemi beş yıldan fazla, on beş yıldan az olan çalışanlar yılda 20 iş günü yıllık izin kullanır.",
    "izin#3": "İzin talepleri, izin başlangıcından en az iki hafta önce yöneticiye iletilmelidir.",
    "seyahat#1": "Yurt içi seyahatlerde otel ve ulaşım faturaları 30 gün içinde masraf sistemine yüklenir.",
    "seyahat#2": "Yurt dışı seyahatlerde günlük harcırah 50 avrodur.",
    "vpn#1": "VPN bağlantısında E-4012 hatası alırsanız istemciyi kapatıp yeniden başlatın.",
    "vpn#2": "E-4021 hatası parolanızın süresinin dolduğunu gösterir; parolanızı portaldan yenileyin.",
    "parola#1": "Parolalar 90 günde bir değiştirilmeli ve en az 12 karakter olmalıdır.",
    "uzaktan#1": "Uzaktan çalışma haftada en fazla iki gündür ve ekip liderinin onayını gerektirir.",
    "ekip#1": "Altyapı ekibinin yöneticisi Selin Aydın, veri ekibinin yöneticisi Murat Demir'dir.",
    "nobet#1": "Altyapı ekibi hafta sonu nöbetini cumartesi günleri tutar.",
    "egitim#1": "Eğitim bütçesi kişi başı yılda 10.000 TL'dir; konferans ücretleri bu bütçeden karşılanır.",
}


def tr_kucuk(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def sozcukler(metin):
    return re.findall(r"\w+", tr_kucuk(metin))


def bm25_indeksi(parcalar, k1=1.2, b=0.75):
    terimler = {kimlik: sozcukler(metin) for kimlik, metin in parcalar.items()}
    N = len(terimler)
    ort = sum(len(t) for t in terimler.values()) / N
    df = Counter()
    for t in terimler.values():
        df.update(set(t))

    def idf(terim):
        return math.log(1 + (N - df[terim] + 0.5) / (df[terim] + 0.5))

    def ara(sorgu, k=3):
        puanlar = []
        for kimlik, t in terimler.items():
            sayac = Counter(t)
            carpan = 1 - b + b * len(t) / ort
            puan = sum(idf(q) * sayac[q] * (k1 + 1) / (sayac[q] + k1 * carpan)
                       for q in sozcukler(sorgu) if sayac[q])
            if puan > 0:
                puanlar.append((puan, kimlik))
        puanlar.sort(key=lambda x: (-x[0], x[1]))
        return [(kimlik, round(p, 2)) for p, kimlik in puanlar[:k]]

    return ara, idf


bm25_ara, idf = bm25_indeksi(parcalar)


def sahte_llm(soru, baglam):
    # SAHTE: gerçek bir LLM değil (kurallar RAG'de yoğun getirme sayfasındakiyle aynı).
    if not baglam:
        return "YOK"
    soru_sozcukleri = set(sozcukler(soru))
    return max(baglam, key=lambda kimlik: len(soru_sozcukleri & set(sozcukler(parcalar[kimlik]))))


test_kumesi = [
    ("Üç yıllık çalışanım, tatil hakkım kaç gün?", "izin#1"),
    ("E-4021 hatası ne anlama geliyor?", "vpn#2"),
    ("Yurt dışında günlük harcırah ne kadar?", "seyahat#2"),
    ("Haftada kaç gün evden çalışabilirim?", "uzaktan#1"),
    ("Parolam en az kaç karakter olmalı?", "parola#1"),
    ("Faturalarımı nereye yüklemeliyim?", "seyahat#1"),
    ("Selin Aydın kimdir?", "ekip#1"),
    ("Otopark ücreti ne kadar?", None),
]

dogru = 0
for soru, altin in test_kumesi:
    sonuc = bm25_ara(soru)
    cevap = sahte_llm(soru, [kimlik for kimlik, _ in sonuc])
    dogru += cevap == (altin or "YOK")
    print(f"{'✓' if cevap == (altin or 'YOK') else '✗'} {soru:43} {cevap:10} {sonuc}")
print("doğru cevap:", dogru, "/", len(test_kumesi))
```

```text
✗ Üç yıllık çalışanım, tatil hakkım kaç gün?  seyahat#1  [('seyahat#1', 2.06), ('izin#1', 1.43), ('izin#2', 1.39)]
✓ E-4021 hatası ne anlama geliyor?            vpn#2      [('vpn#2', 5.8), ('vpn#1', 3.5)]
✓ Yurt dışında günlük harcırah ne kadar?      seyahat#2  [('seyahat#2', 7.14), ('seyahat#1', 1.58)]
✓ Haftada kaç gün evden çalışabilirim?        uzaktan#1  [('uzaktan#1', 2.13), ('seyahat#1', 2.06)]
✓ Parolam en az kaç karakter olmalı?          parola#1   [('parola#1', 4.9), ('izin#3', 2.69), ('uzaktan#1', 1.3)]
✗ Faturalarımı nereye yüklemeliyim?           YOK        []
✓ Selin Aydın kimdir?                         ekip#1     [('ekip#1', 4.42)]
✓ Otopark ücreti ne kadar?                    YOK        []
doğru cevap: 6 / 8
```

`bm25_indeksi` bir koleksiyonu alıyor, her parçayı terimlerine ayırıyor, ortalama parça uzunluğunu ve her terimin kaç parçada geçtiğini (`df`) hesaplıyor ve iki fonksiyon döndürüyor: `ara` ve `idf`. Bir fonksiyonun içinde tanımlanıp dışarı döndürülen `ara`, dıştaki `terimler`, `df` ve `ort` değişkenlerini hatırlar; buna kapanış (**closure**) denir. `ara`, puanı sıfır olan parçaları listeye almıyor; bu yüzden ortak terimi olmayan sorularda liste boş kalıyor.

Sonucu önceki sayfanın yoğun getirici tablosuyla yan yana koyalım. Yoğun getirme aynı sekiz sorudan 5'ini, BM25 6'sını doğru cevaplattı. Ama asıl bilgi toplamda değil, **hangi** sorularda kazandıklarındadır:

<RagSparseRetrievalQueryTypesDiagram />

- **E-4021:** BM25 "4021" terimini yalnızca `vpn#2`'de buldu ve onu 5,8 puanla açık farkla birinci yaptı. Yoğun getiricide doğru parça ikinci sıradaydı ve ancak k = 2 ya da daha büyükken bağlama giriyordu.
- **Selin Aydın:** "selin" ve "aydın" koleksiyonda tek bir parçada geçiyor; IDF'leri yüksek. Yoğun getirici bu soruda hiçbir şey bulamamıştı.
- **Otopark:** Hiçbir terim eşleşmedi, liste boş kaldı ve sahte LLM doğru biçimde "YOK" dedi. Yoğun getirici ise eğitim bütçesi parçasını getirip yanlış bir cevaba yol açmıştı.
- **Tatil:** "tatil" hiçbir parçada yok. BM25, sorudaki "gün" sözcüğünü `seyahat#1`'deki "30 gün" ifadesiyle eşleştirdi ve onu birinci yaptı. Yoğun getirici burada kazanmıştı.
- **Faturalarımı:** Parçada "faturaları" yazıyor; ek farklı olduğu için terimler eşleşmedi. İki getirici de bu soruyu kaçırdı.

::: tip Akılda tutun
Seyrek ve yoğun getirme farklı soruları kurtarır: biri tam yazımı, öteki anlamı yakalar. İkisini toplam puanla değil, soru türlerine göre karşılaştırın.
:::

## Parça düzeyinde BM25

BM25'i bir RAG indeksinde kullandığınızda formül aynı kalır, ama "belge" yerine parça geçer. Bunun üç sonucu vardır.

**IDF parçalarla hesaplanır.** IDF, bir terimin kaç **parçada** geçtiğine bakar. Uzun bir izin yönetmeliği yirmi parçaya bölünmüşse ve "izin" sözcüğü bu parçaların hepsinde geçiyorsa, "izin" koleksiyonda sık bir terim gibi görünür ve IDF'si düşer. Bu çoğu zaman istenen davranıştır: yönetmeliğin içindeki parçaları birbirinden ayıran şey "izin" değil, "mazeret" ya da "doğum" gibi terimlerdir. Ama parçalamayı değiştirdiğinizde IDF değerlerinin ve dolayısıyla sıralamanın da değişeceğini bilin.

**Parça, belgenin bağlamını kaybeder.** Bir belgenin başlığında geçen ve parçanın kendisinde tekrar edilmeyen sözcükler, o parçanın BM25 puanına hiç katkı yapmaz. Aşağıdaki kod bunu gösteriyor ve önceki kodun devamıdır. Üç parçalı bir seyahat politikası iki biçimde indeksleniyor: yalnızca parça metniyle ve parçanın önüne belge başlığı ile bölüm başlığı eklenmiş haliyle.

```python
politika_parcalari = {
    "sp#1": ("Yurt içi masraflar", "Otel ve ulaşım faturaları 30 gün içinde yüklenir."),
    "sp#2": ("Yurt dışı harcırahı", "Günlük tutar 50 avrodur; konaklama bu tutara dahil değildir."),
    "sp#3": ("Onay", "Seyahatten önce yöneticinizin onayını alın."),
}

basliksiz = {k: metin for k, (baslik, metin) in politika_parcalari.items()}
baslikli = {k: f"Seyahat politikası > {baslik}: {metin}" for k, (baslik, metin) in politika_parcalari.items()}

soru = "Yurt dışı harcırahı ne kadar?"
for ad, koleksiyon in [("başlıksız", basliksiz), ("başlıklı", baslikli)]:
    ara, _ = bm25_indeksi(koleksiyon)
    print(f"{ad:9} {ara(soru)}")
```

```text
başlıksız []
başlıklı  [('sp#2', 2.25), ('sp#1', 0.45)]
```

Başlıksız indekste cevabı içeren `sp#2` parçası "Günlük tutar 50 avrodur" diyor; "yurt", "dışı" ve "harcırahı" sözcükleri yalnızca bölüm başlığında geçtiği için parça hiç bulunamadı. Başlık eklenince parça 2,25 puanla birinci geldi. `sp#1` de "Yurt içi masraflar" başlığındaki "yurt" sözcüğü yüzünden düşük bir puanla listeye girdi. Parçaya belgedeki yerini anlatan bilgi eklemek [Bağlamsal parçalama](./contextual-chunking), bunu hem vektör hem BM25 için yapan yaklaşım [Bağlamsal getirme](./contextual-retrieval) konusunda anlatılıyor.

<RagSparseRetrievalChunkHeaderDiagram />

**Uzunluk düzeltmesinin etkisi azalır.** BM25'in b parametresi uzun belgeleri cezalandırır. Belgeler yaklaşık eşit boyutlu parçalara bölündüğünde parça uzunlukları birbirine yakınlaşır ve bu düzeltmenin etkisi küçülür. Ama araçların varsayılanları aynı değildir: Lucene ve Elasticsearch k1 = 1,2 ve b = 0,75 kullanırken ([BM25 sıralama fonksiyonu](../16-embeddings-and-vector-databases/bm25)), Pyserini'nin `set_bm25` metodu (Aralık 2026'daki kaynak kodu) k1 = 0,9 ve b = 0,4 varsayılanlarıyla gelir. Aynı parçalar iki araçta farklı puan alabilir; parametreleri kendi test kümenizde deneyin.

::: tip Akılda tutun
RAG'de BM25 parçaları puanlar ve parça, belgenin başlığını bilmez. Başlığı ve bölüm adını parçanın metnine eklemek, yalnızca orada geçen sözcüklerle sorulan soruları kurtarır.
:::

## "İyi sonuç yok" kararı: eşleşme ve kapsama

Seyrek getiricinin "bulamadım" demesi kolay görünür: ortak terim yoksa liste boştur. Ama sorudaki tek bir sıradan sözcük bile bir eşleşme yaratabilir. "Tatil" sorusunda "gün" sözcüğü bunu yaptı. BM25 puanına bir eşik koymak da kolay değildir, çünkü puan sınırsızdır ve sorgudaki terim sayısına göre değişir: üç nadir terimli bir sorgu 10 puan alabilirken tek terimli bir sorgunun en iyi eşleşmesi 2 puanda kalabilir.

Daha sağlam bir sinyal, sorudaki **önemli** terimlerin ne kadarının en iyi parçada bulunduğudur. Aşağıdaki kod, önceki kodun devamıdır ve bunu kapsama oranı olarak hesaplıyor: sorudaki boş sözcük dışı terimlerin IDF toplamının, en iyi parçada da geçen terimlere düşen payı. IDF, nadir terimlere daha çok ağırlık verdiği için "4021" gibi bir terimin eşleşmesi oranı çok, "gün" gibi bir terimin eşleşmesi az artırır.

```python
bos_sozcukler = {"ne", "kaç", "en", "az", "bir", "ve", "mi", "bu", "kadar", "nasıl", "nereye", "hangi"}


def kapsama(soru, kimlik):
    terimler = [t for t in set(sozcukler(soru)) if t not in bos_sozcukler]
    parca_terimleri = set(sozcukler(parcalar[kimlik]))
    toplam = sum(idf(t) for t in terimler)
    eslesen = sum(idf(t) for t in terimler if t in parca_terimleri)
    return eslesen / toplam if toplam else 0.0


for soru in ["E-4021 hatası ne anlama geliyor?", "Selin Aydın kimdir?",
             "Otoparkta en az kaç saat kalabilirim?"]:
    ilk = bm25_ara(soru, k=1)
    if not ilk:
        print(f"{soru:40} eşleşme yok")
        continue
    kimlik, puan = ilk[0]
    print(f"{soru:40} {kimlik:9} bm25={puan:<5} kapsama={kapsama(soru, kimlik):.2f}")
```

```text
E-4021 hatası ne anlama geliyor?         vpn#2     bm25=5.8   kapsama=0.46
Selin Aydın kimdir?                      ekip#1    bm25=4.42  kapsama=0.57
Otoparkta en az kaç saat kalabilirim?    izin#3    bm25=2.69  kapsama=0.00
```

"Otoparkta en az kaç saat kalabilirim?" sorusu bilgi tabanında cevabı olmayan bir soru. Yine de BM25 `izin#3`'ü 2,69 puanla getirdi, çünkü o parçada da "en az" ifadesi geçiyor ("en az iki hafta önce"). Ham puana bakan bir eşik bu parçayı geçirebilirdi. Kapsama oranı ise 0,00, çünkü "en" ve "az" boş sözcük sayıldı ve sorunun asıl terimlerinden ("otoparkta", "saat", "kalabilirim") hiçbiri parçada yok.

Doğru cevaplı iki sorunun oranı da 1'den uzak: 0,46 ve 0,57. Nedeni, "anlama", "geliyor" ve "kimdir" gibi soru kalıbı sözcüklerinin koleksiyonda hiç geçmemesi; bu yüzden IDF'leri en yüksek değeri alıyor ve paydayı büyütüyor. Bu sözcükleri boş sözcük listesine ekleyebilir ya da eşiği düşük tutabilirsiniz (örneğin 0,3). Eşiğin doğru değeri, yoğun getirmede olduğu gibi, cevaplı ve cevapsız sorulardan oluşan etiketli bir kümeyle seçilir.

::: warning Boş sözcük listesini körü körüne kopyalamak
Hazır Türkçe boş sözcük listeleri "en", "az", "çok" gibi sözcükleri içerebilir. "En az 12 karakter" gibi ifadelerde bu sözcükler anlam taşır; bir RAG sorusunun cevabı tam olarak bu sınıra bağlı olabilir. Boş sözcükleri indeksten silmek yerine yalnızca "iyi sonuç yok" kararında ve kapsama hesabında görmezden gelmek daha güvenlidir.
:::

## Seyrek getirmenin RAG'de tökezlediği sorular

Testteki iki hata, seyrek getirmenin RAG'deki iki temel zayıflığıdır:

- **Eş anlamlılar ve farklı ifadeler.** Kullanıcı "tatil" dedi, belge "yıllık izin" diyor. Bu, Bölüm 16'da anlatılan sözcük uyuşmazlığı (**vocabulary mismatch**) sorunudur. RAG kullanıcıları belgeyi yazan kişinin terimlerini bilmez; soruyu kendi sözcükleriyle sorar. Çözümler: yoğun getirmeyle birleştirmek ([Hibrit getirme](./hybrid-retrieval)), sorguya eş anlamlılar eklemek ([Sorgu genişletme](./query-expansion)) ya da soruyu birkaç farklı biçimde aramak ([Çoklu sorguyla getirme](./multi-query-retrieval)).
- **Türkçe ekler.** "Faturalarımı" ile "faturaları", "nöbet" ile "nöbetini" farklı terimlerdir. Kök bulmayan bir çözümleyiciyle Türkçe bir RAG indeksi, soruların önemli bir kısmında ekler yüzünden eşleşme kaçırır. Çözümleyici seçenekleri ve Türkçe için ölçülmüş yaklaşımlar [Anahtar sözcükle getirme](./keyword-retrieval) konusunda.

Bunlara iki küçük zayıflık eklenebilir. Yazım hataları ("harcirah", "sifre") hiçbir terimle eşleşmez; düzeltme [Sorguyu yeniden yazma](./query-rewriting) konusunda. Sohbetteki takip soruları ("Peki yurt dışında?") arama terimlerini taşımaz; bu da aynı sayfanın konusudur.

::: tip Akılda tutun
Seyrek getirmenin RAG'deki iki ana zayıflığı, kullanıcının belgedekinden farklı sözcük seçmesi ve Türkçe eklerdir. İkisi de sorgu tarafında ya da çözümleyicide çözülür, BM25 formülünde değil.
:::

## Ölçerken soru türlerini ayırın

Bir RAG sisteminin test kümesi, kullanıcıların gerçek soru dağılımını yansıtmalıdır. Destek ekibinin kullandığı bir asistanda soruların yarısı hata koduyla geliyorsa, test kümesinin de yarısı öyle olmalıdır. Sonra her ölçüyü **soru türüne göre ayrı ayrı** raporlayın: kod, ad, açıklama, kapsam dışı. Örnekteki toplamlar (5/8 ve 6/8) iki getiricinin neredeyse eşit olduğunu söylüyor; tür tablosu ise birbirinin eksiğini kapattıklarını gösteriyor. Bu bilgi, bir sonraki sayfadaki hibrit getirmenin gerekçesidir. Test kümesini kurmak ve ölçüleri hesaplamak [Getirme değerlendirmesi](./retrieval-evaluation) ve [RAG değerlendirmesi](./rag-evaluation) konularında.

## Tuzaklar ve güvenlik

::: warning İndeksleme ve sorgu için farklı çözümleyici
BM25 yalnızca aynı biçime inmiş terimleri eşleştirir. Parçalar Türkçe küçük harf kuralıyla, sorgu Python'un `lower()` metoduyla küçültülürse sorgudaki "İzin" sözcüğü, "i" harfi ile görünmez bir birleşen noktadan oluşan farklı bir diziye döner ve indeksteki "izin" ile eşleşmez. Aynı analiz fonksiyonunu hem veri alımında hem sorgu anında kullanın; çözümleyiciyi değiştirdiğinizde indeksi yeniden kurun ([Tam metin araması](../16-embeddings-and-vector-databases/full-text-search)).
:::

::: warning İki indeksin birbirinden kopması
RAG'de BM25 indeksi çoğu zaman vektör indeksinin yanında, ayrı bir sistemde durur. Bir belge silindiğinde ya da güncellendiğinde iki indeksin ikisi de güncellenmezse, silinmiş bir parça BM25 tarafından getirilmeye devam eder ve cevapta eski bilgi görünür. Belge güncelleme ve silme işlemlerini iki indekse birlikte uygulayın ([Belge güncelleme](./document-updates), [Belge silme](./document-deletion)).
:::

::: danger Birebir arama kişisel veriyi de birebir bulur
Seyrek getirmeyi güçlü yapan özellik, nadir bir dizgeyi tek parçada bulabilmesidir. Bilgi tabanına giren bir e-posta, bordro ya da destek kaydı TC kimlik numarası, telefon numarası ya da IBAN içeriyorsa, bu numarayı ya da kişinin adını yazan biri o parçayı tam isabetle getirir ve RAG asistanı içeriği özetleyip sunar. İki önlem birlikte gerekir. Veri alımında kişisel verileri tespit edip maskeleyin ya da bu tür belgeleri genel indekse hiç almayın; böylece aranacak dizge indekste bulunmaz. Yetki filtresini yalnızca vektör aramasına değil, BM25 aramasına da uygulayın; böylece dizge indekste kalsa bile yetkisi olmayan kullanıcının sorgusu o parçaya ulaşmaz ([RAG'de üst veri filtreleme](./metadata-filtering), [Kurumsal RAG](./enterprise-rag)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Seyrek getirme | sparse retrieval | Sorgu ile parçanın ortak terimleri üzerinden puanlayan getirme. |
| Ters indeks | inverted index | Her terim için o terimi içeren parçaların listesini tutan yapı. |
| Ters belge sıklığı | inverse document frequency (IDF) | Terimin kaç parçada geçtiğine göre nadirlik ağırlığı. |
| Sözcük uyuşmazlığı | vocabulary mismatch | Soru ile parçanın aynı şeyi farklı sözcüklerle anlatması. |
| Kapsama oranı | coverage ratio | Sorudaki önemli terimlerin IDF ağırlıklı olarak ne kadarının parçada bulunduğu. |
| Boş sözcük | stop word | Çok sık geçen, tek başına ayırt edici olmayan sözcük. |
| Kapanış | closure | Tanımlandığı yerdeki değişkenleri hatırlayan iç fonksiyon. |

## Özet

::: tip Özet
- Seyrek getirme RAG'de kodları, numaraları, özel adları, yeni terimleri ve birebir alıntıları kurtarır; Anthropic (2024) bunu "TS-999" hata kodu örneğiyle anlatır.
- Aynı sekiz soruda yoğun getirici 5, BM25 6 doğru cevaba yol açtı; ama farklı sorularda kazandılar. Karşılaştırmayı soru türüne göre yapın.
- Parça düzeyinde IDF parçalarla hesaplanır ve parça, belge başlığını bilmez. Başlığı parçaya eklemek, yalnızca başlıkta geçen sözcüklerle sorulan soruları kurtarır.
- Araçların BM25 varsayılanları farklıdır (Lucene ve Elasticsearch k1 = 1,2, b = 0,75; Pyserini k1 = 0,9, b = 0,4); kendi verinizde deneyin.
- Ham BM25 puanı "iyi sonuç yok" kararı için kötü bir eşiktir; boş sözcükleri dışlayan, IDF ağırlıklı bir kapsama oranı daha sağlamdır.
- Seyrek getirme eş anlamlılarda ve Türkçe eklerde tökezler; çözüm sorgu tarafında ya da çözümleyicidedir.
- Kişisel veriyi veri alımında maskeleyin ve yetki filtresini BM25 aramasına da uygulayın.
:::

## Kaynaklar

- [Anthropic (2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [Pyserini: LuceneSearcher kaynak kodu, `set_bm25` ve `set_rm3` (GitHub)](https://github.com/castorini/pyserini/blob/master/pyserini/search/lucene/_searcher.py)
