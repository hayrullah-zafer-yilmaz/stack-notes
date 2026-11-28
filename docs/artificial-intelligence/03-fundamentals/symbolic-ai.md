---
title: Sembolik yapay zeka (Symbolic AI)
description: Sembol ve sembol işleme kavramları, fiziksel sembol sistemi hipotezi, olgu ve kurallarla bilgi yazma, Python ile küçük bir kural örneği, LISP ve Prolog, sembolik yapay zekanın tarihçesi, güçlü ve zayıf yanları, bugünkü kullanım alanları ve istatistiksel ve bağlantıcı yaklaşımlarla ilişkisi.
---

# Sembolik yapay zeka (Symbolic AI)

Sembolik yapay zeka, zekayı **sembolleri kurallarla işlemek** olarak gören yaklaşımdır. Bilgi, insanın okuyabileceği semboller halinde yazılır: "Sokrates bir insandır", "Bütün insanlar ölümlüdür". Program bu sembolleri mantık kurallarıyla birleştirip yeni sonuçlar çıkarır: "Öyleyse Sokrates ölümlüdür". Yapay zekanın ilk otuz yılına bu yaklaşım hakim oldu. Bu sayfada sembolik yaklaşımın temel fikrini, nasıl çalıştığını, neden bir dönem bu kadar güçlü göründüğünü ve nerede tıkandığını göreceksiniz.

::: info Bu konuda
- Sembol nedir, sembol işlemek ne demektir?
- Fiziksel sembol sistemi hipotezi
- Bilgiyi olgular ve kurallarla yazmak; Python ile iki küçük örnek
- LISP ve Prolog: sembolik yapay zekanın dilleri
- 1956'dan 1980'lere kısa bir tarihçe
- Güçlü yanlar: açıklanabilirlik, kesinlik, az veriyle çalışma
- Zayıf yanlar: kırılganlık, bilgi edinme darboğazı, çerçeve problemi, sembol temellendirme
- Bugün sembolik yöntemlerin kullanıldığı yerler
- İstatistiksel ve bağlantıcı yaklaşımlarla ilişkisi
:::

## Sembol nedir?

Bu yaklaşımı anlamak için önce iki kavramı tanıyalım.

- **Sembol** (**symbol**): Bir şeyin yerine geçen işarettir. "Ankara" sözcüğü bir şehrin, "+" işareti toplamanın, trafik levhasındaki "P" harfi otoparkın yerine geçer. Sembolün kendisi yalnızca bir şekildir. Anlamı, onu kullananların üzerinde anlaştığı şeydir.
- **Sembol işleme** (**symbol manipulation**): Sembolleri belirli kurallara göre okumak, karşılaştırmak, birleştirmek ve yenilerini üretmektir. Bir öğrencinin `2x + 3 = 7` denkleminden `x = 2` sonucuna varması bunun en tanıdık örneğidir. Öğrenci her adımda bir kural uygular ("iki taraftan 3 çıkar", "iki tarafı 2'ye böl") ve sembolleri yeniden dizer.

Bilgisayar sembol işlemede çok iyidir: metinleri karşılaştırır, eşleştirir ve kopyalar. Sembolik yapay zekanın cesur iddiası, **zekanın da özünde bu tür bir işlem olduğudur**. Bir doktorun teşhis koyması, bir satranççının hamle seçmesi ya da bir avukatın yasayı yorumlaması, uygun sembollerin uygun kurallarla işlenmesi olarak modellenebilir.

Bu yüzden sembolik yaklaşıma **mantıkçı** (**logicist**) ya da **bilgi tabanlı** (**knowledge-based**) yaklaşım da denir. Filozof John Haugeland 1985'te yazdığı *Artificial Intelligence: The Very Idea* kitabında bu çizgiye **GOFAI** (**Good Old-Fashioned AI**, "eski güzel yapay zeka") adını verdi. Bu ad bugün de sembolik yaklaşımın gayriresmi adı olarak kullanılır.

::: tip Akılda tutun
Sembolik yapay zekada bilgi, insanın okuyabileceği sembollerle yazılır ve akıl yürütme bu sembollerin kurallarla işlenmesidir. Bilgisayar sembollerin "ne anlama geldiğini" bilmez; yalnızca kurallara göre işler.
:::

## Fiziksel sembol sistemi hipotezi

Sembolik yaklaşımın felsefi temelini Allen Newell ve Herbert A. Simon attı. İkisi 1975'te Turing Ödülü'nü aldı. Ödül konuşmalarını 1976'da *Communications of the ACM* dergisinde "Computer Science as Empirical Inquiry: Symbols and Search" başlığıyla yayımladılar. Makaledeki ünlü cümle şudur:

> "A physical symbol system has the necessary and sufficient means for general intelligent action."
>
> (Fiziksel bir sembol sistemi, genel zeki davranış için gerekli ve yeterli araçlara sahiptir.)

Cümledeki terimleri tek tek açalım:

- **Fiziksel sembol sistemi** (**physical symbol system**): Sembolleri gerçek bir ortamda (kağıtta, beyinde, bilgisayarın belleğinde) tutan ve onları kurallarla işleyen her sistemdir. Bilgisayar böyle bir sistemdir. Newell ve Simon'a göre insan beyni de öyledir.
- **Gerekli** (**necessary**): Zeki davranan her sistem, özünde bir sembol sistemidir. Sembol işlemeden zeka olmaz.
- **Yeterli** (**sufficient**): Yeterince büyük ve doğru kurulmuş bir sembol sistemi zeki davranabilir. Yani zeki bir makine yapmak için ek bir "sihirli malzeme" gerekmez.

Bu iddia, yapay zekanın ilk on yıllarındaki iyimserliğin kaynağıdır. Eğer hipotez doğruysa, zeki bir makine yapmak "yalnızca" doğru sembolleri ve doğru kuralları bulma işidir.

::: warning Hipotez kanıtlanmış bir gerçek değildir
Newell ve Simon bunu açıkça bir **hipotez** olarak sundu: deneylerle sınanması gereken bir varsayım. "Gerekli" kısmı bugün özellikle tartışmalıdır. Bir sonraki sayfalarda göreceğiniz istatistiksel ve bağlantıcı sistemler, açıkça yazılmış kurallar olmadan da görüntü tanıma ve dil gibi işlerde çok başarılıdır. Filozof Hubert Dreyfus gibi eleştirmenler, uzman insanların bilgisinin büyük kısmının kurala dökülemeyen sezgiye dayandığını savundu. Robotbilimci Rodney Brooks 1990'da "Elephants Don't Play Chess" makalesinde, birçok davranış için sembolik bir dünya modelinin gerekmediğini öne sürdü.
:::

::: tip Akılda tutun
Fiziksel sembol sistemi hipotezi "zeka, sembol işlemektir" der. Sembolik yapay zekanın bütün iyimserliği bu varsayıma dayanır; ama bu bir varsayımdır, kanıt değildir.
:::

## Bilgiyi olgular ve kurallarla yazmak

Sembolik bir sistem bilgiyi genellikle iki türde yazar:

- **Olgu** (**fact**): Dünya hakkında doğru kabul edilen tek bir ifadedir. `insan(sokrates)` "Sokrates bir insandır" demektir. Parantezin önündeki sözcüğe **yüklem** (**predicate**) denir; bir özelliği ya da ilişkiyi adlandırır.
- **Kural** (**rule**): "EĞER şu doğruysa İSE şu da doğrudur" biçiminde bir ifadedir. `EĞER insan(X) İSE ölümlü(X)` kuralındaki `X` bir **değişkendir** (**variable**); herhangi bir varlığın yerine geçebilir.

Olguların ve kuralların toplandığı yere **bilgi tabanı** (**knowledge base**) denir. Bilgi tabanından yeni olgular üretme işine **çıkarım** (**inference**) denir. Bilginin hangi biçimlerde yazılabileceği [Bilgi temsili](./knowledge-representation) konusunda, çıkarımın mantıksal temeli ise [Mantıksal akıl yürütme](./logical-reasoning) ve [Tümdengelimli akıl yürütme](./deductive-reasoning) konularında ayrıntılı anlatılır.

<AiSymbolicReasoningDiagram />

### İlk örnek: Sokrates ölümlü müdür?

Aşağıdaki kod üç olguyu ve tek bir kuralı Python ile yazıyor. Olguların her biri iki elemanlı bir **demettir** (**tuple**): ilk eleman yüklem, ikincisi varlıktır. Olgular bir **kümede** (**set**) tutuluyor; küme, aynı olgunun iki kez yazılmasını önler ve "bu olgu var mı?" sorusunu hızlı cevaplar.

```python
olgular = {
    ("insan", "sokrates"),
    ("insan", "hipatya"),
    ("kedi", "tekir"),
}

def olumluluk_kurali(olgular):
    yeni_olgular = set()
    for yuklem, varlik in olgular:      # her olguyu (yüklem, varlık) olarak aç
        if yuklem == "insan":           # EĞER insan(X)
            yeni_olgular.add(("ölümlü", varlik))  # İSE ölümlü(X)
    return yeni_olgular

turetilenler = olumluluk_kurali(olgular)
print(sorted(turetilenler))
# → [('ölümlü', 'hipatya'), ('ölümlü', 'sokrates')]
print(("ölümlü", "sokrates") in turetilenler)  # → True
print(("ölümlü", "tekir") in turetilenler)     # → False
```

Ne oldu? `olumluluk_kurali` fonksiyonu bütün olguları tek tek dolaştı. Yüklemi `"insan"` olan her olgu için kuralın `X` değişkenine o varlığın adını koydu ve `("ölümlü", varlik)` olgusunu üretti. Tekir bir kedi olduğu için kural ona uygulanmadı. Bilgi tabanında "kediler ölümlüdür" diye bir kural yok, bu yüzden sistem Tekir'in ölümlü olduğunu bilemez.

İki noktaya dikkat edin. Birincisi, program "insan" ya da "ölümlü" sözcüklerinin ne anlama geldiğini bilmiyor; yalnızca metinleri karşılaştırıyor. `"insan"` yerine `"q17"` yazsaydınız sonuç değişmezdi. İkincisi, sonuç **kesindir**: kural ya uygulanır ya uygulanmaz. "Büyük olasılıkla ölümlü" gibi bir ara cevap yoktur.

::: tip Akılda tutun
Bir olgu tek bir doğruyu, bir kural ise "EĞER … İSE …" biçiminde genel bir bilgiyi yazar. Çıkarım, kuraldaki değişkenlere bilinen adları koyarak yeni olgular üretir.
:::

### Değişkenli kurallar ve gerekçe tutmak

Gerçek kurallar çoğu zaman birden fazla olguyu birlikte ister. "X, Y'nin ebeveyniyse ve Y de Z'nin ebeveyniyse, X, Z'nin büyük ebeveynidir" kuralı iki olguyu aynı `Y` üzerinden bağlar. Aşağıdaki kod bu kuralı uygular ve her sonucun yanına **gerekçesini** de yazar:

```python
olgular = {
    ("ebeveyn", "ayşe", "ali"),
    ("ebeveyn", "ali", "zeynep"),
    ("ebeveyn", "ali", "can"),
}

def buyuk_ebeveyn_kurali(olgular):
    sonuclar = []
    for (yuklem1, x, y1) in olgular:          # birinci olgu: ebeveyn(X, Y)
        for (yuklem2, y2, z) in olgular:      # ikinci olgu: ebeveyn(Y, Z)
            if yuklem1 == yuklem2 == "ebeveyn" and y1 == y2:   # iki Y aynı mı?
                gerekce = f"ebeveyn({x}, {y1}) ve ebeveyn({y1}, {z})"
                sonuclar.append((("büyük_ebeveyn", x, z), gerekce))
    return sorted(sonuclar)

for olgu, gerekce in buyuk_ebeveyn_kurali(olgular):
    print(olgu, "çünkü", gerekce)
# → ('büyük_ebeveyn', 'ayşe', 'can') çünkü ebeveyn(ayşe, ali) ve ebeveyn(ali, can)
# → ('büyük_ebeveyn', 'ayşe', 'zeynep') çünkü ebeveyn(ayşe, ali) ve ebeveyn(ali, zeynep)
```

İç içe iki döngü, olguları ikişer ikişer karşılaştırıyor. Birinci olgunun ikinci elemanı (`y1`) ile ikinci olgunun ilk elemanı (`y2`) aynıysa, ortada bir zincir var demektir: Ayşe → Ali → Zeynep. Kuralın değişkenlerini olgulardaki adlarla eşleştirme işine **birleştirme** (**unification**) denir. Burada en basit halini, iki adın eşit olup olmadığına bakarak yaptık.

Her sonucun yanında hangi olgulardan geldiği yazıyor. Bu, sembolik yapay zekanın en değerli özelliğidir: sistem yalnızca cevap vermez, cevabının **nedenini** de gösterebilir. Uzman sistemlerdeki "nasıl bu sonuca vardın?" özelliği bu fikre dayanır; ayrıntısı [Uzman sistemler](./expert-systems) konusundadır.

Gerçek sistemlerde kurallar birbirini besler: bir kuralın ürettiği olgu, başka bir kuralın koşulunu sağlar. Bu zincirleme işini yapan bileşene **çıkarım motoru** (**inference engine**) denir. Olgulardan sonuca doğru ilerleyen **ileri zincirleme** (**forward chaining**) ve hedeften olgulara doğru geriye giden **geri zincirleme** (**backward chaining**) [Çıkarım motorları](./inference-engines) konusunda Python koduyla anlatılır.

::: tip Akılda tutun
Sembolik bir sistem her sonucun hangi olgu ve kurallardan geldiğini kaydedebilir. Bu iz, sistemin kendi kararını açıklamasını sağlar.
:::

## Sembolik yapay zekanın dilleri: LISP ve Prolog

Sembol işlemek için özel programlama dilleri geliştirildi. İkisi yapay zeka tarihinde özellikle önemlidir.

- **LISP** (**LISt Processing**): John McCarthy 1958'de tasarladı. Programlar ve veriler aynı yapıyla, iç içe listelerle yazılır. Bu sayede bir LISP programı başka bir programı (ya da kendini) veri gibi okuyup değiştirebilir. LISP, FORTRAN'dan sonra bugün hala kullanılan en eski üst düzey dil olarak anılır ve onlarca yıl yapay zeka araştırmalarının ana dili oldu.
- **Prolog** (**PROgrammation en LOGique**): Alain Colmerauer ve Philippe Roussel 1972'de Marsilya'da geliştirdi. Robert Kowalski'nin mantık programlama (**logic programming**) fikrine dayanır. Prolog'da "nasıl hesaplanacağını" değil, "neyin doğru olduğunu" yazarsınız; cevabı dilin kendi çıkarım mekanizması bulur.

Yukarıdaki büyük ebeveyn örneği Prolog'da üç satırdır:

```prolog
ebeveyn(ayse, ali).
ebeveyn(ali, zeynep).
buyuk_ebeveyn(X, Z) :- ebeveyn(X, Y), ebeveyn(Y, Z).
```

İlk iki satır olgudur. Üçüncü satır bir kuraldır: `:-` işareti "eğer" diye okunur, virgül ise "ve" demektir. Bu programa `?- buyuk_ebeveyn(ayse, zeynep).` sorusunu sorduğunuzda Prolog kuralı geriye doğru izler ve cevabın doğru olduğunu bulur. Python'da iç içe döngülerle yaptığımız eşleştirmeyi Prolog kendisi yapar.

::: tip Akılda tutun
LISP sembolleri ve listeleri kolayca işlemek için, Prolog ise bilgiyi mantık kuralları olarak yazıp soru sormak için tasarlandı. İkisi de sembolik yapay zekanın "bilgi + çıkarım" fikrini doğrudan dile taşır.
:::

## Kısa bir tarihçe

Sembolik yapay zekanın gelişimi, yapay zekanın kendi tarihinin ilk yarısıyla neredeyse aynıdır. Ayrıntılı kronoloji [Yapay zekanın tarihçesi](./history) konusunda, yaklaşımlar arasındaki geçişler ise [Yapay zekanın evrimi](./evolution) konusunda anlatılır. Burada yalnızca sembolik çizgiyi izliyoruz.

<AiSymbolicTimelineDiagram />

- **Logic Theorist (1955–1956):** Allen Newell, Herbert Simon ve Cliff Shaw'un yazdığı bu program, Whitehead ve Russell'ın *Principia Mathematica* kitabındaki mantık teoremlerinden 38'ini kanıtladı. 1956 Dartmouth toplantısında tanıtıldı ve çoğu zaman ilk yapay zeka programı sayılır.
- **General Problem Solver (GPS):** Aynı ekip, Logic Theorist'teki fikri genelleştirerek her türlü problemi çözmeyi amaçlayan bir program yazdı. GPS, hedef ile mevcut durum arasındaki farkı adım adım azaltan **araç-amaç analizi** (**means–ends analysis**) yöntemini kullandı. Bu yöntem [Yapay zeka ile problem çözme](./problem-solving) konusunda anlatılır.
- **SHRDLU (1968–1970):** Terry Winograd'ın MIT'de yazdığı program, renkli bloklardan oluşan küçük bir sanal dünyada İngilizce komutları anlayıp uyguluyordu ("Kırmızı bloğu mavi piramidin yanına koy"). Dar bir dünyada etkileyiciydi, ama bu başarı gerçek dünyaya taşınamadı.
- **Uzman sistemler (1970'ler ve 1980'ler):** Bir alandaki uzmanın bilgisini yüzlerce kurala döken sistemler, sembolik yaklaşımın ticari zirvesi oldu. DEC firmasında 1980'de kullanılmaya başlanan XCON bunların en bilinenidir. Bkz. [Uzman sistemler](./expert-systems).
- **Cyc (1984):** Doug Lenat'ın 1984'te başlattığı proje, insanların "herkesin bildiği" sağduyu bilgisini elle, kavram kavram bir bilgi tabanına yazmayı amaçladı. Projenin onlarca yıl sürmesi, sağduyuyu elle yazmanın ne kadar zor olduğunu gösterdi.

1980'lerin sonunda uzman sistemlerin bakım maliyetleri ve sınırlılıkları belirginleşti; yapay zeka ikinci bir durgunluk dönemine, ikinci **yapay zeka kışına** (**AI winter**) girdi. Ardından ağırlık, veriden öğrenen [istatistiksel](./statistical-ai) ve [bağlantıcı](./connectionist-ai) yöntemlere kaydı.

## Güçlü yanları

Sembolik yaklaşım bugün "eski" diye anılsa da, bazı özellikleri hala rakipsizdir.

### Açıklanabilirlik

Kurallar insan diliyle yazıldığı için, sistemin bir kararı neden verdiğini adım adım izleyebilirsiniz. Bir kredi başvurusunu reddeden sembolik bir sistem "gelir/borç oranı kural K12'deki sınırın altında" diyebilir. Bu özellik, kararların hesabının sorulabildiği alanlarda (sağlık, hukuk, bankacılık) çok değerlidir. Açıklanabilirlik konusunun bütünü [Açıklanabilir yapay zeka](./explainable-ai) sayfasındadır.

### Kesinlik ve doğrulanabilirlik

Bir kural doğruysa ve koşulları sağlanıyorsa, sonuç da doğrudur. Bu yüzden sembolik yöntemler, hatanın kabul edilemediği yerlerde kullanılır: bir uçuş yazılımının belirli bir hataya düşmeyeceğini matematiksel olarak kanıtlamak ya da bir mikroişlemci tasarımını doğrulamak gibi.

### Az veriyle çalışma

Sembolik bir sistem öğrenmek için binlerce örneğe ihtiyaç duymaz. Bir uzman kuralı bir kez yazar, sistem onu hemen uygular. Vergi kanunu gibi zaten kurallar halinde var olan bilgiyi koda dökmek, aynı davranışı örneklerden öğretmeye çalışmaktan çok daha kolaydır.

### Kolay düzeltme

Sistem yanlış bir sonuç verirse hangi kuralın sorumlu olduğunu bulup yalnızca onu düzeltebilirsiniz. Bağlantıcı bir ağda bunun karşılığı yoktur; orada bilgi milyonlarca sayıya dağılmıştır.

::: tip Akılda tutun
Sembolik yaklaşımın gücü şeffaflıktır: kurallar okunabilir, kararlar izlenebilir, hatalar tek tek düzeltilebilir.
:::

## Zayıf yanları

Sembolik yapay zekanın tıkandığı yerler, sonraki yaklaşımların neden ortaya çıktığını da açıklar.

### Kırılganlık

Sembolik bir sistem yalnızca kendisine yazılanı bilir. Bilgi tabanının sınırının bir adım dışına çıkıldığında, insanın "elbette" diyeceği bir sonucu bile çıkaramaz. Buna **kırılganlık** (**brittleness**) denir. Aşağıdaki örnekte bilgi tabanı "Elif, Zeynep'in annesidir" olgusunu biliyor; ama büyük ebeveyn kuralı yalnızca `ebeveyn` yüklemini tanıyor:

```python
olgular = {
    ("ebeveyn", "ayşe", "elif"),
    ("anne", "elif", "zeynep"),
}

def buyuk_ebeveyn_kurali(olgular):
    sonuclar = set()
    for (yuklem1, x, y1) in olgular:
        for (yuklem2, y2, z) in olgular:
            if yuklem1 == yuklem2 == "ebeveyn" and y1 == y2:
                sonuclar.add(("büyük_ebeveyn", x, z))
    return sonuclar

print(buyuk_ebeveyn_kurali(olgular))  # → set()

def anne_kurali(olgular):              # EĞER anne(X, Y) İSE ebeveyn(X, Y)
    return {("ebeveyn", x, y) for (yuklem, x, y) in olgular if yuklem == "anne"}

olgular = olgular | anne_kurali(olgular)
print(buyuk_ebeveyn_kurali(olgular))  # → {('büyük_ebeveyn', 'ayşe', 'zeynep')}
```

İlk çağrı boş küme (`set()`) döndürdü: sistem, Ayşe'nin Zeynep'in büyük ebeveyni olduğunu göremedi. Çünkü bir insan için apaçık olan "anne, bir tür ebeveyndir" bilgisi hiçbir yere yazılmamıştı. `anne_kurali` bu bilgiyi ekleyince sonuç geldi. Gerçek bir sistemde bu tür eksiklikler binlercedir ve hangilerinin eksik olduğunu önceden bilmek neredeyse imkansızdır.

::: warning "Sistem bir şey bulamadıysa yanlıştır" sanmayın
Sembolik bir sistemin bir sonuç üretmemesi, o sonucun yanlış olduğunu göstermez; çoğu zaman yalnızca gerekli bilginin yazılmadığını gösterir. Prolog gibi sistemler kanıtlayamadıkları şeyi "yanlış" kabul eder. Bu varsayıma **kapalı dünya varsayımı** (**closed-world assumption**) denir. Bilgi tabanı eksikse, sistem kendinden emin bir şekilde yanlış cevap verebilir.
:::

### Bilgi edinme darboğazı

Kurallar bir yerden gelmelidir. Uzmanlar bilgilerinin büyük kısmını kurala dökemez; "deneyimle biliyorum" derler. Bir uzmanın bilgisini görüşmelerle kurallara çevirmek aylar, hatta yıllar sürer. Bu soruna **bilgi edinme darboğazı** (**knowledge acquisition bottleneck**) denir ve uzman sistemlerin yükselişini durduran başlıca nedenlerden biridir. Ayrıntısı [Uzman sistemler](./expert-systems) konusundadır.

### Sağduyu ve çerçeve problemi

İnsanlar dünyayla ilgili sayısız şeyi farkında olmadan bilir: su ıslatır, ip itilemez, bir bardağı boyamak onun yerini değiştirmez. Sembolik bir sistemde bunların her biri ayrıca yazılmalıdır.

John McCarthy ve Patrick Hayes 1969'da bu zorluğun özel bir halini tanımladı: **çerçeve problemi** (**frame problem**). Bir eylemi mantıkla tanımlarken yalnızca neyin değiştiğini yazmak yetmez; **neyin değişmediğini** de yazmanız gerekir. "Bir nesneyi boyamak rengini değiştirir" kuralı, nesnenin yerinin aynı kaldığını söylemez. Bunu söyleyen ek kurallar yazılmazsa sistem, boyamadan sonra nesnenin nerede olduğunu bilemez. Gerçek dünyada her eylem için değişmeyen şeylerin listesi neredeyse sonsuzdur.

### Belirsizlik

Klasik mantıkta bir ifade ya doğrudur ya yanlış. Oysa gerçek dünyada bilgilerimizin çoğu belirsizdir: "Ateşi var, büyük olasılıkla grip." Saf sembolik sistemler "büyük olasılıkla"yı doğal biçimde ifade edemez. Uzman sistemler bunun için kesinlik katsayıları gibi ek çözümler geliştirdi; ama belirsizliği asıl ciddiye alan, [istatistiksel yapay zeka](./statistical-ai) oldu.

### Sembol temellendirme problemi

Psikolog Stevan Harnad 1990'da şu soruyu sordu: Bir sistemdeki semboller anlamını nereden alır? Dilini bilmediğiniz bir sözlükte bir kelimeye baktığınızı düşünün. Tanımda yine bilmediğiniz kelimeler vardır; onlara bakarsınız, onların tanımında da bilmediğiniz kelimeler çıkar. Hiçbir zaman anlama ulaşamazsınız. Harnad'a göre sembolik bir sistem de böyledir: `"insan"` sembolü yalnızca başka sembollerle bağlantılıdır, dünyadaki gerçek insanlarla değil. Buna **sembol temellendirme problemi** (**symbol grounding problem**) denir. Bu soru, John Searle'ün "Çin Odası" düşünce deneyiyle yakından ilişkilidir; o tartışma [Genel yapay zeka](./general-ai) konusunda anlatılır.

### Birleşimsel patlama

Sembolik problem çözme çoğu zaman olasılıklar arasında arama yapmak demektir. Her adımda birkaç seçenek varsa, adım sayısı arttıkça olasılıkların sayısı üstel olarak büyür. Satrançta yalnızca ilk birkaç hamlenin olası devamları bile milyonlarcadır. Bu soruna **birleşimsel patlama** (**combinatorial explosion**) denir; nasıl ele alındığı [Durum uzayı araması](./state-space-search) ve [Sezgisel arama](./heuristic-search) konularında anlatılır.

::: tip Akılda tutun
Sembolik sistemler yalnızca kendilerine açıkça yazılanı bilir. Sağduyu, belirsizlik ve sembollerin gerçek dünyaya bağlanması, kurallarla çözülmesi en zor sorunlardır.
:::

## Bugün sembolik yapay zeka nerede?

"Sembolik yapay zeka öldü" sözü sık duyulur, ama doğru değildir. Sembolik yöntemler, adını pek anmadığımız birçok yerde hala çalışır:

- **Kural motorları:** Bankalar, sigorta şirketleri ve e-ticaret siteleri iş kurallarını ("sepet 500 TL'yi geçerse kargo ücretsiz") kural motorlarında tutar. Bkz. [Kural tabanlı sistemler](./rule-based-systems).
- **Bilgi grafları:** Arama motorlarının bir kişi ya da şehir hakkında gösterdiği bilgi kutuları, varlıkları ve aralarındaki ilişkileri tutan graflardan beslenir. Bkz. [Bilgi grafları](./knowledge-graphs) ve [Ontolojiler](./ontologies).
- **Planlama ve kısıt çözme:** Lojistik rotaları, ders programları ve fabrika çizelgeleri sembolik arama ve kısıt çözme yöntemleriyle hazırlanır. Bkz. [Planlama sistemleri](./planning-systems) ve [Kısıt sağlama problemleri](./constraint-satisfaction).
- **Biçimsel doğrulama:** Donanım tasarımlarının ve kritik yazılımların doğruluğu, mantıksal kanıt araçlarıyla denetlenir.

Ayrıca araştırmacılar, sembolik yöntemlerin açıklanabilirliğini sinir ağlarının öğrenme gücüyle birleştirmeye çalışıyor. Bu alana **nöro-sembolik yapay zeka** (**neuro-symbolic AI**) denir. 2016'da Go şampiyonu Lee Sedol'u yenen DeepMind'ın AlphaGo programı bu birleşime iyi bir örnektir: hamleleri değerlendiren sinir ağlarını, olasılık ağacında sistemli arama yapan Monte Carlo ağaç araması (**Monte Carlo tree search**) ile birlikte kullandı.

::: warning "Eski" demek "işe yaramaz" demek değildir
Sembolik yapay zekanın yerini tamamen başka bir yaklaşımın aldığını düşünmek yaygın bir yanılgıdır. Kuralların bilindiği, hataların kabul edilemediği ve kararların açıklanması gereken işlerde sembolik yöntemler bugün de ilk tercihtir.
:::

## Diğer iki yaklaşımla ilişkisi

Yapay zekada zekayı makinede kurmanın üç büyük yolu vardır. Bu sayfada ilkini gördünüz. Diğer ikisi sonraki iki konudur: [İstatistiksel yapay zeka](./statistical-ai) ve [Bağlantıcı yapay zeka](./connectionist-ai). Üçünü ayıran temel soru şudur: **Bilgi nerede durur ve nereden gelir?**

<AiThreeApproachesDiagram />

- **İstatistiksel yaklaşımla ilişkisi:** Sembolik sistemlerde bir ifade ya doğrudur ya yanlış. İstatistiksel yaklaşım ise her ifadeye bir olasılık verir ("bu e-posta %97 olasılıkla spam") ve bu olasılıkları elle yazmak yerine veriden sayar. İki yaklaşım birbirine sanıldığından yakındır: Bayes ağları, değişkenleri hala okunabilir semboller olarak tutar; yalnızca aralarındaki ilişkileri kesin kurallar yerine olasılıklarla yazar.
- **Bağlantıcı yaklaşımla ilişkisi:** Sembolik sistemde bilgi okunabilir kurallardadır; bağlantıcı sistemde ise binlerce, hatta milyarlarca sayıya (bağlantı ağırlıklarına) dağılmıştır. Biri açıklanabilir ama elle yazılır; diğeri veriden öğrenir ama içi zor okunur. 1980'lerin sonunda iki kamp arasında sert bir tartışma yaşandı. Bugünkü eğilim ise nöro-sembolik sistemlerde olduğu gibi ikisini birleştirmektir.

::: tip Akılda tutun
Sembolik yaklaşım bilgiyi okunabilir kurallarda tutar ve elle yazar. İstatistiksel yaklaşım bu kesinliği olasılıkla yumuşatır, bağlantıcı yaklaşım ise kuralları hiç yazmadan veriden öğrenmeye çalışır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sembol | Symbol | Bir şeyin yerine geçen işaret; anlamı kullananların üzerinde anlaştığı şeydir. |
| Sembol işleme | Symbol manipulation | Sembolleri kurallarla okumak, birleştirmek ve yenilerini üretmek. |
| Fiziksel sembol sistemi hipotezi | Physical symbol system hypothesis | Newell ve Simon'un 1976'daki iddiası: sembol sistemi, zeki davranış için gerekli ve yeterlidir. |
| GOFAI | Good Old-Fashioned AI | Haugeland'ın 1985'te sembolik yaklaşıma verdiği gayriresmi ad. |
| Olgu | Fact | Bilgi tabanında doğru kabul edilen tek bir ifade: `insan(sokrates)`. |
| Kural | Rule | "EĞER … İSE …" biçiminde genel bir bilgi. |
| Yüklem | Predicate | Bir özelliği ya da ilişkiyi adlandıran sözcük: `insan`, `ebeveyn`. |
| Bilgi tabanı | Knowledge base | Olguların ve kuralların toplandığı yer. |
| Çıkarım | Inference | Bilgi tabanından yeni olgular üretme işi. |
| Birleştirme | Unification | Kuraldaki değişkenleri olgulardaki değerlerle eşleştirme. |
| Kırılganlık | Brittleness | Bilgi tabanının sınırı dışında sistemin aniden başarısız olması. |
| Kapalı dünya varsayımı | Closed-world assumption | Kanıtlanamayan her şeyi yanlış saymak. |
| Çerçeve problemi | Frame problem | Bir eylemin neleri değiştirmediğini mantıkla yazmanın zorluğu. |
| Sembol temellendirme problemi | Symbol grounding problem | Sembollerin anlamını gerçek dünyadan nasıl aldığı sorusu. |
| Nöro-sembolik yapay zeka | Neuro-symbolic AI | Sinir ağlarını sembolik akıl yürütmeyle birleştiren yaklaşım. |

## Özet

::: tip Özet
- Sembolik yapay zeka, bilgiyi okunabilir sembollerle yazar ve zekayı bu sembollerin kurallarla işlenmesi olarak modeller.
- Newell ve Simon'un 1976'da yayımlanan fiziksel sembol sistemi hipotezi, sembol işlemenin zeka için gerekli ve yeterli olduğunu öne sürer; bu bir varsayımdır.
- Bilgi, olgular ve "EĞER … İSE …" kuralları olarak bir bilgi tabanında tutulur; çıkarım bu kurallardan yeni olgular üretir.
- LISP (1958) ve Prolog (1972), sembolik yapay zekanın en önemli dilleridir.
- Güçlü yanları: açıklanabilirlik, kesinlik, az veriyle çalışma ve kolay düzeltme.
- Zayıf yanları: kırılganlık, bilgi edinme darboğazı, sağduyu ve çerçeve problemi, belirsizlik ve sembol temellendirme.
- Kural motorları, bilgi grafları, planlama ve biçimsel doğrulamada bugün de kullanılır; nöro-sembolik çalışmalar onu sinir ağlarıyla birleştirir.
- İstatistiksel yaklaşım kesin kuralların yerine olasılığı, bağlantıcı yaklaşım ise elle yazılmış kuralların yerine veriden öğrenilen ağırlıkları koyar.
:::

## Kaynaklar

- [Wikipedia: Symbolic artificial intelligence](https://en.wikipedia.org/wiki/Symbolic_artificial_intelligence)
- [Wikipedia: Physical symbol system](https://en.wikipedia.org/wiki/Physical_symbol_system)
- [Stanford Encyclopedia of Philosophy: Artificial Intelligence](https://plato.stanford.edu/entries/artificial-intelligence/)
- [Stanford Encyclopedia of Philosophy: The Frame Problem](https://plato.stanford.edu/entries/frame-problem/)
- [Wikipedia: Symbol grounding problem](https://en.wikipedia.org/wiki/Symbol_grounding_problem)
