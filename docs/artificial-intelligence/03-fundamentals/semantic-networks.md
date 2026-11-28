---
title: Anlamsal ağlar (Semantic Networks)
description: Anlamsal ağın tanımı, düğüm ve etiketli bağlantılar, "bir türüdür", "bir örneğidir" ve "parçasıdır" gibi ilişki türleri, Porphyrios'tan Richens'e, Quillian'a ve WordNet'e uzanan tarihçe, Collins ve Quillian'ın 1969 deneyi, Python ile kalıtım araması, istisnalar ve varsayılan değerler, çoklu kalıtım ve Nixon elması, Woods'un "bağlantının içinde ne var?" eleştirisi, yayılan etkinleşme, anlamsal ağ, ontoloji ve bilgi grafının farkları ve örtüşmeleri.
---

# Anlamsal ağlar (Semantic Networks)

"Kanarya bir kuştur, kuşlar uçar, öyleyse kanarya uçar." Bu düşünceyi kağıda dökmek isterseniz büyük olasılıkla kutular çizip onları oklarla bağlarsınız. **Anlamsal ağ** (**semantic network**), tam olarak budur: kavramları düğümler, aralarındaki anlam ilişkilerini etiketli bağlantılar olarak gösteren bir bilgi temsili. Bu sayfada anlamsal ağların nasıl kurulduğunu, bir özelliğin ağ boyunca nasıl miras alındığını, bu basit fikrin hangi sorunlara takıldığını ve bugünkü ontolojilerle bilgi graflarına nasıl evrildiğini göreceksiniz.

::: info Bu konuda
- Anlamsal ağın tanımı ve başlıca bağlantı türleri
- Tarihçe: Porphyrios ağacından WordNet'e
- Collins ve Quillian'ın 1969 deneyi ve bilişsel ekonomi fikri
- Kalıtım: bir özelliğin ağ boyunca aranması (Python)
- İstisnalar, varsayılan değerler ve çoklu kalıtım sorunu
- "Bağlantının içinde ne var?": bağlantıların belirsiz anlamı
- Yayılan etkinleşme ve iki kavram arasındaki bağın bulunması
- Anlamsal ağ, ontoloji ve bilgi grafı: farklar ve örtüşmeler
:::

## Anlamsal ağ nedir?

Bir anlamsal ağın iki yapı taşı vardır:

- **Düğüm** (**node**): Bir kavramı ya da tek bir nesneyi gösterir: "kuş", "kanarya", "Maviş".
- **Bağlantı** (**link**, **arc**): İki düğüm arasındaki bir anlam ilişkisini gösterir ve bir etiket taşır: "bir türüdür", "sahiptir", "parçasıdır".

Matematik diliyle bir anlamsal ağ, düğümleri ve **etiketli, yönlü kenarları** olan bir **graftır** (**graph**). Aynı yapı [Bilgi grafları](./knowledge-graphs) konusunda da karşınıza çıkar. Anlamsal ağı ayıran şey kullanım amacıdır: anlamsal ağ, büyük miktarda olgu saklamaktan çok **kavramlar arasındaki anlam ilişkilerini** göstermek ve onlar üzerinde akıl yürütmek için tasarlanmıştır.

### Başlıca bağlantı türleri

| Bağlantı | İngilizcesi | Örnek | Anlamı |
| --- | --- | --- | --- |
| bir türüdür | is-a, subclass-of | kanarya → kuş | Her kanarya bir kuştur; iki **sınıf** arasında. |
| bir örneğidir | instance-of | Maviş → kanarya | Maviş, kanarya sınıfının tek bir üyesidir. |
| parçasıdır | part-of | kanat → kuş | Kanat, kuşun bir parçasıdır. |
| sahiptir | has, has-property | kuş → tüy | Kuşların tüyü vardır. |
| yapabilir | can | kuş → uçmak | Kuşlar uçabilir. |
| bulunur | located-in | penguen → Antarktika | Penguenler Antarktika'da yaşar. |

Bu tablodaki ilk iki bağlantı, ağın omurgasını oluşturur. "Bir türüdür" bağlantıları kavramları genelden özele bir **hiyerarşi** (**hierarchy**) halinde dizer. Bu hiyerarşiye **taksonomi** (**taxonomy**) de denir: biyolojideki "canlılar → hayvanlar → kuşlar → kanaryalar" sınıflaması gibi.

::: tip Akılda tutun
Anlamsal ağ, kavramları kutu, ilişkileri etiketli ok olarak çizer. Etiketsiz bir ok bilgi taşımaz; okun ne anlama geldiği her zaman yazılmalıdır.
:::

## Kısa tarihçe

Kavramları ağaç ve ağ biçiminde çizmek, bilgisayarlardan çok daha eski bir fikirdir.

| Dönem | Kim | Ne yaptı? |
| --- | --- | --- |
| MS 3. yüzyıl | Porphyrios | Aristoteles'in kategorileri üzerine yazdığı yorumda kavramları genelden özele dallanan bir yapıyla anlattı. Bu yapı sonradan "Porphyrios ağacı" (**Porphyrian tree**) adıyla çizildi. |
| 19. yüzyılın sonu | Charles Sanders Peirce | Mantıksal ifadeleri çizimlerle gösteren **varoluş grafları** (**existential graphs**) yöntemini geliştirdi. |
| 1956 | Richard H. Richens (Cambridge Language Research Unit) | Bilgisayarla çeviri için, diller arası ortak bir anlam temsili olarak ilk bilgisayar anlamsal ağını tasarladı. |
| 1960'lar | M. Ross Quillian | İnsan belleğinin kavramları bir ağ olarak sakladığı fikrini bilgisayarda modelledi; 1969'da "The Teachable Language Comprehender" makalesini yayımladı. |
| 1969 | Allan Collins ve Ross Quillian | "Retrieval time from semantic memory" deneyiyle ağ modelini insanlar üzerinde sınadılar. |
| 1975 | William A. Woods | "What's in a Link" makalesinde ağlardaki bağlantıların anlamının belirsiz olduğunu gösterdi. |
| 1983 | Ronald J. Brachman | "What IS-A Is and Isn't" makalesinde "bir türüdür" bağlantısının ne kadar çok farklı anlamda kullanıldığını inceledi. |
| 1985 | George A. Miller (Princeton) | İngilizce sözcükleri anlam ilişkileriyle bağlayan **WordNet** projesini başlattı. |

Woods ve Brachman'ın eleştirileri, ağlara kesin bir anlam kazandırma çabalarını başlattı. Brachman'ın geliştirdiği KL-ONE gibi sistemler, bugün **betimleme mantığı** (**description logic**) denen mantık ailesine yol açtı. Betimleme mantığı da web ontoloji dili OWL'un temelidir. Yani bugünkü [ontolojiler](./ontologies), anlamsal ağların "biçimselleşmiş" torunlarıdır.

## Collins ve Quillian deneyi

Ross Quillian'ın asıl ilgisi, insanların kavramları bellekte nasıl sakladığıydı. Quillian ile psikolog Allan Collins, 1969'da yayımladıkları çalışmada şu soruyu sordular: Eğer bellek bir anlamsal ağsa, ağda daha uzakta duran bir bilgiyi hatırlamak daha uzun sürmez mi?

Modelleri aşağıdaki gibi bir hiyerarşiydi:

<AiSemNetHierarchyDiagram />

Bu modelin temel fikri **bilişsel ekonomidir** (**cognitive economy**): bir özellik yalnızca bir kez, en genel geçerli olduğu düzeyde saklanır. "Derisi var" bilgisi kanarya, devekuşu, köpekbalığı ve somon için ayrı ayrı yazılmaz; yalnızca "hayvan" düğümünde durur. Alt düğümler bu bilgiyi hiyerarşi boyunca yukarı çıkarak bulur. Böylece bellekte yer kazanılır.

Collins ve Quillian deneklere "Kanarya şarkı söyler", "Kanarya uçar", "Kanaryanın derisi vardır" gibi cümleler gösterip doğru ya da yanlış olduklarını olabildiğince hızlı söylemelerini istediler. Sonuç modelin beklediği gibiydi: Yanıt süresi, gereken bilginin hiyerarşide ne kadar yukarıda durduğuyla birlikte uzuyordu.

| Cümle | Bilginin bulunduğu düğüm | Çıkılan düzey | Beklenen yanıt süresi |
| --- | --- | --- | --- |
| Kanarya şarkı söyler. | kanarya | 0 | En kısa |
| Kanarya uçar. | kuş | 1 | Daha uzun |
| Kanaryanın derisi vardır. | hayvan | 2 | En uzun |

Sonraki yıllarda yapılan deneyler modelin her şeyi açıklamadığını gösterdi. Örneğin insanlar "Kanarya bir kuştur" cümlesini, hiyerarşide aynı uzaklıkta olmasına rağmen "Penguen bir kuştur" cümlesinden daha hızlı doğruluyordu. Tipik örnekler daha hızlı hatırlanıyordu. Yine de bu deney, bir bilgisayar modelinin insan zihni hakkında sınanabilir bir tahmin yapabileceğini gösteren erken ve etkili bir örnek oldu.

::: tip Akılda tutun
Bilişsel ekonomi: Bir özelliği en genel geçerli olduğu yere bir kez yazın, alt kavramlar onu kalıtımla alsın. Bunun bedeli, özelliği bulmak için hiyerarşide yukarı çıkmaktır.
:::

## Kalıtım: bir özelliği ağda aramak

Anlamsal ağdaki en önemli çıkarım **kalıtımdır** (**inheritance**): Bir kavram, üst kavramlarının özelliklerini miras alır. "Kanarya uçar mı?" sorusunun yanıtı kanarya düğümünde yoksa, "bir türüdür" bağlantısını izleyerek kuş düğümüne bakılır.

Aşağıdaki program, yukarıdaki şekildeki ağın bir bölümünü iki sözlükle kuruyor. `bir_turudur` sözlüğü her kavramın üst kavramını, `ozellikler` sözlüğü ise her düğümde doğrudan yazılı özellikleri tutuyor:

```python
bir_turudur = {
    "kuş": "hayvan",
    "balık": "hayvan",
    "kanarya": "kuş",
    "devekuşu": "kuş",
    "köpekbalığı": "balık",
}

ozellikler = {
    "hayvan": {"derisi var": True, "nefes alır": True},
    "kuş": {"kanatları var": True, "uçar": True},
    "balık": {"yüzgeçleri var": True, "yüzer": True},
    "kanarya": {"şarkı söyler": True, "rengi": "sarı"},
    "devekuşu": {"uçar": False, "boyu uzun": True},   # istisna: uçmaz
    "köpekbalığı": {"ısırır": True},
}

def ozellik_bul(kavram, ozellik):
    adim = 0
    while kavram is not None:
        if ozellik in ozellikler.get(kavram, {}):
            # Değeri, bulunduğu düğümü ve kaç düzey çıkıldığını döndür
            return ozellikler[kavram][ozellik], kavram, adim
        kavram = bir_turudur.get(kavram)   # bir üst kavrama çık; yoksa None
        adim += 1
    return None, None, adim

print(ozellik_bul("kanarya", "şarkı söyler"))  # → (True, 'kanarya', 0)
print(ozellik_bul("kanarya", "uçar"))          # → (True, 'kuş', 1)
print(ozellik_bul("kanarya", "derisi var"))    # → (True, 'hayvan', 2)
print(ozellik_bul("devekuşu", "uçar"))         # → (False, 'devekuşu', 0)
print(ozellik_bul("köpekbalığı", "uçar"))      # → (None, None, 3)
```

`ozellik_bul` fonksiyonu sorulan kavramdan başlar ve her turda iki şey yapar: Özellik bu düğümde yazılıysa hemen döndürür. Yazılı değilse `bir_turudur` sözlüğünden üst kavramı alır ve bir düzey yukarı çıkar. `ozellikler.get(kavram, {})` ifadesi, sözlükte o kavram yoksa boş bir sözlük verir; böylece program hata vermeden devam eder.

Beş çağrının sonuçları şöyle okunur:

1. **Şarkı söyler:** Kanaryanın kendi düğümünde bulundu, hiç çıkılmadı.
2. **Uçar:** Kanaryada yoktu, bir düzey çıkılıp kuşta bulundu. Collins ve Quillian deneyindeki ikinci satırın aynısıdır.
3. **Derisi var:** İki düzey çıkılıp hayvanda bulundu.
4. **Devekuşu uçar mı?** Yanıt `False` oldu. Devekuşu düğümünde "uçar: False" yazılı olduğu için arama orada bitti; kuştaki "uçar: True" değerine hiç bakılmadı.
5. **Köpekbalığı uçar mı?** Köpekbalığı, balık ve hayvan düğümlerinin hiçbirinde "uçar" yoktu. Üç adım sonra zincirin sonuna gelindi ve sonuç `None` oldu. Bu "uçmaz" demek değildir, "bu ağ bunu bilmiyor" demektir.

### İstisnalar ve varsayılan değerler

Dördüncü çağrı önemli bir fikri gösteriyor. Kuş düğümündeki "uçar" bilgisi **kesin bir kural** değil, bir **varsayılan değerdir** (**default value**): "Aksi söylenmedikçe kuşlar uçar." Daha özel bir düğümde aksi yazılıysa, o yazılan değer kazanır. Buna **istisna** (**exception**) ya da **ezme** (**override**) denir.

Bu davranış için tek bir kural yeterlidir: **En yakın bilgi kazanır.** Arama aşağıdan yukarı yapıldığı için, daha özel olan düğümdeki bilgi her zaman önce bulunur.

::: warning Varsayılanı kesin kural sanmak
"Kuşlar uçar" bilgisini mantıkta "her kuş uçar" diye yazarsanız, devekuşunu kuş olarak eklediğiniz anda sistem "devekuşu uçar" sonucunu çıkarır ve "devekuşu uçmaz" bilgisiyle çelişir. Klasik mantıkta çelişkili bir bilgi tabanından her şey kanıtlanabilir hale gelir. Genellemelerin istisnası olabiliyorsa, onları varsayılan değer olarak tutan ve "en yakın bilgi kazanır" ilkesini uygulayan bir temsil kullanın.
:::

### Çoklu kalıtım ve Nixon elması

Bir kavramın birden fazla üst kavramı olabilir. "Ördek" hem "kuş" hem "yüzen hayvan" olabilir. Buna **çoklu kalıtım** (**multiple inheritance**) denir ve iki üst kavramın aynı özellik için farklı değer vermesi durumunda sorun çıkar.

Yapay zeka literatüründe bu sorun **Nixon elması** (**Nixon diamond**) adlı bir örnekle anlatılır. Eski ABD başkanı Richard Nixon hem bir Quaker'dı hem de Cumhuriyetçi Parti üyesiydi. Varsayılan olarak Quaker'lar barışseverdir, Cumhuriyetçiler ise (örnekteki varsayıma göre) barışsever değildir. Ağda çizildiğinde dört düğüm bir elmas şekli oluşturduğu için bu adı almıştır.

```python
ustler = {
    "Nixon": ["Quaker", "Cumhuriyetçi"],   # iki üst kavram
    "Quaker": [],
    "Cumhuriyetçi": [],
}
ozellikler = {
    "Quaker": {"barışsever": True},
    "Cumhuriyetçi": {"barışsever": False},
}

def tum_cevaplar(kavram, ozellik):
    # Kendi düğümünde yazılıysa yalnızca onu döndür
    if ozellik in ozellikler.get(kavram, {}):
        return {ozellikler[kavram][ozellik]}
    # Yoksa bütün üst kavramlardan gelen yanıtları topla
    cevaplar = set()
    for ust in ustler.get(kavram, []):
        cevaplar |= tum_cevaplar(ust, ozellik)
    return cevaplar

print(tum_cevaplar("Nixon", "barışsever"))  # → {False, True}
```

`tum_cevaplar` fonksiyonu kendi kendini çağırır. Böyle fonksiyonlara **özyinelemeli** (**recursive**) fonksiyon denir. Nixon düğümünde "barışsever" yazılı olmadığı için fonksiyon iki üst kavramı da sordu: Quaker `True`, Cumhuriyetçi `False` dedi. Sonuç kümesinde iki değer birden var.

Program burada bilerek karar vermedi. "En yakın bilgi kazanır" kuralı işe yaramaz, çünkü iki bilgi de eşit uzaklıktadır. Gerçek sistemler bu durumda ya iki yanıtı da "olası" diye sunar, ya bir öncelik sırası ister, ya da kullanıcıya sorar. Önemli olan, çelişkiyi sessizce yutmamaktır.

::: tip Akılda tutun
Tek üst kavramlı bir ağda "en yakın bilgi kazanır" kuralı istisnaları çözer. Birden fazla üst kavram varsa eşit uzaklıkta çelişen bilgiler çıkabilir; sistem bu çelişkiyi görmeli ve bildirmelidir.
:::

## "Bağlantının içinde ne var?"

Anlamsal ağlar 1960'larda ve 1970'lerin başında çok popülerdi ama bir sorunları vardı: Her araştırmacı okları kendi bildiği gibi çiziyordu. William Woods, 1975'te yayımlanan "What's in a Link: Foundations for Semantic Networks" makalesinde bu durumu eleştirdi. Bir okun **tam olarak ne anlama geldiği** tanımlanmadıkça, ağın neyi söylediği ve neyi söylemediği belli değildi.

En çok karıştırılan bağlantı "bir türüdür" (**is-a**) idi. Ronald Brachman 1983'teki makalesinde bu bağlantının literatürde çok sayıda farklı anlamda kullanıldığını gösterdi. Şu üç cümle Türkçede de aynı "-dir" ekiyle kurulur ama üç farklı şey söyler:

| Cümle | Gerçek ilişki | Doğru bağlantı |
| --- | --- | --- |
| Kanarya bir kuştur. | Her kanarya bir kuştur: iki sınıf arasında | bir türüdür (alt sınıf) |
| Maviş bir kanaryadır. | Maviş adlı tek bir kuş, kanarya sınıfının üyesidir | bir örneğidir |
| Kanarya sarıdır. | Kanaryaların tipik bir özelliği | sahiptir (özellik) |

İlk iki ilişkiyi ayrı tutmanın neden önemli olduğunu bir örnekle görelim. Program, bir kavramın bütün üst sınıflarını sıralıyor:

```python
bir_turudur = {"kanarya": "kuş", "kuş": "hayvan"}   # sınıf → üst sınıf
bir_ornegidir = {"Maviş": "kanarya"}                # birey → sınıfı

def turleri(kavram):
    sonuc = []
    if kavram in bir_ornegidir:              # birey ise önce sınıfına geç
        kavram = bir_ornegidir[kavram]
        sonuc.append(kavram)
    while kavram in bir_turudur:             # sonra sınıf zincirini izle
        kavram = bir_turudur[kavram]
        sonuc.append(kavram)
    return sonuc

print(turleri("Maviş"))    # → ['kanarya', 'kuş', 'hayvan']
print(turleri("kanarya"))  # → ['kuş', 'hayvan']
```

İki bağlantıyı ayrı tuttuğumuz için program, Maviş'in bir **birey** olduğunu bilir. "Kanaryaların ortalama ömrü kaç yıl?" sorusu sınıfa, "Maviş kaç yaşında?" sorusu bireye sorulur. İkisini tek bir "is-a" okuyla karıştırırsanız, "Maviş" de bir sınıf gibi görünür. Sistem "Maviş'in örnekleri kimlerdir?" gibi anlamsız sorular sormaya ya da "kanarya sınıfının yaşı 3'tür" gibi yanlış sonuçlar çıkarmaya başlar.

::: warning "Bir türüdür" ile "bir örneğidir"i karıştırmak
"Kanarya bir kuştur" ve "Maviş bir kanaryadır" cümleleri aynı dilbilgisiyle kurulur ama biri iki sınıfı, öbürü bir bireyi bir sınıfa bağlar. Bunları aynı bağlantıyla yazmak, ağın bireyleri sınıf, sınıfları birey sanmasına yol açar. Ontoloji dilleri bu yüzden iki ilişkiyi ayrı adlarla tanımlar: RDF'te `rdf:type` (örneğidir) ve `rdfs:subClassOf` (alt sınıfıdır), Wikidata'da P31 ve P279.
:::

::: tip Akılda tutun
Bir bağlantının anlamı onu kullanan programın davranışıyla belirlenir. Anlamı yazılı olmayan bir ok, iki farklı programda iki farklı şey söyleyebilir.
:::

## Yayılan etkinleşme: iki kavramı birleştiren yol

Quillian'ın ağlarındaki bir başka fikir, iki kavram arasındaki ilişkiyi bulmaktı. "Kanarya ile köpekbalığının ortak noktası ne?" sorusunu yanıtlamak için her iki düğümden aynı anda başlayıp bağlantılar boyunca yayılmak ve yolların kesiştiği yeri bulmak gerekir. Bu fikir daha sonra psikolojide Allan Collins ve Elizabeth Loftus'un 1975'te yayımladığı **yayılan etkinleşme** (**spreading activation**) kuramına dönüştü: Bir kavramı düşündüğünüzde, ağda ona bağlı kavramlar da hafifçe "uyanır".

Bilgisayarda bu, iki düğüm arasındaki en kısa yolu bulmaya benzer. Aşağıdaki program, [Genişlik öncelikli arama](./breadth-first-search) algoritmasıyla iki kavram arasındaki bağlantı zincirini buluyor. Okları ters yönde de izleyebilmek için, ters gidilen bağlantının etiketinin başına `←` işareti koyuyoruz:

```python
from collections import deque

kenarlar = [
    ("kanarya", "bir türüdür", "kuş"),
    ("kuş", "bir türüdür", "hayvan"),
    ("köpekbalığı", "bir türüdür", "balık"),
    ("balık", "bir türüdür", "hayvan"),
    ("balık", "yaşar", "deniz"),
    ("kanarya", "yaşar", "kafes"),
]

def baglanti_bul(baslangic, hedef):
    # Her düğümün komşularını iki yönde de çıkar
    komsular = {}
    for o, etiket, n in kenarlar:
        komsular.setdefault(o, []).append((etiket, n))
        komsular.setdefault(n, []).append(("← " + etiket, o))
    kuyruk = deque([[baslangic]])           # her eleman o ana kadarki yol
    ziyaret_edilenler = {baslangic}
    while kuyruk:
        yol = kuyruk.popleft()              # en eski yolu al
        if yol[-1] == hedef:
            return yol
        for etiket, komsu in komsular.get(yol[-1], []):
            if komsu not in ziyaret_edilenler:
                ziyaret_edilenler.add(komsu)
                kuyruk.append(yol + [etiket, komsu])
    return None

print(baglanti_bul("kanarya", "köpekbalığı"))
# → ['kanarya', 'bir türüdür', 'kuş', 'bir türüdür', 'hayvan', '← bir türüdür', 'balık', '← bir türüdür', 'köpekbalığı']
```

`deque`, Python'un iki ucundan da hızlı eleman eklenip çıkarılabilen **kuyruk** (**queue**) yapısıdır. Program kanaryadan başlayıp önce bir adım uzaktaki bütün düğümlere, sonra iki adım uzaktakilere bakar. Köpekbalığına ulaşan ilk yol, en kısa yoldur. Sonucu şöyle okursunuz: "Kanarya bir kuştur, kuş bir hayvandır; balık da bir hayvandır, köpekbalığı da bir balıktır." Ortak nokta "hayvan" düğümüdür. Arama algoritmasının kendisi [Genişlik öncelikli arama](./breadth-first-search) konusunda ayrıntılı anlatılır.

::: tip Akılda tutun
İki kavram arasındaki ilişki, ağda onları birleştiren yoldur. Yol ne kadar kısaysa, kavramlar o kadar yakın sayılır.
:::

## Anlamsal ağın bugünkü torunları

Anlamsal ağlar bugün kendi adlarıyla daha az anılır, ama fikirleri iki büyük yapıya aktarılmıştır. Aşağıdaki şekil bu üç akrabayı yan yana gösteriyor:

<AiKrFamilyDiagram />

### Farklar

| | Anlamsal ağ | Ontoloji | Bilgi grafı |
| --- | --- | --- | --- |
| Ortaya çıkışı | 1956'dan beri (Richens, Quillian) | 1990'larda bilgisayar biliminde yaygınlaştı (Gruber, 1993) | Terim 2012'den sonra yaygınlaştı (Google) |
| Asıl sorusu | Kavramlar birbirine nasıl bağlı? | Bu alanda hangi kavramlar var ve kuralları ne? | Gerçek dünyadaki şu varlık hakkında ne biliyoruz? |
| Ağırlık | Sınıflar ve kavramlar | Sınıflar, özellikler ve kurallar (şema) | Tek tek varlıklar ve olgular (veri) |
| Biçimsellik | Düşük; bağlantı anlamı çoğu zaman sözlü | Yüksek; anlamı mantıkla tanımlı | Değişken; şeması çoğu zaman bir ontolojiden gelir |
| Tipik ölçek | Çoğu küçük; WordNet gibi büyükleri yüz bini aşar | Onlarca ile yüz binlerce terim | Milyonlarca varlık, milyarlarca olgu |
| Örnek | Quillian'ın ağları, WordNet | Gene Ontology, schema.org | Wikidata, Google Bilgi Grafı |

### Örtüşmeler

Üçü de aynı çekirdeği paylaşır: düğümler ve etiketli kenarlar. Bu yüzden sınırları keskin değildir ve terimler sık sık birbirinin yerine kullanılır.

- WordNet bazen anlamsal ağ, bazen sözcüksel bir ontoloji, bazen de bilgi grafı diye anılır. Üç tanım da kısmen doğrudur.
- Wikidata bir bilgi grafıdır; ama içindeki "alt sınıfıdır" (P279) ilişkileriyle kurulan sınıf hiyerarşisi bir ontoloji gibi çalışır.
- Bir ontolojiyi çizdiğinizde ortaya bir anlamsal ağ çıkar. Fark çizimde değil, okların anlamının ne kadar kesin tanımlandığındadır.

Kısa bir kural ile: **Anlamsal ağ fikri, ontoloji o fikrin kesinleşmiş şeması, bilgi grafı ise o şemayla doldurulmuş büyük veridir.** Ontolojiler [Ontolojiler](./ontologies), bilgi grafları [Bilgi grafları](./knowledge-graphs) konusunda ayrıntılı anlatılır.

::: warning Üç terimi tamamen eş anlamlı sanmak
Bir ürün belgesinde "anlamsal ağ", "ontoloji" ve "bilgi grafı" sözcüklerinin karışık kullanılması yaygındır. Ama bir sistemin hangisine ağırlık verdiğini bilmek, ondan ne bekleyeceğinizi belirler. Mantıksal tutarlılık denetimi bekliyorsanız bir ontolojiye, milyonlarca olguyu sorgulamak istiyorsanız bir bilgi grafına ihtiyacınız vardır. Bir terim duyduğunuzda "kavramlar mı, kurallar mı, yoksa olgular mı tutuluyor?" diye sorun.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Anlamsal ağ | Semantic network | Kavramları düğüm, anlam ilişkilerini etiketli bağlantı olarak gösteren temsil. |
| Düğüm | Node | Ağdaki bir kavram ya da nesne. |
| Bağlantı | Link, arc | İki düğüm arasındaki etiketli ilişki. |
| Bir türüdür | Is-a, subclass-of | İki sınıf arasındaki genel–özel ilişkisi. |
| Bir örneğidir | Instance-of | Bir bireyin bir sınıfa üyeliği. |
| Parçasıdır | Part-of | Bir şeyin başka bir şeyin parçası olması. |
| Hiyerarşi, taksonomi | Hierarchy, taxonomy | Kavramların genelden özele dizilmesi. |
| Kalıtım | Inheritance | Bir kavramın üst kavramlarının özelliklerini alması. |
| Bilişsel ekonomi | Cognitive economy | Bir özelliği yalnızca en genel geçerli olduğu yerde saklama ilkesi. |
| Varsayılan değer | Default value | Aksi söylenmedikçe geçerli sayılan değer. |
| İstisna, ezme | Exception, override | Daha özel bir düğümde yazılan değerin üstten geleni geçersiz kılması. |
| Çoklu kalıtım | Multiple inheritance | Bir kavramın birden fazla üst kavramdan özellik alması. |
| Nixon elması | Nixon diamond | Çoklu kalıtımda eşit uzaklıktaki çelişkili varsayılanları gösteren örnek. |
| Özyinelemeli fonksiyon | Recursive function | Kendi kendini çağıran fonksiyon. |
| Yayılan etkinleşme | Spreading activation | Bir kavramın etkinleşmesinin ağdaki komşularına yayılması fikri. |
| Betimleme mantığı | Description logic | Sınıfları ve ilişkileri kesin anlamla tanımlayan, OWL'un temelindeki mantık ailesi. |
| WordNet | WordNet | Princeton'da 1985'te başlatılan, İngilizce sözcükleri anlam ilişkileriyle bağlayan sözlük veritabanı. |

## Özet

::: tip Özet
- Anlamsal ağ, kavramları düğüm, aralarındaki anlam ilişkilerini etiketli ve yönlü bağlantı olarak çizer. En önemli bağlantılar "bir türüdür" ve "bir örneğidir"dir.
- Fikir eskidir (Porphyrios, Peirce); ilk bilgisayar anlamsal ağı 1956'da Richens'e, bellek modeli olarak kullanımı 1960'larda Quillian'a dayanır.
- Collins ve Quillian (1969), hiyerarşide daha yukarıdaki bir bilgiyi doğrulamanın insanlarda daha uzun sürdüğünü gösterdi. Bilişsel ekonomi: özellik en genel yerde bir kez saklanır.
- Kalıtım, bir özelliği hiyerarşide aşağıdan yukarı aramaktır. "En yakın bilgi kazanır" kuralı istisnaları (devekuşu uçmaz) çözer.
- Çoklu kalıtımda eşit uzaklıkta çelişen varsayılanlar çıkabilir (Nixon elması); sistem bunu bildirmelidir.
- Woods (1975) ve Brachman (1983), bağlantıların anlamının belirsiz kaldığını gösterdi. Bu eleştiriler betimleme mantığına ve OWL'a giden yolu açtı.
- İki kavram arasındaki ilişki, ağda onları birleştiren yoldur; genişlik öncelikli arama en kısa yolu bulur.
- Anlamsal ağ, ontoloji ve bilgi grafı aynı çekirdeği paylaşır. Ağ fikri, ontoloji kesinleşmiş şema, bilgi grafı ise o şemayla doldurulmuş büyük veridir.
:::

## Kaynaklar

- [Wikipedia: Semantic network](https://en.wikipedia.org/wiki/Semantic_network)
- [Wikipedia: WordNet](https://en.wikipedia.org/wiki/WordNet)
- [Wikipedia: Spreading activation](https://en.wikipedia.org/wiki/Spreading_activation)
- [Wikipedia: Knowledge representation and reasoning](https://en.wikipedia.org/wiki/Knowledge_representation_and_reasoning)
- [Brachman (1983): What IS-A Is and Isn't (OSTI kaydı)](https://www.osti.gov/biblio/5363562)
