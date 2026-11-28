---
title: Anlamsal getirme (Semantic Retrieval)
description: Sözcük eşleşmesi yerine anlam benzerliğiyle parça getirmek; RAG'de neden varsayılan getirme biçimi olduğu, tek vektörün konuyu taşıyıp ayrıntıyı kaybetmesi, aynı sorularda anlamsal ve sözcük tabanlı getirmenin karşılaştırılması, kodlarda ve adlarda (Sciavolino ve arkadaşları 2021), olumsuzlukta (NevIR, EACL 2024) ve sayılarda (Wallace ve arkadaşları 2019) zorlanması, her ayrıntı için tamamlayıcı mekanizma, tuzaklar, yasak sözcük listelerinin işe yaramaması ve bilgi tabanı zehirleme.
---

# Anlamsal getirme (Semantic Retrieval)

Kullanıcılar sorularını belgelerdeki sözcüklerle sormaz. Çalışan "dizüstü bilgisayarım bozuldu" yazar, yönerge "arızalı laptop" der. Anlamsal getirme bu farkı kapatmak için vardır: soruyla aynı sözcükleri paylaşan parçaları değil, aynı şeyden söz eden parçaları getirir. Bu sayfada bu fikrin RAG'de neyi çözdüğüne, nerede yanıldığına ve yanıldığı yerde neyin devreye girmesi gerektiğine bakıyoruz.

::: info Bu konuda
- Anlamsal getirme neyi çözer?
- Tek vektör konuyu taşır, ayrıntıyı kaybeder
- Aynı sorularda anlam ve sözcük
- Kodlar, adlar, olumsuzluk ve sayılar
- Her ayrıntıya ayrı bir mekanizma
- Ne zaman tek başına yeter?
- Tuzaklar ve güvenlik
:::

## Anlamsal getirme neyi çözer?

Anlamsal getirme (**semantic retrieval**), sorgu ile parça arasındaki benzerliği ortak sözcüklerle değil, anlamla ölçen getirmedir. Sözcük eşleşmesi (**lexical matching**) yapan bir arama "dizüstü" sözcüğünü arar ve "laptop" geçen parçayı kaçırır. Anlamsal getirme ikisinin aynı şey olduğunu bilir, çünkü bu yakınlığı eğitim sırasında çok sayıda metinden öğrenmiş bir modeli kullanır.

RAG'de bu yetenek üç yerde işe yarar:

- **Başka sözcüklerle anlatım.** Kullanıcı soruyu kendi sözcükleriyle sorar; yönerge resmi bir dille yazılmıştır. "Kime haber vereyim?" ile "talep açın" aynı eylemi anlatır.
- **Konuşma dili.** Sohbet arayüzüne yazılan sorular uzun, dolaylı ve eksik olabilir. Anlamsal getirme, sorunun ana fikrine yakın parçayı yine bulur.
- **Diller arası getirme (cross-lingual retrieval).** Çok dilli bir gömme modeli, İngilizce bir soruyu Türkçe bir parçayla eşleştirebilir. Bunun için modelin gerçekten çok dilli olması gerekir; bu konu [Çok dilli modeller](../10-large-language-models/multilingual-models) ve [Gömme modelleri](../16-embeddings-and-vector-databases/embedding-models) sayfalarında.

Anlamsal getirmenin en yaygın uygulaması yoğun getirmedir: soru ve parçalar aynı modelle vektöre çevrilir, soruya en yakın vektörler döndürülür. RAG'i tanıtan makalede de (Lewis ve arkadaşları, NeurIPS 2020) getirici, DPR'nin çift kodlayıcısıydı (**bi-encoder**). Yöntemin kendisi Bölüm 16'da [Anlamsal arama](../16-embeddings-and-vector-databases/semantic-search) ve [Çift kodlayıcılar](../16-embeddings-and-vector-databases/bi-encoders) konularında anlatıldı. Kaç parça getirileceği, benzerlik eşiği ve parça düzeyinde getirme gibi uygulama kararları [RAG'de yoğun getirme](./dense-retrieval) sayfasında. Bu sayfa fikrin kendisine ve sınırlarına odaklanıyor.

## Tek vektör konuyu taşır, ayrıntıyı kaybeder

Bir parçayı tek bir vektöre çevirmek, o parçayı bir özetle temsil etmektir. Bu özet "bu parça neyle ilgili?" sorusunu iyi cevaplar. "Bu parça tam olarak ne söylüyor?" sorusunu ise her zaman cevaplayamaz.

<RagSemanticRetrievalSpaceDiagram />

Resimdeki dört kümeye bakın. BT ile ilgili soru BT kümesine, VPN ile ilgili soru VPN kümesine düşer; konuları ayırmak anlamsal getirmenin güçlü yanıdır. Ama aynı kümenin içindeki parçaları birbirinden ayıran şey çoğu zaman küçük bir ayrıntıdır:

- iki hata kodu arasındaki iki rakam,
- "çalışabilir" ile "çalışamaz" arasındaki bir ek,
- "14 gün" ile "26 gün" arasındaki sayı ve hangi kıdem aralığına ait olduğu.

Bu ayrıntılar parçanın konusunu değiştirmez, ama sorunun cevabını değiştirir. Vektör konuyu taşıdığı için bu parçalar uzayda birbirine çok yakın düşer. Soru da ikisine neredeyse aynı uzaklıkta kalır.

Aynı nedenle anlamsal getirme her soruya bir şey döndürür. Bilgi tabanında cevabı olmayan bir soru bile en yakın konudaki parçaları getirir. Bu durumu yakalamak için benzerlik eşiği ve "iyi sonuç yok" kararı [RAG'de yoğun getirme](./dense-retrieval) sayfasında anlatılıyor.

::: tip Akılda tutun
Anlamsal benzerlik "konu yakın" der, "bu parça soruyu cevaplar" demez. Bu ayrım, bu sayfadaki bütün hataların ortak nedenidir.
:::

## Aynı sorularda anlam ve sözcük

Aşağıdaki örnek, aynı dokuz parça üzerinde iki getiriciyi karşılaştırıyor. Biri anlamla, diğeri sözcükle eşleştiriyor. Gerçek bir gömme modeli kullanmıyoruz: `anlam_vektoru` **sahte** bir gömmedir. Sözcüğün başını elle yazılmış bir kavram listesine bağlar; "dizüstü", "bilgisayar" ve "laptop" aynı `cihaz` kavramına gider. Gerçek bir model bu yakınlıkları metinlerden öğrenir ve sonuçları bu kadar keskin olmaz. Ama örnek, hataların nereden geldiğini açıkça gösterir.

```python
import math
import re
from collections import Counter

PARCALAR = {
    "bt#1": "Arızalı laptop için BT destek ekibine talep açın.",
    "bt#2": "Yeni cihaz isteği için yöneticinizin onayı gerekir.",
    "vpn#1": "VPN-4021 hatası: sertifikanızın süresi dolmuştur.",
    "vpn#2": "VPN-4012 hatası: parolanız yanlış girilmiştir.",
    "uzak#1": "Deneme süresindeki çalışanlar uzaktan çalışamaz.",
    "uzak#2": "Kıdemi bir yılı geçen çalışanlar uzaktan çalışabilir.",
    "izin#1": "Kıdemi 5 yıl ve altı olanlar yılda 14 gün izin alır.",
    "izin#2": "Kıdemi 5 yıldan fazla, 15 yıldan az olanlar yılda 20 gün izin alır.",
    "izin#3": "Kıdemi 15 yıl ve üstü olanlar yılda 26 gün izin alır.",
}

# SAHTE "anlam" gömmesi: sözcüğün başını elle yazılmış bir kavrama bağlar.
# Gerçek bir gömme modeli bu yakınlıkları metinlerden öğrenir.
KAVRAMLAR = [
    ("dizüstü", "cihaz"), ("bilgisayar", "cihaz"), ("laptop", "cihaz"),
    ("cihaz", "cihaz"), ("bozul", "arıza"), ("arıza", "arıza"),
    ("haber", "bildir"), ("talep", "bildir"),
    ("istek", "bildir"), ("destek", "destek"), ("onay", "onay"),
    ("vpn", "vpn"), ("hata", "hata"), ("sertifika", "sertifika"),
    ("parola", "parola"), ("çalışan", "çalışan"), ("çalış", "çalışma"),
    ("uzaktan", "uzaktan"), ("deneme", "deneme"), ("kıdem", "kıdem"),
    ("yıl", "yıl"), ("izin", "izin"), ("gün", "gün"),
]


def kucult(metin):
    return metin.replace("I", "ı").replace("İ", "i").lower()


def anlam_vektoru(metin):
    vektor = Counter()
    for sozcuk in re.findall(r"\w+", kucult(metin)):
        for bas, kavram in KAVRAMLAR:
            if sozcuk.startswith(bas):
                vektor[kavram] += 1
                break
    return vektor


def sozcuk_vektoru(metin):
    sozcukler = re.findall(r"\w+", kucult(metin))
    return Counter(s[:5] for s in sozcukler if len(s) > 2 or s.isdigit())


def kosinus(a, b):
    nokta = sum(a[s] * b[s] for s in a)
    uzunluk = math.sqrt(sum(x * x for x in a.values())) * math.sqrt(
        sum(x * x for x in b.values()))
    return nokta / uzunluk if uzunluk else 0.0


def getir(soru, vektorle, k=2):
    sv = vektorle(soru)
    puanlar = [(round(kosinus(sv, vektorle(m)), 2), pid) for pid, m in PARCALAR.items()]
    puanlar = [p for p in puanlar if p[0] > 0]
    puanlar.sort(key=lambda p: -p[0])
    return puanlar[:k]


SORULAR = [
    "Dizüstü bilgisayarım bozuldu, kime haber vereyim?",
    "VPN-4021 hatası ne demek?",
    "Hangi çalışanlar uzaktan çalışamaz?",
    "Hangi çalışanlar uzaktan çalışabilir?",
    "Kıdemim 3 yıl, kaç gün izin alırım?",
]

for soru in SORULAR:
    print(soru)
    print("  anlam :", getir(soru, anlam_vektoru))
    print("  sözcük:", getir(soru, sozcuk_vektoru))

# Sayı koşulu üst veriye yazılırsa karşılaştırmayı kod yapar.
KIDEM_KOSULU = {
    "izin#1": lambda yil: yil <= 5,
    "izin#2": lambda yil: 5 < yil < 15,
    "izin#3": lambda yil: yil >= 15,
}
yil = int(re.search(r"(\d+) yıl", SORULAR[-1]).group(1))
print()
print("kıdem", yil, "->", [pid for pid, kosul in KIDEM_KOSULU.items() if kosul(yil)])
```

```text
Dizüstü bilgisayarım bozuldu, kime haber vereyim?
  anlam : [(0.82, 'bt#1'), (0.58, 'bt#2')]
  sözcük: []
VPN-4021 hatası ne demek?
  anlam : [(0.82, 'vpn#1'), (0.82, 'vpn#2')]
  sözcük: [(0.61, 'vpn#1'), (0.41, 'vpn#2')]
Hangi çalışanlar uzaktan çalışamaz?
  anlam : [(0.87, 'uzak#1'), (0.77, 'uzak#2')]
  sözcük: [(0.77, 'uzak#1'), (0.68, 'uzak#2')]
Hangi çalışanlar uzaktan çalışabilir?
  anlam : [(0.87, 'uzak#1'), (0.77, 'uzak#2')]
  sözcük: [(0.77, 'uzak#1'), (0.68, 'uzak#2')]
Kıdemim 3 yıl, kaç gün izin alırım?
  anlam : [(0.94, 'izin#1'), (0.94, 'izin#3')]
  sözcük: [(0.48, 'izin#1'), (0.48, 'izin#3')]

kıdem 3 -> ['izin#1']
```

Kodun parçaları:

- **`anlam_vektoru`** her sözcüğü listedeki ilk uyan kavrama bağlıyor ve kavramları sayıyor. Listede olmayan sözcükler (kodlar, sayılar, "kime" gibi sözcükler) vektöre hiç girmiyor. Gerçek modeller bunları tamamen atmaz, ama nadir kodları ve sayıları zayıf temsil eder; aşağıda kanıtıyla anlatılıyor.
- **`sozcuk_vektoru`** her sözcüğün ilk beş harfini sayıyor. Beş harf, Türkçe eklerini kabaca kesmenin basit bir yolu. Sayılar kısa olsa da (`isdigit`) korunuyor.
- **`getir`** iki vektör arasındaki kosinüs benzerliğine göre ilk iki parçayı döndürüyor; puanı sıfır olanları atıyor.
- **`KIDEM_KOSULU`** her izin parçasının hangi kıdeme uyduğunu, metinden ayrı, üst veri olarak saklıyor.

Sonuçları tek tek okuyalım:

1. **Başka sözcüklerle anlatım.** Soruyla `bt#1` arasında tek bir ortak sözcük yok. Sözcük getirici hiçbir şey bulamadı. Anlamsal getirici "dizüstü bilgisayar" ile "laptop"un, "bozuldu" ile "arızalı"nın aynı kavram olduğunu bildiği için doğru parçayı 0,82 puanla buldu.
2. **Kod.** Anlamsal getiricide `vpn#1` ile `vpn#2` aynı puanı (0,82) aldı. `vpn#1`'in önde görünmesi yalnızca sözlükte önce gelmesinden; kod vektörde yok. Sözcük getirici `4021` sözcüğünü bire bir eşleştirdi ve doğru parçayı öne koydu.
3. **Olumsuzluk.** Birbirinin tersi iki soru, her iki getiricide de bire bir aynı puanları aldı. İkinci sorunun doğru cevabı `uzak#2`, ama ikinci sırada kaldı. Sahte gömmede "çalışamaz" ile "çalışabilir" aynı kavrama gidiyor; beş harfe kesen sözcük getiricide de ikisi `çalış` oluyor.
4. **Sayı.** "3 yıl" kıdemin cevabı `izin#1`. İki getirici de `izin#1` ile `izin#3`'ü eşit puanladı: biri 14 gün, diğeri 26 gün diyor. Hiçbiri 3'ün 5'ten küçük olduğunu bilmiyor. Son satırda koşul üst veriye yazılmış ve sorudaki sayı bir düzenli ifadeyle çıkarılmış; karşılaştırmayı Python yaptı ve tek doğru parçayı buldu.

İlk iki satır birbirinin aynası: anlamın güçlü olduğu yerde sözcük zayıf, sözcüğün güçlü olduğu yerde anlam zayıf. Son iki satırda ise ikisi de başarısız. Olumsuzluk ve sayı karşılaştırması ne ortak sözcük saymakla ne de konu yakınlığıyla çözülür.

::: tip Akılda tutun
Anlamsal getirme, sözcük getiricinin kaçırdığı başka sözcüklerle anlatımı yakalar. Karşılığında soruyu cevaplayan kesin ayrıntıyı (kod, olumsuzluk, sayı) kaybedebilir. Bu ayrıntıların bir kısmını sözcük getirici yakalar, bir kısmını hiçbir benzerlik ölçüsü yakalamaz.
:::

## Kodlar, adlar, olumsuzluk ve sayılar

Sahte örnekteki hatalar abartılı, ama yönleri gerçek modellerde de ölçüldü.

### Kodlar, adlar ve nadir terimler

Sciavolino ve arkadaşları (EMNLP 2021), "X nerede doğdu?" gibi basit, bir varlık (**entity**) adı etrafında kurulmuş sorulardan oluşan EntityQuestions veri kümesini hazırladı. Yoğun getiriciler bu sorularda seyrek yöntemlerin çok gerisinde kaldı. Yazarlara göre yoğun getiriciler yalnızca sık geçen varlıklarda iyiydi; nadir varlıklarda, soru kalıbı eğitimde görülmediyse genelleyemiyordu.

Kurum içi bir RAG sisteminde nadir varlık çoktur: hata kodları, ürün numaraları, proje adları, kişi adları, madde numaraları. Bunlar gömme modelinin eğitim verisinde ya hiç yoktur ya da çok seyrektir. Üstelik çoğu model metni alt sözcüklere böler ([Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline)); "VPN-4021" gibi bir kod modele birkaç anlamsız parça olarak gelebilir. Aynı konudaki iki kodun vektörleri bu yüzden birbirine çok yakın düşebilir.

RAG'deki sonucu: model yanlış hata kodunun açıklamasını okur ve onu güvenle anlatır. Cevap kaynak gösterdiği için de inandırıcı görünür.

### Olumsuzluk

NevIR (Weller, Lawrie ve Van Durme, EACL 2024), yalnızca bir olumsuzlukla birbirinden ayrılan belge çiftleri üzerinde getirme modellerini sınadı. Çoğu model rastgele seçim düzeyinde ya da onun altında kaldı. En iyi sonucu soruyu ve belgeyi birlikte okuyan çapraz kodlayıcılar (**cross-encoder**) verdi; çift kodlayıcılar geride kaldı. Olumsuzluk içeren örneklerle ince ayar ve daha büyük modeller farkı azalttı, ama insan başarısıyla arada belirgin bir fark kaldı. Olumsuzluk ve zıt anlam tuzakları [Anlamsal benzerlik](../16-embeddings-and-vector-databases/semantic-similarity) sayfasında da anlatılıyor.

RAG'de bu sorunun önemli bir hafifletici yanı var: cevabı LLM yazar ve LLM "değil" ekini okur. İki parça da bağlama girerse model hangisinin soruya uyduğunu çoğu zaman ayırt edebilir. Asıl tehlike, doğru parçanın ilk k'nın dışında kalması ve bağlamda yalnızca tersini söyleyen parçanın bulunmasıdır. Bu yüzden olumsuzluk riski olan alanlarda ilk k'yı çok dar tutmayın ve adayları bir yeniden sıralayıcıdan geçirin ([Çapraz kodlayıcıyla yeniden sıralama](./cross-encoder-reranking)).

### Sayılar ve aralıklar

Wallace ve arkadaşları (EMNLP 2019), gömmelerin sayıları ne kadar temsil ettiğini sınadı. GloVe ve word2vec gibi sözcük gömmeleri, 1.000'e kadar sayıların büyüklüğünü iyi taşıyordu; karakter düzeyindeki gömmeler daha da kesindi. Alt sözcük birimleriyle çalışan BERT ise daha az kesindi. Bu çalışma tek tek sayıların gömmelerini sınıyor, cümle gömmelerini değil. Ama RAG için çıkan ders aynı: bir vektör sayının büyüklüğünü kabaca taşıyabilir, "3 yıl, '5 yıl ve altı' koşulunu sağlar" gibi bir karşılaştırma yapamaz.

Tarihler de aynı gruba girer. "Geçen ay onaylanan talepler" sorusundaki "geçen ay", bir benzerlik ölçüsünün değil, bir tarih aralığının işidir.

### Sürümler

Aynı yönergenin 2025 ve 2026 sürümleri neredeyse aynı metindir; değişen bir iki cümledir. Anlamsal getirme ikisini de aynı soruya aynı yakınlıkta bulur ve hangisinin yürürlükte olduğunu bilemez. Bu bilgi metnin anlamında değil, belgenin üst verisindedir ([Belge sürümleme](./document-versioning), [Zamana duyarlı RAG](./temporal-rag)).

## Her ayrıntıya ayrı bir mekanizma

Bu hataların çözümü anlamsal getirmeyi bırakmak değil, onu tamamlamaktır. Anlamsal getirme konuyu bulur; soruda cevabı değiştiren kesin bir ayrıntı varsa, o ayrıntıya başka bir mekanizma bakar.

<RagSemanticRetrievalDetailsDiagram />

- **Kod ve adlar.** Sözcük eşleşmesi kodları bire bir yakalar ([Anahtar sözcükle getirme](./keyword-retrieval)). İki getiriciyi birlikte çalıştırıp sonuçlarını birleştirmek [Hibrit getirme](./hybrid-retrieval) konusudur. Sorudaki kod, [Sorguyu anlama](./query-understanding) adımında çıkarılıp tam eşleşme filtresi olarak da kullanılabilir.
- **Sayı ve tarihler.** Ayrıntı sorudan çıkarılır ve parçaların üst verisiyle karşılaştırılır; örnekteki `KIDEM_KOSULU` bunun en küçük hali. Bu, [RAG'de üst veri filtreleme](./metadata-filtering) ve LLM'in filtreyi kendisinin kurduğu [Kendi sorgusunu kuran getirme](./self-query-retrieval) konularıdır. Bunun için sayının indeksleme sırasında üst veriye yazılmış olması gerekir ([Belge üst verisi](./document-metadata)).
- **Olumsuzluk.** Aday kümesi geniş tutulur ve soruyla parçayı birlikte okuyan bir modelle yeniden sıralanır ([RAG'de yeniden sıralama](./reranking)).
- **Ayrıntı yoksa** ("Uzaktan çalışma politikası neyi kapsar?" gibi bir konu sorusu), anlamsal getirme tek başına yeterlidir.

Burada bir ayrıntı önemli: bu mekanizmalar anlamsal getirmeyi değiştirmez, ona eklenir. Kod filtresi yalnızca soruda gerçekten kod varsa devreye girer. Böylece kodsuz sorularda anlamsal getirmenin başka sözcüklerle anlatımı yakalama gücü korunur.

## Ne zaman tek başına yeter?

Bilgi tabanınız düz yazı yönergelerden, nasıl yapılır belgelerinden ve sık sorulan sorulardan oluşuyorsa, sorular da çoğunlukla konu soruysa, anlamsal getirme iyi bir başlangıçtır. Bilgi tabanınızda hata kodları, ürün numaraları, mevzuat maddeleri ve tablolar çoksa, sözcük eşleşmesini ilk günden hatta koyun.

Hangisinde olduğunuzu tahminle değil, ölçerek bulun. Kendi kullanıcılarınızın sorularından küçük bir test kümesi kurun ve soruları bu sayfadaki türlere ayırın: başka sözcüklerle anlatım, kod ya da ad, olumsuzluk, sayı ya da tarih, kapsam dışı. Her tür için doğru parçanın ilk k'da olup olmadığını ayrı ayrı sayın. Toplam başarı oranı iyi görünse bile tek bir türde sistemli bir çöküş olabilir. Ölçümün kendisi [Getirme değerlendirmesi](./retrieval-evaluation) konusunda.

## Tuzaklar ve güvenlik

::: warning Örnek sorularla yanılmak
Anlamsal getirmeyi denerken akla gelen ilk sorular genellikle konu sorularıdır ("İzin politikası ne diyor?") ve bunlarda iyi çalışır. Gerçek kullanıcılar ise kod yapıştırır, "değil" der ve sayı verir. Test kümenize bu türleri bilerek ekleyin; yoksa sistemin zayıf yanını canlıya çıktıktan sonra kullanıcı şikayetlerinden öğrenirsiniz.
:::

::: warning Tek dilli modelle diller arası getirme beklemek
Diller arası getirme, modelin eğitiminde birden çok dil gördüğü durumda çalışır. Model kartında yalnızca İngilizce için eğitildiği yazan bir modelle Türkçe belgeleri İngilizce sorularla (ya da tersi) aramak hata vermez; yalnızca kötü sonuç verir. Model kartında desteklenen dilleri okuyun ve diller arası soruları test kümenize ekleyin.
:::

::: warning Eski sürümün yeni sürümle yarışması
Aynı belgenin eski ve yeni sürümü indeksteyse, anlamsal getirme ikisini de bulur ve model eski kuralı anlatabilir. Benzerlik bunu çözmez. Eski sürümü indeksten çıkarın ya da yürürlük tarihini üst veri olarak saklayıp filtreleyin ([Belge sürümleme](./document-versioning)).
:::

::: danger Yasak sözcük listesi anlamsal getirmeyi durdurmaz
Hassas belgeleri korumak için soruda "maaş" geçtiğinde getirmeyi engelleyen bir liste yazdığınızı düşünün. Anlamsal getirme "ücretim ne kadar?", "bordrom" ya da "what is my salary" sorularını da aynı parçalara götürür; listeye her eş anlamlıyı yazmak mümkün değildir. Erişim denetimi sorunun sözcüklerine değil, kullanıcının kimliğine dayanmalıdır. Her parçaya hangi rol ya da grubun görebileceğini üst veri olarak yazın ve kimlikten türetilen filtreyi aramanın içine koyun. Böylece soru nasıl sorulursa sorulsun yetkisiz parça hiçbir zaman aday olmaz ([RAG'de üst veri filtreleme](./metadata-filtering), [Çok kiracılı RAG](./multi-tenant-rag)).
:::

::: danger Anlamca yakın metin yazmak kolaydır: bilgi tabanı zehirleme
Anlamsal getirme, bir saldırganın hedef soruyu bilmesi ve ona anlamca yakın bir metin yazması durumunda o metni getirir; tam sözcükleri tahmin etmesi gerekmez. PoisonedRAG çalışması (Zou ve arkadaşları, USENIX Security 2025), milyonlarca metinden oluşan bir bilgi tabanına hedef soru başına beş kötü niyetli metin ekleyerek yaklaşık %90 saldırı başarısı bildirdi. Savunmanın ağırlığı veri alımındadır: indekse yalnızca güvenilir kaynaklardan belge alın, herkesin yazabildiği kaynakları (wiki, destek talebi, e-posta) ayrı işaretleyin ve her parçanın kaynağını ve yazarını üst veri olarak saklayın. Böylece şüpheli bir kaynağı tek seferde indeksten çıkarabilirsiniz. Ek bir işaret olarak, yeni eklenmiş bir parçanın çok sayıda farklı soruda birden ilk sıraya çıkmasını izleyin. Getirilen metnin içine yazılmış talimatlar ayrıca dolaylı istem enjeksiyonu riskidir ([İstem enjeksiyonu](../15-prompt-engineering/prompt-injection)).
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Anlamsal getirme | semantic retrieval | Ortak sözcüklerle değil, anlam benzerliğiyle parça getirmek. |
| Sözcük eşleşmesi | lexical matching | Sorgu ile metin arasındaki ortak sözcüklere dayanan eşleştirme. |
| Diller arası getirme | cross-lingual retrieval | Bir dildeki soruyla başka bir dildeki belgeyi bulmak. |
| Çift kodlayıcı | bi-encoder | Soruyu ve belgeyi ayrı ayrı vektöre çeviren model. |
| Çapraz kodlayıcı | cross-encoder | Soruyu ve belgeyi birlikte okuyup tek bir puan veren model. |
| Varlık | entity | Kişi, yer, ürün ya da kod gibi adı olan şey. |
| Olumsuzluk | negation | Bir ifadenin anlamını tersine çeviren ek ya da sözcük. |
| Bilgi tabanı zehirleme | knowledge base poisoning | Getirilecek kötü niyetli metinleri bilgi tabanına eklemek. |

## Özet

::: tip Özet
- Anlamsal getirme, ortak sözcüklere değil anlama bakar; başka sözcüklerle anlatımı, konuşma dilini ve çok dilli modelle diller arası soruları yakalar. RAG'i tanıtan makale de anlamsal (yoğun) bir getirici kullandı.
- Tek vektör parçanın konusunu taşır, cevabı değiştiren ayrıntıyı kaybedebilir. Benzerlik "konu yakın" der, "cevap bu" demez.
- Zayıf noktaları ölçüldü: nadir varlıklar ve kodlar (Sciavolino ve arkadaşları 2021), olumsuzluk (NevIR, EACL 2024), sayılar (Wallace ve arkadaşları 2019). Aynı yönergenin sürümleri de birbirinden ayrılmaz.
- Çözüm anlamsal getirmeyi tamamlamaktır: kodlar için sözcük eşleşmesi ya da hibrit getirme, sayı ve tarihler için sorudan çıkarılan değerle üst veri filtresi, olumsuzluk için geniş aday kümesi ve yeniden sıralama.
- Hangi tamamlayıcıya ihtiyaç olduğunu soru türlerine ayrılmış bir test kümesiyle ölçün.
- Erişim denetimini sorunun sözcüklerine değil kimliğe bağlayın ve veri alımında kaynakların güvenilirliğini işaretleyin.
:::

## Kaynaklar

- [Lewis ve arkadaşları (2020): Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (arXiv)](https://arxiv.org/abs/2005.11401)
- [Sciavolino ve arkadaşları (2021): Simple Entity-Centric Questions Challenge Dense Retrievers (arXiv)](https://arxiv.org/abs/2109.08535)
- [Weller, Lawrie ve Van Durme (2023): NevIR: Negation in Neural Information Retrieval (arXiv)](https://arxiv.org/abs/2305.07614)
- [Wallace ve arkadaşları (2019): Do NLP Models Know Numbers? Probing Numeracy in Embeddings (arXiv)](https://arxiv.org/abs/1909.07940)
- [Zou ve arkadaşları (2024): PoisonedRAG: Knowledge Corruption Attacks to Retrieval-Augmented Generation of Large Language Models (arXiv)](https://arxiv.org/abs/2402.07867)
