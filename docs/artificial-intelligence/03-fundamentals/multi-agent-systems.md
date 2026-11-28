---
title: Çok ajanlı sistemler (Multi-Agent Systems)
description: Çok ajanlı sistemin tanımı ve özellikleri, iş birliği ve görev paylaşımı (Contract Net), rekabet ve oyun kuramı, ajanlar arası iletişim dilleri, pazarlık ve ihaleler (Vickrey ihalesi), mahkum ikilemi ve Python simülasyonu, ortaya çıkan davranış ve dil modeli tabanlı çok ajanlı sistemler.
---

# Çok ajanlı sistemler (Multi-Agent Systems)

Bir depoda yüzlerce robot aynı anda raflar arasında dolaşır. Bir internet reklamı, siz sayfayı açtığınız anda, onlarca otomatik teklif veren program arasında yapılan bir ihaleyle seçilir. Bir futbol maçında her oyuncu hem takım arkadaşlarıyla iş birliği yapar hem de rakiplerle mücadele eder. Bu örneklerin hepsinde tek bir ajan değil, birbirini etkileyen birçok ajan vardır. Bu sayfada ajanlar bir araya geldiğinde ortaya çıkan yeni soruları göreceksiniz: Nasıl iş bölüşürler? Birbirleriyle nasıl konuşurlar? Çıkarları çatışınca ne olur?

::: info Bu konuda
- Çok ajanlı sistemin tanımı ve neden tek bir büyük ajan kurulmadığı
- Diğer ajanların ortamı nasıl değiştirdiği
- İş birliği ve görev paylaşımı: Contract Net protokolü ve Python örneği
- Rekabet ve oyun kuramının temel fikirleri
- Ajanlar arası iletişim: mesajlar, iletişim dilleri ve ortak sözlük
- Pazarlık ve ihaleler: ikinci fiyat (Vickrey) ihalesi
- Mahkum ikilemi ve tekrarlı oyunların Python simülasyonu
- Ortaya çıkan davranış ve büyük dil modeli tabanlı çok ajanlı sistemler
:::

## Çok ajanlı sistem nedir?

[Akıllı ajanlar](./intelligent-agents) konusunda tek bir ajanın ortamını algılayıp ona etki ettiğini gördünüz. **Çok ajanlı sistem** (**multi-agent system**, kısaca MAS), aynı ortamı paylaşan ve birbirini etkileyen birden fazla ajandan oluşan sistemdir.

<AiMultiAgentDiagram />

Çok ajanlı sistemlerin üç ortak özelliği vardır:

- **Özerklik:** Her ajan en azından kısmen kendi başına karar verir. Bir merkez ona her adımda ne yapacağını söylemez.
- **Yerel bakış:** Hiçbir ajan sistemin tamamını göremez. Her biri yalnızca kendi algılayıcılarının ulaştığı kadarını bilir.
- **Merkeziyetsizlik:** Bütün kararları veren tek bir yönetici ajan yoktur. Olsaydı, sistem aslında tek bir büyük ajan olurdu.

Çok ajanlı sistemlerin bazı tanınmış örnekleri:

| Alan | Ajanlar | İlişki |
| --- | --- | --- |
| Depo lojistiği | Rafları taşıyan robotlar | İş birliği: siparişleri paylaşır, çarpışmadan geçer |
| Robot futbolu (RoboCup) | İki takımın robot oyuncuları | Takım içinde iş birliği, takımlar arasında rekabet |
| Çevrimiçi reklam | Reklamverenler adına teklif veren programlar | Rekabet: aynı reklam alanı için ihale |
| Akıllı elektrik şebekesi | Evler, güneş panelleri, bataryalar, üreticiler | Pazarlık: elektriği kim, ne zaman, kaça alır ya da satar? |
| Bilgisayar oyunları | Oyundaki bilgisayar karakterleri | Takım halinde ya da birbirine karşı oynama |

RoboCup'ın hikayesi alanın iddiasını iyi özetler. İlki 1997'de Japonya'nın Nagoya kentinde yapılan bu yarışmanın kurucuları, yüzyılın ortasına kadar tamamen otonom insansı robotlardan oluşan bir takımın, FIFA kurallarıyla oynanan bir maçta en son Dünya Kupası şampiyonunu yenmesini hedef olarak koydu. Futbol, çok ajanlı sistemlerin bütün zorluklarını aynı anda içerir: her oyuncu sahanın yalnızca bir kısmını görür, takım arkadaşlarıyla anlaşmak zorundadır ve rakiplerin ne yapacağını önceden bilemez.

### Neden tek bir büyük ajan değil?

Bütün robotları tek bir merkezden yöneten dev bir ajan yazmak daha kolay görünebilir. Ama çoğu zaman çok ajanlı bir tasarım daha iyidir:

- **Sorun zaten dağıtıktır.** Bir şebekedeki evler farklı kişilere aittir. Her evin kendi çıkarını koruyan kendi ajanı olması doğaldır.
- **Sağlamlık:** Merkezi bir ajan bozulursa her şey durur. Çok ajanlı bir sistemde bir robot bozulursa, ötekiler onun işini paylaşabilir.
- **Ölçek:** Yüzlerce robotun her hareketini tek bir yerde hesaplamak çok yavaşlayabilir. Her robot kendi yolunu yerel olarak planlarsa yük dağılır.
- **Uzmanlaşma:** Her ajan tek bir işte iyi olabilir. Biri arar, biri taşır, biri denetler.

::: tip Akılda tutun
Çok ajanlı sistem, aynı ortamı paylaşan, her biri kendi kararını veren ve hiçbiri bütünü göremeyen ajanlardan oluşur. Sorun doğası gereği dağıtıksa, tek bir dev ajan yerine birçok küçük ajan kurmak hem daha sağlam hem de daha ölçeklenebilirdir.
:::

## Diğer ajanlar ortamın parçasıdır

Tek bir ajanın gözünden bakınca, diğer ajanlar ortamın bir parçasıdır. Ama sıradan bir parça değil. Bir taş ya da bir duvar kendi kararını vermez. Başka bir ajan ise sizin ne yapacağınızı tahmin edip ona göre hareket edebilir. Bu yüzden ortamda başka ajanlar bulunması, ortamı tahmin edilmesi çok daha zor hale getirir. Ortamın bu özelliği ve öteki özellikleri [Ajan ortamları](./agent-environments) konusunda anlatılır.

Bir ajan artık yalnızca "ne yapmalıyım?" diye değil, "o ne yapacak, ben de ona göre ne yapmalıyım? Peki o, benim bunu düşündüğümü düşünürse ne yapar?" diye sormak zorundadır. Bu tür karşılıklı akıl yürütmeyi inceleyen matematik dalına **oyun kuramı** (**game theory**) denir. Oyun kuramı, John von Neumann ile Oskar Morgenstern'in 1944'te yayımladıkları *Theory of Games and Economic Behavior* kitabıyla bağımsız bir alan haline geldi. Burada "oyun" sözcüğü, kararları birbirini etkileyen birden fazla tarafın bulunduğu her durum için kullanılır: satranç da, bir ihale de, iki şirketin fiyat rekabeti de birer oyundur.

Ajanların ilişkisi iki uç arasında bir yerdedir: tamamen ortak bir amaç (iş birliği) ve tamamen zıt amaçlar (rekabet). Gerçek sistemlerin çoğu ikisinin karışımıdır.

## İş birliği

**İş birliği yapan** (**cooperative**) ajanlar ortak bir hedef paylaşır. Bir depodaki robotların hepsi "siparişleri en kısa sürede hazırla" hedefine hizmet eder. Bu durumda asıl soru "kim neyi yapacak?" sorusudur, yani **görev paylaşımı** (**task allocation**) ve **koordinasyon** (**coordination**).

Koordinasyon gerektiren basit bir durum düşünün: iki robot dar bir koridorun iki ucundan aynı anda girmek istiyor. İkisi de "o geri çekilir" diye düşünüp ilerlerse çarpışırlar. İkisi de "ben geri çekileyim" derse ikisi de bekler ve hiçbiri geçemez. Ortak hedefleri olsa bile, bir **kural** (örneğin "kuzeyden gelen önce geçer") ya da bir **iletişim** ("ben geçiyorum, sen bekle") olmadan iş birliği kendiliğinden ortaya çıkmaz.

### Contract Net: ihaleyle görev paylaşımı

Görev paylaşımının en bilinen yöntemlerinden biri, Reid G. Smith'in 1980'de *IEEE Transactions on Computers* dergisinde yayımladığı **Contract Net protokolüdür** (**Contract Net Protocol**). Protokol, bir şirketin bir işi taşerona vermesine benzer ve dört adımdan oluşur:

1. **Duyuru:** İşi dağıtan ajan, yani **yönetici** (**manager**), görevi öteki ajanlara duyurur ve teklif ister (**call for proposals**).
2. **Teklif:** İşi yapabilecek ajanlar, yani **yükleniciler** (**contractors**), birer teklif gönderir. Teklif, örneğin "bu işi 6 dakikada yapabilirim" gibi bir bilgidir. İlgilenmeyenler reddeder.
3. **Seçim:** Yönetici en iyi teklifi seçer. Kazanana kabul, ötekilere ret mesajı gönderir.
4. **Sonuç:** Yüklenici işi yapar ve sonucu bildirir. Yapamazsa işi iptal ettiğini bildirir.

Bu düzeni bir Python örneğiyle görelim. Bir depoda üç robot ve toplanacak üç paket var. Konumlar bir ızgaradaki (x, y) koordinatlarıdır. Her robot, bir pakete olan uzaklığını teklif olarak verir. Uzaklık, ızgarada yatay ve dikey adımların toplamıdır (**Manhattan uzaklığı**). Her paket, en kısa mesafeyi teklif eden boştaki robota verilir:

```python
robotlar = {"robot_a": (0, 0), "robot_b": (5, 1), "robot_c": (2, 6)}
gorevler = {"paket_1": (4, 2), "paket_2": (1, 5), "paket_3": (1, 1)}

def mesafe(p, q):
    return abs(p[0] - q[0]) + abs(p[1] - q[1])   # Manhattan uzaklığı

bos_robotlar = dict(robotlar)                    # henüz iş almamış robotlar
for gorev, yer in gorevler.items():
    # 1-2. görevi duyur, her boştaki robottan teklif al
    teklifler = {ad: mesafe(konum, yer) for ad, konum in bos_robotlar.items()}
    # 3. en iyi teklifi (en kısa mesafeyi) seç
    kazanan = min(teklifler, key=teklifler.get)
    print(gorev, "teklifler:", teklifler, "→", kazanan)
    del bos_robotlar[kazanan]                     # kazanan artık meşgul
```

```text
paket_1 teklifler: {'robot_a': 6, 'robot_b': 2, 'robot_c': 6} → robot_b
paket_2 teklifler: {'robot_a': 6, 'robot_c': 2} → robot_c
paket_3 teklifler: {'robot_a': 2} → robot_a
```

`teklifler` sözlüğü her robotun adını, verdiği teklife eşler. `min(teklifler, key=teklifler.get)`, değeri en küçük olan anahtarı, yani en kısa mesafeyi teklif eden robotu bulur. Kazanan robot `del` ile boştakiler listesinden çıkarılır ve sonraki ihalelere katılmaz.

`paket_1` için `robot_b` 2 adımla en yakındır ve işi alır. `paket_2` ihalesine artık yalnızca iki robot katılır ve `robot_c` kazanır. Son pakete tek bir aday kalır. Dikkat ederseniz yönetici, robotların konumlarını hiç bilmek zorunda kalmadı. Her robot kendi durumunu kendisi değerlendirip yalnızca bir sayı gönderdi. Contract Net'in gücü buradadır: bilgi ajanlara dağılmış olsa da iş doğru yere gider.

::: warning Açgözlü dağıtım her zaman en iyi sonucu vermez
Örnekteki yöntem her görevi o anki en iyi teklife verir ve sonraki görevleri düşünmez. Bu tür kararlara **açgözlü** (**greedy**) denir. Bazen bir robota ilk görevi vermek, onu sonraki ve daha uygun olduğu bir görev için kullanılamaz hale getirir. Toplam mesafeyi gerçekten en aza indiren dağıtımı bulmak için bütün eşleşmeleri birlikte değerlendirmek gerekir. Açgözlü yöntem hızlı ve basittir, ama "en iyi" değil "çoğu zaman yeterince iyi" bir sonuç verir.
:::

::: tip Akılda tutun
İş birliği yapan ajanların asıl sorunu "kim neyi yapacak?" sorusudur. Contract Net bu soruyu bir ihaleyle çözer: yönetici görevi duyurur, ajanlar kendi durumlarına göre teklif verir, en iyi teklif işi alır.
:::

## Rekabet

**Rekabet eden** (**competitive**) ajanların amaçları çatışır. Satrançta bir oyuncunun kazanması ötekinin kaybetmesi demektir. Bir tarafın kazancının öteki tarafın kaybına tam olarak eşit olduğu bu tür oyunlara **sıfır toplamlı oyun** (**zero-sum game**) denir. İki oyunculu sıfır toplamlı oyunlarda ajanın en iyi stratejisi, rakibin de en iyi hamleyi yapacağını varsayarak en kötü durumda bile en iyi sonucu garantilemektir. Bu fikre dayanan **minimax** yöntemi [Karar verme](./decision-making) konusunda kısaca anlatılır.

Gerçek hayattaki rekabetin çoğu sıfır toplamlı değildir. İki şirket rekabet ederken ikisi de kaybedebilir (bir fiyat savaşında ikisi de zarar eder) ya da ikisi de kazanabilir (ortak bir pazarı büyütürler). Bu durumlarda en ilginç soru şudur: rekabet eden ajanlar, çıkarları kısmen çatışsa bile, iş birliği yapmayı nasıl öğrenir? Bu sorunun en ünlü örneği, birazdan göreceğiniz mahkum ikilemidir.

### Denge kavramı

Oyun kuramındaki en önemli kavramlardan biri **Nash dengesidir** (**Nash equilibrium**). Adını 1950'de bu kavramı tanımlayan matematikçi John Nash'ten alır. Bir strateji bileşimi, hiçbir oyuncunun **tek başına** stratejisini değiştirerek daha iyi bir sonuç alamadığı durumdaysa, bir Nash dengesidir. Herkes "ötekiler böyle oynarken benim de böyle oynamam en iyisi" der.

Trafikte herkesin sağdan gitmesi bir dengedir. Herkes sağdan giderken sizin soldan gitmeniz yalnızca kazaya yol açar. Herkesin soldan gittiği bir ülkede de, herkesin soldan gitmesi bir dengedir. Denge "en iyi" sonuç demek değildir. Yalnızca, kimsenin tek başına bozmak istemediği sonuç demektir.

::: tip Akılda tutun
Nash dengesi, hiçbir ajanın tek başına stratejisini değiştirerek kazanamayacağı durumdur. Denge kararlıdır, ama herkes için iyi olmak zorunda değildir.
:::

## İletişim

Ajanlar birbirini yalnızca eylemleriyle değil, **mesajlarıyla** da etkileyebilir. Mesaj göndermek de bir eylemdir: bir ajanın mesajı, başka bir ajanın algısı olur. Ama bir mesajın işe yaraması için iki ajanın aynı "dili" konuşması gerekir.

### İletişim dilleri

1990'larda ajanların ortak bir mesaj biçiminde anlaşabilmesi için **ajan iletişim dilleri** (**agent communication languages**) geliştirildi. Bunların iki önemlisi şunlardır:

- **KQML** (**Knowledge Query and Manipulation Language**): 1990'ların başında, ABD'nin savunma araştırma ajansı DARPA'nın desteklediği bir bilgi paylaşımı projesinin (Knowledge Sharing Effort) parçası olarak geliştirildi.
- **FIPA ACL**: 1996'da İsviçre'de kurulan FIPA (Foundation for Intelligent Physical Agents) adlı standart kuruluşunun yayımladığı iletişim dili. FIPA 2005'te kapandı ve çalışmaları bir IEEE standart komitesine devredildi.

Bu dillerin temel fikri, dilbilimdeki **söz eylem kuramından** (**speech act theory**) gelir. Bu kurama göre konuşmak da bir eylemdir: "Kapıyı kapatır mısın?" cümlesi bilgi vermez, bir şey yaptırmaya çalışır. İletişim dilleri her mesajın türünü açıkça belirtir. FIPA ACL'de bu türlere **iletişim eylemi** (**communicative act**) denir. Örneğin `inform` (bilgi ver), `request` (bir şey yapmasını iste), `cfp` (teklif çağrısı), `propose` (teklif et), `accept-proposal` (teklifi kabul et) ve `refuse` (reddet).

Bir mesajın yapısını bir Python sözlüğüyle şöyle düşünebilirsiniz:

```python
mesaj = {
    "tur": "cfp",                       # iletişim eylemi: teklif çağrısı
    "gonderen": "yonetici",
    "alici": ["robot_a", "robot_b"],
    "icerik": {"gorev": "paket_1", "yer": (4, 2)},
    "ontoloji": "depo-lojistigi",       # içerikteki terimlerin anlamı nereden?
}
print(mesaj["tur"], "→", mesaj["alici"])   # → cfp → ['robot_a', 'robot_b']
```

Mesajın en az dikkat çeken ama en önemli alanı `ontoloji` alanıdır. Robotların ikisi de "paket" ve "yer" sözcüklerini aynı anlamda kullanmıyorsa, mesaj kusursuz biçimde iletilse bile yanlış anlaşılır. Ajanların ortak bir sözlüğü, yani terimlerin ne anlama geldiğini ve birbiriyle nasıl ilişkili olduğunu tanımlayan bir **ontolojisi** olmalıdır. Ontolojiler [Ontolojiler](./ontologies) konusunda anlatılır.

::: tip Akılda tutun
Bir mesaj da bir eylemdir ve alıcının algısı olur. İki ajanın anlaşabilmesi için hem mesajın türünde (bilgi mi, istek mi, teklif mi?) hem de içerikteki sözcüklerin anlamında (ortak ontoloji) uzlaşması gerekir.
:::

## Pazarlık ve ihaleler

Çıkarları kısmen çatışan ajanlar bir anlaşmaya varmak için **pazarlık** (**negotiation**) yapar. Bir alıcı ajan düşük fiyat, bir satıcı ajan yüksek fiyat ister. İkisi de anlaşma olmamasından daha iyi bir sonuç arar. Pazarlığın en düzenli ve en çok incelenen biçimi **ihaledir** (**auction**).

Sık kullanılan ihale türleri şunlardır:

| İhale türü | Nasıl işler? | Gündelik örnek |
| --- | --- | --- |
| Açık artırma (İngiliz usulü) | Fiyat yükselir, son teklifi veren kazanır | Sanat eseri müzayedesi |
| Eksiltme (Hollanda usulü) | Fiyat yüksekten başlayıp düşer, ilk "alıyorum" diyen kazanır | Hollanda'daki çiçek mezatları |
| Kapalı zarf, birinci fiyat | Herkes tek bir gizli teklif verir, en yüksek teklif kazanır ve kendi teklifini öder | Kapalı zarfla yapılan taşınmaz satışları |
| Kapalı zarf, ikinci fiyat (Vickrey) | Herkes tek bir gizli teklif verir, en yüksek teklif kazanır ama **ikinci en yüksek** teklifi öder | Çevrimiçi reklam ihalelerine ilham veren model |

### İkinci fiyat ihalesi neden ilginçtir?

Son satırdaki ihale türünü William Vickrey 1961'de incelediği için bu türe **Vickrey ihalesi** de denir. Kazanan kendi teklifini değil, ikinci en yüksek teklifi öder:

```python
def ikinci_fiyat_ihalesi(teklifler):
    sirali = sorted(teklifler.items(), key=lambda x: -x[1])   # büyükten küçüğe
    kazanan = sirali[0][0]          # en yüksek teklifi veren
    odenecek = sirali[1][1]         # ikinci en yüksek teklif
    return kazanan, odenecek

teklifler = {"robot_a": 120, "robot_b": 95, "robot_c": 140}
print(ikinci_fiyat_ihalesi(teklifler))  # → ('robot_c', 120)
```

`sorted` fonksiyonu teklifleri, `key=lambda x: -x[1]` sayesinde teklif tutarına göre büyükten küçüğe sıralar. `lambda`, tek satırlık adsız bir fonksiyondur. Burada her `(ad, teklif)` çiftinden teklifi alıp eksi işaretiyle çevirir, böylece büyük teklif önce gelir. `robot_c` 140 ile kazanır ama 120 öder.

Bu kuralın şaşırtıcı bir sonucu vardır: her ajan için en iyi strateji, **gerçekte ödemeye razı olduğu tutarı** teklif etmektir. Nedenini görmek için `robot_c`'nin gözünden bakalım. Bu iş onun için gerçekte 140 değerinde olsun.

- **Daha az teklif ederse** (örneğin 110): Rakiplerin en yüksek teklifi 120 olduğu için kaybeder. Oysa 120 ödeyerek, kendisi için 140 değerindeki işi alabilirdi.
- **Daha fazla teklif ederse** (örneğin 200): Rakiplerden biri 160 teklif etmiş olsaydı kazanır, ama kendisi için 140 değerindeki işe 160 öderdi.
- **Tam 140 teklif ederse**: Kazandığında ödediği tutar hiçbir zaman 140'ı geçmez. Kaybettiğinde ise zaten 140'tan fazla ödemesi gerekecekti.

Teklif ettiğiniz tutar ne ödeyeceğinizi değil, yalnızca kazanıp kazanmayacağınızı belirler. Bu yüzden yalan söylemenin hiçbir faydası yoktur. Ajanlar tasarlarken bu çok değerli bir özelliktir: her ajanın karmaşık bir "rakipler ne teklif eder?" hesabı yapmasına gerek kalmaz. Doğruyu söylemesi yeter. Çevrimiçi reklam sistemlerinin kullandığı **genelleştirilmiş ikinci fiyat ihalesi** (**generalized second-price auction**) bu fikirden türetilmiştir, ama çok sayıda reklam alanı olduğu için aynı "dürüstlük her zaman en iyisidir" özelliğini taşımaz.

::: tip Akılda tutun
İhalenin kuralları, ajanların nasıl davranacağını belirler. İkinci fiyat ihalesinde dürüst teklif her zaman en iyi stratejidir. Çok ajanlı bir sistem tasarlarken, ajanları dürüst olmaya yönelten kurallar seçmek, her ajanı karmaşık stratejilerden kurtarır.
:::

## Mahkum ikilemi

Çok ajanlı sistemlerde iş birliğinin neden zor olduğunu en iyi anlatan örnek, **mahkum ikilemi** (**prisoner's dilemma**) adlı oyundur. Oyunu 1950'de RAND Corporation'da çalışan Merrill Flood ve Melvin Dresher tasarladı. Ona hapis cezalarıyla anlatılan hikayesini veren matematikçi Albert Tucker oldu.

Hikaye şöyledir: iki şüpheli ayrı odalarda sorgulanıyor ve birbiriyle konuşamıyor. Her birine aynı teklif yapılıyor: "Arkadaşını ele verirsen sen serbest kalırsın." İkisi de susarsa ikisi de hafif bir ceza alır. İkisi de ötekini ele verirse ikisi de ağır bir ceza alır. Biri susup öteki ele verirse, susan en ağır cezayı alır, ele veren serbest kalır.

Oyunu ceza yerine puanla anlatmak daha kolaydır. Her oyuncunun iki seçeneği var: **iş birliği** (susmak, `I`) ya da **ihanet** (ele vermek, `H`). Puanlar şöyledir:

<AiPrisonersDilemmaDiagram />

A oyuncusunun gözünden bakalım:

- B iş birliği yaparsa: A iş birliği yaparsa 3, ihanet ederse 5 puan alır. **İhanet daha iyi.**
- B ihanet ederse: A iş birliği yaparsa 0, ihanet ederse 1 puan alır. **İhanet yine daha iyi.**

B ne yaparsa yapsın, A için ihanet daha iyidir. Karşı tarafın seçiminden bağımsız olarak her zaman daha iyi olan bu tür stratejiye **baskın strateji** (**dominant strategy**) denir. Aynı hesap B için de geçerlidir. Sonuç olarak iki rasyonel oyuncu da ihanet eder ve birer puan alır. (İhanet, İhanet) bu oyunun tek Nash dengesidir.

İkilem tam burada ortaya çıkar: ikisi de iş birliği yapsaydı, ikisi de üçer puan alacaktı. Her oyuncunun kendisi için en iyi seçimi, ikisi için birden kötü bir sonuç doğurur. Bireysel rasyonellik ile ortak iyilik çatışır.

::: warning Rasyonel ajanlar her zaman iyi bir sonuca varmaz
"Herkes kendi açısından en akıllıca seçimi yaparsa sonuç da iyi olur" düşüncesi çok ajanlı sistemlerde yanlış olabilir. Mahkum ikileminde iki rasyonel ajan, ikisinin de daha kötü durumda olduğu bir dengeye varır. Bir sistemi tasarlarken her ajanın kendi başarım ölçütünü en iyi hale getirmesi yetmez. Kuralların, ajanların bireysel çıkarını ortak iyilikle aynı yöne çekmesi gerekir.
:::

### Oyun tekrarlanınca

Oyun bir kez değil, aynı iki oyuncu arasında defalarca oynanırsa durum değişir. Buna **tekrarlı mahkum ikilemi** (**iterated prisoner's dilemma**) denir. Artık bugün ihanet etmenin bir bedeli vardır: karşı taraf bunu hatırlar ve yarın misilleme yapabilir.

Siyaset bilimci Robert Axelrod, 1980 civarında bu soruyu bir turnuvayla araştırdı. Farklı araştırmacılardan tekrarlı mahkum ikilemi oynayan bilgisayar programları topladı ve hepsini birbirine karşı oynattı. Turnuvayı, Anatol Rapoport'un önerdiği ve gönderilen stratejilerin en basiti olan **kısasa kısas** (**tit for tat**) kazandı. Bu strateji ilk turda iş birliği yapar, sonraki her turda rakibin bir önceki turda yaptığını tekrarlar. Axelrod sonuçlarını 1984'te *The Evolution of Cooperation* (İş Birliğinin Evrimi) kitabında yayımladı.

Küçük bir turnuvayı Python'da kendimiz kuralım. Önce puan tablosunu ve dört stratejiyi tanımlayalım. Her strateji bir fonksiyondur. İki girdi alır: kendi geçmiş hamleleri ve rakibin geçmiş hamleleri. `"I"` ya da `"H"` döndürür.

```python
ODEMELER = {
    ("I", "I"): (3, 3),     # ikisi de iş birliği
    ("I", "H"): (0, 5),     # A iş birliği, B ihanet
    ("H", "I"): (5, 0),     # A ihanet, B iş birliği
    ("H", "H"): (1, 1),     # ikisi de ihanet
}

def her_zaman_isbirligi(benim, rakibin):
    return "I"

def her_zaman_ihanet(benim, rakibin):
    return "H"

def kisasa_kisas(benim, rakibin):
    if not rakibin:              # ilk tur: rakibin geçmişi boş
        return "I"
    return rakibin[-1]           # rakibin son hamlesini tekrarla

def kin_tutan(benim, rakibin):
    return "H" if "H" in rakibin else "I"   # bir kez ihanete uğrarsa hep ihanet

def oyna(strateji_a, strateji_b, tur_sayisi=10):
    gecmis_a, gecmis_b = [], []
    puan_a = puan_b = 0
    for _ in range(tur_sayisi):
        hamle_a = strateji_a(gecmis_a, gecmis_b)
        hamle_b = strateji_b(gecmis_b, gecmis_a)
        kazanc_a, kazanc_b = ODEMELER[(hamle_a, hamle_b)]
        puan_a += kazanc_a
        puan_b += kazanc_b
        gecmis_a.append(hamle_a)
        gecmis_b.append(hamle_b)
    return puan_a, puan_b

print(oyna(kisasa_kisas, her_zaman_ihanet))     # → (9, 14)
print(oyna(kisasa_kisas, her_zaman_isbirligi))  # → (30, 30)
```

`oyna` fonksiyonu iki stratejiyi on tur boyunca karşılaştırır. Her turda iki strateji de geçmişe bakıp bir hamle seçer, puanlar tablodan okunur ve hamleler geçmişe eklenir. `rakibin[-1]`, listenin son elemanıdır.

İlk karşılaşmayı tur tur izleyelim. Kısasa kısas ilk turda iş birliği yapar ve 0 puan alır, rakibi 5 alır. İkinci turdan itibaren kısasa kısas da ihanet eder ve dokuz tur boyunca ikisi de birer puan alır. Toplam: kısasa kısas 0 + 9 = 9, sürekli ihanet eden 5 + 9 = 14. Kısasa kısas bu tek karşılaşmayı kaybetti. İkinci karşılaşmada ise iki taraf da hep iş birliği yapar ve on turda otuzar puan toplar.

Şimdi Axelrod'un turnuvasındaki gibi her stratejiyi hem ötekilerle hem de kendi kopyasıyla oynatalım ve toplam puanlara bakalım:

```python
stratejiler = [her_zaman_isbirligi, her_zaman_ihanet, kisasa_kisas, kin_tutan]
toplam = {s.__name__: 0 for s in stratejiler}

for i, a in enumerate(stratejiler):
    for b in stratejiler[i:]:              # b, a'nın kendisinden başlar
        puan_a, puan_b = oyna(a, b)
        toplam[a.__name__] += puan_a
        if b is not a:                     # kendine karşı oynarken bir kez say
            toplam[b.__name__] += puan_b

for ad, puan in sorted(toplam.items(), key=lambda x: -x[1]):
    print(f"{ad:20} {puan}")
```

```text
kisasa_kisas         99
kin_tutan            99
her_zaman_isbirligi  90
her_zaman_ihanet     88
```

`enumerate`, listedeki her elemanı sırasıyla birlikte verir. `stratejiler[i:]` sayesinde her çift yalnızca bir kez oynar ve her strateji kendi kopyasıyla da karşılaşır. `f"{ad:20}"`, adı 20 karakterlik bir alana yazarak sütunları hizalar.

Sonuç dikkat çekicidir. Sürekli ihanet eden strateji, girdiği **her** karşılaşmada rakibinden fazla ya da ona eşit puan aldı. Ama turnuvanın sonunda **sonuncu** oldu. Sebebi, öteki stratejiler kendi aralarında karşılaştıklarında on tur boyunca iş birliği yapıp otuzar puan toplarken, sürekli ihanet edenin kimseyle bu kadar puan toplayamamasıdır. Kendi kopyasıyla oynarken bile yalnızca 10 puan alır.

::: warning Turnuvanın galibi, katılımcılara bağlıdır
Kodda `stratejiler[i:]` yerine `stratejiler[i + 1:]` yazıp stratejilerin kendi kopyalarıyla oynamasını kaldırırsanız sürekli ihanet eden strateji birinci olur, çünkü sürekli iş birliği yapan saf rakibi sömürerek büyük puan toplar. Hiçbir strateji her ortamda en iyisi değildir. Kısasa kısasın başarısı, iş birliğine açık başka stratejilerin de bulunduğu bir ortama dayanır. Bir ajanın stratejisini değerlendirirken, hangi ajanlarla karşılaşacağını da bilmeniz gerekir.
:::

Axelrod, başarılı stratejilerin ortak özelliklerini dört sözcükle özetledi:

- **İyi niyetli** (**nice**): İlk ihaneti kendisi yapmaz.
- **Misilleme yapan** (**retaliating**): İhanete karşılık verir, sömürülmeye izin vermez.
- **Affedici** (**forgiving**): Rakip yeniden iş birliğine dönünce o da döner. Kısasa kısas affedicidir, kin tutan ise değildir.
- **Kıskanç olmayan** (**non-envious**): Rakibinden fazla puan almaya değil, kendi toplam puanını artırmaya çalışır. Kısasa kısas hiçbir karşılaşmada rakibinden fazla puan almaz, yine de turnuvayı kazanır.

::: tip Akılda tutun
Tek seferlik mahkum ikileminde rasyonel ajanlar ihanet eder ve ikisi de kaybeder. Oyun tekrarlandığında ise iş birliği kendini ödüllendirebilir. Başarılı stratejiler iyi niyetli, misilleme yapan, affedici ve kıskanç olmayan stratejilerdir.
:::

## Ortaya çıkan davranış

Çok ajanlı sistemlerin en şaşırtıcı yanlarından biri, basit kurallara uyan birçok ajanın birlikte, hiçbirinin tek başına planlamadığı karmaşık bir davranış göstermesidir. Buna **ortaya çıkan davranış** (**emergent behavior**) denir.

En bilinen örnek, Craig Reynolds'ın 1986'da geliştirip 1987'de yayımladığı **Boids** modelidir. Bu modelde her sanal kuş yalnızca yakınındaki komşularına bakar ve üç basit kurala uyar:

1. **Ayrılma:** Komşularına çok yaklaşma.
2. **Hizalanma:** Komşularının ortalama yönüne dön.
3. **Bütünleşme:** Komşularının ortalama konumuna doğru ilerle.

Hiçbir kuşun "sürü" diye bir kavramı yoktur. Yine de bu üç kural birlikte, gerçek kuş sürülerine şaşırtıcı biçimde benzeyen akıcı bir sürü hareketi üretir. Sürü robotları (**swarm robotics**) ve trafik simülasyonları da aynı fikre dayanır.

Ortaya çıkan davranış her zaman istenen bir şey değildir. Her biri kendi açısından makul davranan otomatik alım satım programları, birbirlerinin hareketlerine tepki vererek bir piyasada kimsenin planlamadığı ani bir çöküşe yol açabilir.

::: tip Akılda tutun
Çok ajanlı bir sistemin davranışı, ajanlarının davranışlarının basit toplamı değildir. Yerel ve basit kurallar, iyi ya da kötü yönde, kimsenin planlamadığı bir genel davranış üretebilir. Bu yüzden çok ajanlı sistemler tek tek değil, birlikte sınanmalıdır.
:::

## Dil modeli tabanlı çok ajanlı sistemler

2023'ten beri çok ajanlı sistemler yeni bir biçimde yeniden gündeme geldi: her ajanın bir **büyük dil modeli** (**LLM**) olduğu sistemler. Büyük dil modeli, çok büyük miktarda metinle eğitilmiş ve metin üreten bir yapay sinir ağıdır. Bu sistemlerde ajanlar birbirleriyle doğal dilde konuşarak bir görevi bölüşür.

Tipik bir düzende ajanlara farklı **roller** verilir. Örneğin bir yazılım görevi için bir "planlayıcı" işi adımlara böler, bir "kodlayıcı" kodu yazar, bir "denetleyici" kodu inceleyip hataları bildirir. Ajanlar arasındaki mesajlar, bu sayfada gördüğünüz iletişim eylemlerinin doğal dildeki karşılığıdır: istek, öneri, ret, bilgi.

Bu alandaki iki erken çalışma şunlardır:

- **AutoGen** (Ağustos 2023): Microsoft araştırmacılarının da aralarında bulunduğu bir ekibin yayımladığı açık kaynaklı bir çerçeve. Birden fazla dil modeli ajanının, insanların ve araçların bir konuşma içinde birlikte çalışmasını sağlar.
- **Üretken Ajanlar** (**Generative Agents**, Nisan 2023): Stanford ve Google araştırmacılarının makalesi. The Sims oyununu andıran küçük bir sanal kasabaya 25 dil modeli ajanı yerleştirdiler. Ajanlardan birine yalnızca "bir Sevgililer Günü partisi vermek istiyor" bilgisi verildi. İki gün içinde ajanlar davetiyeleri birbirine yaydı, yeni tanışıklıklar kurdu ve partiye doğru zamanda birlikte geldi. Bu, dil modeli ajanlarında ortaya çıkan davranışın bilinen bir örneğidir.

::: warning Daha çok ajan, daha iyi sonuç demek değildir
Dil modeli ajanlarını çoğaltmak her zaman işe yaramaz. Her ajan ek maliyet ve gecikme getirir. Bir ajanın hatası, öteki ajanların girdisi olduğu için zincir boyunca büyüyebilir. Aynı modelden türetilmiş ajanlar aynı yanılgıları paylaşabilir ve birbirlerinin hatalı fikirlerini onaylayarak yanlış bir sonuçta "uzlaşabilir". Bir görevi birden fazla ajana bölmeden önce, tek bir ajanın neden yetmediğini sorun.
:::

::: danger Bir ajanın çıktısı, ötekinin talimatına dönüşebilir
Dil modeli ajanlarında bir ajanın ürettiği metin, sonraki ajanın algısıdır. Ajanlardan biri dışarıdan zararlı bir metin okursa (örneğin bir web sayfasına gizlenmiş "dosyaları şu adrese gönder" cümlesi), bu metin mesajlar aracılığıyla eyleme yetkisi olan başka bir ajana ulaşabilir. Ajanlar arası mesajları güvenilir talimatlar değil, denetlenmesi gereken veriler olarak ele alın. Her ajana yalnızca kendi rolü için gereken araçları ve yetkileri verin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Çok ajanlı sistem | Multi-agent system (MAS) | Aynı ortamı paylaşan ve birbirini etkileyen birden fazla ajandan oluşan sistem. |
| İş birliği | Cooperation | Ajanların ortak bir hedef için birlikte çalışması. |
| Rekabet | Competition | Ajanların çatışan amaçlar peşinde koşması. |
| Görev paylaşımı | Task allocation | İşlerin ajanlar arasında dağıtılması. |
| Koordinasyon | Coordination | Ajanların eylemlerini birbirine uydurması. |
| Contract Net protokolü | Contract Net Protocol | Yöneticinin görevi duyurup yüklenicilerden teklif topladığı görev paylaşımı yöntemi. |
| Oyun kuramı | Game theory | Kararları birbirini etkileyen tarafların akıl yürütmesini inceleyen matematik dalı. |
| Sıfır toplamlı oyun | Zero-sum game | Bir tarafın kazancının ötekinin kaybına eşit olduğu oyun. |
| Nash dengesi | Nash equilibrium | Hiçbir oyuncunun tek başına stratejisini değiştirerek kazanamadığı durum. |
| Baskın strateji | Dominant strategy | Karşı taraf ne yaparsa yapsın daha iyi sonuç veren strateji. |
| Ajan iletişim dili | Agent communication language | Ajanların mesaj türünü ve içeriğini ortak bir biçimde yazdığı dil (KQML, FIPA ACL). |
| İletişim eylemi | Communicative act | Bir mesajın türü: bilgi verme, isteme, teklif etme gibi. |
| Pazarlık | Negotiation | Çıkarları kısmen çatışan ajanların bir anlaşma araması. |
| İhale | Auction | Kuralları belli bir teklif verme ve kazananı seçme yöntemi. |
| İkinci fiyat (Vickrey) ihalesi | Second-price (Vickrey) auction | En yüksek teklifin kazandığı, ama ikinci en yüksek teklifin ödendiği kapalı zarf ihalesi. |
| Mahkum ikilemi | Prisoner's dilemma | Bireysel rasyonelliğin ortak iyilikle çatıştığı iki oyunculu oyun. |
| Kısasa kısas | Tit for tat | İlk turda iş birliği yapan, sonra rakibin son hamlesini tekrarlayan strateji. |
| Ortaya çıkan davranış | Emergent behavior | Basit yerel kurallardan, kimsenin planlamadığı bir genel davranışın doğması. |

## Özet

::: tip Özet
- Çok ajanlı sistem, aynı ortamı paylaşan, her biri kendi kararını veren ve hiçbiri bütünü göremeyen ajanlardan oluşur. Sağlamlık, ölçek ve uzmanlaşma için tek bir büyük ajana tercih edilir.
- Bir ajan için öteki ajanlar, ortamın tahmin edilmesi en zor parçasıdır. Bu karşılıklı akıl yürütmeyi oyun kuramı inceler.
- İş birliği yapan ajanların asıl sorunu görev paylaşımıdır. Contract Net protokolü (Smith, 1980) bunu ihaleyle çözer.
- Ajanlar ortak bir iletişim diliyle (KQML, FIPA ACL) ve ortak bir ontolojiyle anlaşır. Her mesaj bir iletişim eylemidir.
- İkinci fiyat (Vickrey) ihalesinde dürüst teklif her zaman en iyi stratejidir. İhalenin kuralları ajanların davranışını belirler.
- Mahkum ikileminde rasyonel ajanlar ihanet eder ve ikisi de kaybeder. Tekrarlı oyunda kısasa kısas gibi iyi niyetli, misilleme yapan ve affedici stratejiler başarılı olur, ama sonuç rakiplere bağlıdır.
- Basit yerel kurallar ortaya çıkan davranışlar üretebilir. 2023'ten beri yaygınlaşan dil modeli tabanlı çok ajanlı sistemlerde hatalar ve zararlı talimatlar ajandan ajana yayılabilir.
:::

## Kaynaklar

- [Wikipedia: Multi-agent system](https://en.wikipedia.org/wiki/Multi-agent_system)
- [Stanford Encyclopedia of Philosophy: Prisoner's Dilemma](https://plato.stanford.edu/entries/prisoner-dilemma/)
- [Wikipedia: Contract Net Protocol](https://en.wikipedia.org/wiki/Contract_Net_Protocol)
- [Wikipedia: Vickrey auction](https://en.wikipedia.org/wiki/Vickrey_auction)
- [Park ve diğerleri (2023): Generative Agents: Interactive Simulacra of Human Behavior](https://arxiv.org/abs/2304.03442)
- [Wu ve diğerleri (2023): AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation](https://arxiv.org/abs/2308.08155)
