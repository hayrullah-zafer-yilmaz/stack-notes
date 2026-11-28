---
title: Logit değerleri (Logits)
description: Logitin tanımı, sayarak çalışan modelde log sayımlar olarak logitler, gizli vektörden nokta çarpımla logit üreten çıkış katmanı, GPT-2'deki boyutlar, logitlerde yalnızca farkların önemli olması, istatistikteki logit ve log-odds, sıcaklık, top-k, cezalar ve logit_bias gibi ayarların logitleri değiştirmesi, maskeleme ve logitlerin sızdırabileceği bilgiler.
---

# Logit değerleri (Logits)

Bir LLM sıradaki token için olasılık vermeden önce, sözlüğündeki her token'a ham bir puan verir. Bu puanlara **logit** denir. Logitler eksi de olabilen, toplamı herhangi bir şey çıkabilen sayılardır; olasılığa ancak bir sonraki adımda, softmax ile çevrilirler. Bu sayfada logitlerin ne olduğunu, modelin son katmanında nasıl hesaplandığını, nasıl okunduğunu ve sıcaklıktan JSON kısıtlarına kadar pek çok üretim ayarının neden doğrudan logitler üzerinde çalıştığını göreceksiniz.

::: info Bu konuda
- Logit nedir, olasılıktan farkı ne?
- Sayarak çalışan bir modelde logitler: log sayımlar
- Logitler nereden gelir? Gizli vektör, çıkış katmanı ve nokta çarpım
- Logitlerde yalnızca farklar önemlidir
- İstatistikteki logit: log-odds
- Logitlerle oynamak: sıcaklık, top-k, cezalar, `logit_bias` ve maskeleme
- Logitler ve log olasılıklar ne kadar bilgi sızdırır?
:::

## Logit nedir?

Bir LLM, bir metnin devamında gelecek token'ı tahmin eder. Token, modelin işlediği metin parçasıdır; çoğu zaman bir kelime ya da kelime parçası. Modelin tanıdığı bütün token'ların listesine **sözlük** (**vocabulary**) denir. Bu kavramlar [Sonraki token tahmini](./next-token-prediction) konusunda tanıtıldı.

Model her adımda iki iş yapar:

1. Sözlükteki her token için bir **puan** hesaplar. Bu puanlara **logit** (**logits**) denir.
2. Bu puanları, **softmax** adı verilen bir fonksiyonla olasılıklara çevirir.

Logit, bir yarışmada jürinin verdiği ham puana benzer. Puanlar 7,5, 3 ya da −2 olabilir; toplamları bir anlam taşımaz. Ama hangi yarışmacının öne çıktığını gösterirler. Olasılık ise bu puanlardan hesaplanan "kazanma şansı"dır: 0 ile 1 arasındadır ve bütün yarışmacılar için toplamı 1'dir.

PyTorch kütüphanesinin belgeleri, bir sınıflandırma kaybının girdisini tam bu şekilde tarif eder: her sınıf için normalize edilmemiş logitler; bunların pozitif olması ya da toplamlarının 1 olması gerekmez.

Logitin üç özelliği vardır:

- Her token için tam olarak bir logit vardır. Sözlükte 50.257 token varsa, her adımda 50.257 logit üretilir.
- Logit herhangi bir gerçel sayı olabilir: büyük, küçük, sıfır ya da eksi.
- Logit ne kadar büyükse, o token'ın olasılığı da o kadar büyük olur. Sıralama softmax'tan sonra korunur.

Softmax, her logitin e üzerisini alır ve sonuçları toplamlarına böler. Böylece her değer pozitif olur ve toplam 1'e eşitlenir. Bu fonksiyon [Softmax olasılıkları](./softmax) konusunda ayrıntılı anlatılıyor. Bu sayfada onu hazır bir araç olarak kullanacağız.

::: tip Akılda tutun
Logit, modelin her token'a verdiği ham puandır. Olasılık değildir: eksi olabilir, toplamı 1 değildir. Olasılığa softmax ile çevrilir ve büyük logit büyük olasılık demektir.
:::

## Sayarak çalışan bir modelde logitler

[Sonraki token tahmini](./next-token-prediction) konusundaki küçük modeli hatırlayın. Model sekiz kısa Türkçe cümleden, her token çiftinin kaç kez yan yana geldiğini sayar ve yalnızca bir önceki token'a bakar. Bu tür modele **bigram modeli** denir. Metinde "kedi"den sonra 3 kez "süt", 2 kez "uyudu", 1 kez "mama" gelmişti.

Bu modelin logitleri nedir? Sayımların doğal logaritmasını almak yeterlidir. Hiç görülmemiş token'lar için logaritma tanımsızdır; onlara eksi sonsuz (`-math.inf`) verelim. Sonra softmax'ın gerçekten sayım oranlarını geri verip vermediğine bakalım:

```python
import math
from collections import Counter, defaultdict

cumleler = [
    "kedi süt içti .", "kedi süt istedi .", "küçük kedi süt içti .",
    "kedi uyudu .", "yaşlı kedi uyudu .", "kedi mama yedi .",
    "köpek su içti .", "köpek kemik yedi .",
]

sayimlar = defaultdict(Counter)
for cumle in cumleler:
    t = cumle.split()
    for onceki, sonraki in zip(t, t[1:]):
        sayimlar[onceki][sonraki] += 1

sozluk = sorted({t for c in cumleler for t in c.split()})

def softmax(logitler):
    en_buyuk = max(logitler.values())
    usler = {t: math.exp(z - en_buyuk) for t, z in logitler.items()}
    toplam = sum(usler.values())
    return {t: u / toplam for t, u in usler.items()}

logitler = {}
for t in sozluk:
    sayi = sayimlar["kedi"][t]
    logitler[t] = math.log(sayi) if sayi > 0 else -math.inf

olasiliklar = softmax(logitler)
for t in ["süt", "uyudu", "mama", "su"]:
    print(f"{t:6} logit = {logitler[t]:7.3f}   olasılık = {olasiliklar[t]:.3f}")
```

```text
süt    logit =   1.099   olasılık = 0.500
uyudu  logit =   0.693   olasılık = 0.333
mama   logit =   0.000   olasılık = 0.167
su     logit =    -inf   olasılık = 0.000
```

`softmax` fonksiyonundaki `z - en_buyuk` çıkarması, büyük sayılarda taşmayı önleyen bir güvenlik adımıdır; sonucu değiştirmez ve [Softmax olasılıkları](./softmax) konusunda açıklanıyor.

Çıktıdan üç ders çıkıyor:

- **Logaritma ve e üzeri birbirini götürür.** Softmax, logitlerin e üzerisini alır: e^ln(3) = 3, e^ln(2) = 2, e^ln(1) = 1. Sonra toplama (6) böler ve sayım oranları geri gelir: 0,5, 0,333, 0,167. Yani log sayımlar, bu model için kusursuz logitlerdir.
- **Logiti 0 olan token'ın olasılığı 0 değildir.** "mama" token'ının logiti 0 ama olasılığı 0,167'dir. Logitte 0'ın özel bir anlamı yoktur; yalnızca öteki logitlere göre konumu önemlidir.
- **Eksi sonsuz, tam 0 olasılık verir.** e^(−∞) = 0 olduğu için "su" hiç seçilemez. Bu özellik, aşağıda bir token'ı yasaklamak için kullanılacak.

::: warning Logit olasılık değildir
Logitlere bakıp "bu token'ın puanı 1,1, demek ki olasılığı yüksek" demek yanıltıcıdır. Aynı 1,1 logit, öteki token'ların logitleri 5 civarındaysa çok düşük, hepsi −3 civarındaysa çok yüksek bir olasılık demektir. Bir logit ancak aynı adımdaki öteki logitlerle birlikte okunabilir. Olasılığı görmek istiyorsanız softmax uygulayın ya da API'nin döndürdüğü log olasılıklara bakın ([Token olasılığı](./token-probability)).
:::

## Logitler nereden gelir?

Gerçek bir LLM logitleri saymayla değil, bir hesapla üretir. Bu hesabın son adımı şaşırtıcı derecede basittir.

Model, bağlamdaki token'ları art arda katmanlardan geçirir. Katman, girdiyi işleyip bir sonraki basamağa aktaran hesap birimidir ([Model katmanları](./model-layers)). Son katmanın çıkışında, bağlamın "sıradaki token için önemli olan özeti" bir sayı listesi olarak durur. Bu listeye **gizli vektör** (**hidden vector**), uzunluğuna da **gizli boyut** (**hidden dimension**) denir ([Gizli boyut](./hidden-dimensions)). Vektör, sırası önemli olan bir sayı listesidir.

Sonra modelin **çıkış katmanı** (**output layer**, LLM'lerde sık sık **LM head** de denir) devreye girer. Çıkış katmanında sözlükteki her token için öğrenilmiş bir vektör vardır. Bir token'ın logiti, gizli vektör ile o token'ın vektörünün **nokta çarpımıdır** (**dot product**): iki listenin aynı sıradaki sayılarını çarpıp sonuçları toplamak.

Nokta çarpımı bir eşleştirme puanı gibi düşünebilirsiniz. Bir kitapçının, sizin zevklerinizi "macera sever, romantizm sevmez, tarih sever" diye üç sayıyla not ettiğini düşünün. Her kitabın da aynı üç ölçekte bir profili var. Her ölçekte sizin puanınızla kitabın puanını çarpıp toplarsanız, zevkinize uyan kitaplar yüksek, uymayanlar düşük ya da eksi puan alır. Çıkış katmanı aynı işi yapar: gizli vektör "bağlamın neye ihtiyacı olduğunu", token vektörleri "her token'ın ne sunduğunu" tutar.

Üç sayılık bir gizli vektör ve beş token'la küçük bir örnek yapalım. Sayılar örnek olarak seçilmiştir; gerçek bir modelden alınmamıştır:

```python
gizli = [0.8, -0.2, 0.5]                  # modelin "kedi" sonrasındaki iç durumu

cikis_vektorleri = {                      # her token için öğrenilmiş bir vektör
    "süt":   [1.5, -0.5, 1.6],
    "uyudu": [1.0, -1.0, 1.2],
    "mama":  [0.6, -0.5, 0.6],
    "su":    [-0.3, 0.4, 0.2],
    "kemik": [-0.9, 0.5, -0.4],
}

def nokta_carpim(a, b):
    return sum(x * y for x, y in zip(a, b))

logitler = {t: round(nokta_carpim(gizli, v), 2) for t, v in cikis_vektorleri.items()}
print(logitler)
# → {'süt': 2.1, 'uyudu': 1.6, 'mama': 0.88, 'su': -0.22, 'kemik': -1.02}
```

"süt" için hesap şöyledir: 0,8 × 1,5 + (−0,2) × (−0,5) + 0,5 × 1,6 = 1,2 + 0,1 + 0,8 = 2,1. Gizli vektörle aynı yönde olan token vektörleri yüksek, ters yönde olanlar eksi logit aldı. Bu beş logit, bu bölümdeki öteki sayfalarda da kullanılıyor: [Softmax olasılıkları](./softmax) konusunda bunları olasılığa çevireceğiz.

Gerçek ölçekte aynı hesap çok büyür. En küçük GPT-2 modelinde gizli boyut 768, sözlük 50.257 token'dır. Yani çıkış katmanında 768 × 50.257 = 38.597.376 ağırlık vardır ve model her token ürettiğinde 50.257 ayrı nokta çarpım hesaplar. Bu hesapların hepsini birden yapmaya **matris çarpımı** (**matrix multiplication**) denir; tablo halinde dizilmiş sayıların toplu çarpımıdır ve ilerideki bir bölümde anlatılacak.

Transformer makalesi bir tasarruf yöntemini de anlatır: çıkış katmanındaki bu ağırlık tablosu, girişte token'ları vektörlere çeviren **gömme** (**embedding**) tablosuyla paylaşılabilir. Böylece aynı token vektörü hem girişte "bu token'ı temsil et" hem çıkışta "bu token'a puan ver" işini görür.

<LlmLogitsOutputHeadDiagram />

::: tip Akılda tutun
Bir token'ın logiti, son katmandaki gizli vektör ile o token'ın çıkış vektörünün nokta çarpımıdır. Model her adımda sözlükteki her token için bir tane hesaplar.
:::

## Yalnızca farklar önemlidir

Logitlerin şaşırtıcı bir özelliği var: bütün logitlere aynı sayıyı eklerseniz olasılıklar **hiç değişmez**. Deneyelim:

```python
kaydirilmis = {t: z + 10 for t, z in logitler.items()}

a = softmax(logitler)
b = softmax(kaydirilmis)
print({t: round(p, 3) for t, p in a.items()})
print({t: round(p, 3) for t, p in b.items()})
```

```text
{'süt': 0.489, 'uyudu': 0.297, 'mama': 0.144, 'su': 0.048, 'kemik': 0.022}
{'süt': 0.489, 'uyudu': 0.297, 'mama': 0.144, 'su': 0.048, 'kemik': 0.022}
```

Neden? Softmax her logitin e üzerisini alır. Bir logite 10 eklemek, e üzerisini e^10 ile çarpmak demektir. Hepsi aynı sayıyla çarpılınca, toplama bölündüklerinde bu çarpan sadeleşir. Olasılıkları yalnızca logitler arasındaki **farklar** belirler.

<LlmLogitShiftDiagram />

Bu, iki token'ın logit farkının doğrudan bir anlamı olduğunu da gösterir. "süt" ile "uyudu" arasındaki fark 0,5'tir. Bu fark, iki token'ın olasılık oranının logaritmasına eşittir:

```python
fark = logitler["süt"] - logitler["uyudu"]
oran = a["süt"] / a["uyudu"]
print(round(fark, 3), round(math.log(oran), 3))  # → 0.5 0.5
print(round(math.exp(fark), 3))                   # → 1.649
```

Logit farkı 0,5 olduğu için "süt", "uyudu"dan e^0,5 ≈ 1,649 kat daha olasıdır. Gerçekten de 0,489 / 0,297 ≈ 1,65. Bu kural her token çifti için geçerlidir: logit farkı 1 ise oran e ≈ 2,7, logit farkı 2,3 ise oran yaklaşık 10'dur.

::: tip Akılda tutun
Bütün logitleri aynı miktarda kaydırmak olasılıkları değiştirmez. Önemli olan farklardır: iki logit arasındaki fark d ise, olasılıklarının oranı e^d'dir.
:::

::: warning Farklı modellerin ya da adımların logitlerini doğrudan karşılaştırmayın
Logitlere sabit eklemek bir şey değiştirmediği için, bir modelin logitlerinin "seviyesi" keyfidir. Bir model bütün logitlerini 0 civarında, öteki 20 civarında üretebilir ve ikisi aynı olasılıkları verebilir. Bu yüzden "A modelinin logiti 12, B modelininki 8, demek ki A daha emin" gibi bir çıkarım geçersizdir. Aynı uyarı, aynı modelin farklı adımlarındaki logitler için de geçerlidir. Karşılaştırma yapacaksanız olasılıklara ya da log olasılıklara bakın.
:::

## İstatistikteki logit

"Logit" sözcüğü makine öğrenmesinden çok daha eskidir. Joseph Berkson 1944'te, bir olasılığın **oranının logaritmasına** (**log-odds**) bu adı verdi:

> logit(p) = ln(p / (1 − p))

Oran (**odds**), bir olayın olma olasılığının olmama olasılığına bölümüdür. 0,75 olasılık, "3'e 1" oranı demektir. Logit bu oranın doğal logaritmasıdır ve 0 ile 1 arasındaki bir olasılığı bütün sayı doğrusuna yayar:

```python
def logit(p):
    return math.log(p / (1 - p))

print(logit(0.5))              # → 0.0
print(round(logit(0.9), 3))    # → 2.197
print(round(logit(0.1), 3))    # → -2.197
```

Yarı yarıya bir olayın logiti 0'dır. Olasılık 1'e yaklaştıkça logit artı sonsuza, 0'a yaklaştıkça eksi sonsuza gider. 0,9 ve 0,1 simetrik olduğu için logitleri de birbirinin eksisidir.

Makine öğrenmesinde sözcüğün anlamı genişledi. İki seçenekli bir problemde ("evet" mi "hayır" mı), iki seçeneğin puan farkı tam olarak Berkson'ın logitidir; çünkü yukarıda gördüğümüz gibi logit farkı, olasılık oranının logaritmasıdır. Seçenek sayısı ikiden fazla olunca, softmax'a girecek ham puanların hepsine "logit" denmeye başlandı. Bir LLM'in 50.257 puanı da bu genişletilmiş anlamda logittir. İki seçenekli durumda softmax'ın, istatistikteki lojistik fonksiyona dönüştüğü [Softmax olasılıkları](./softmax) konusunda gösteriliyor.

## Logitlerle oynamak

Logitler, model ile seçim adımı arasındaki son duraktır. Bu yüzden üretimi etkileyen ayarların çoğu, softmax'tan önce logitleri değiştirerek çalışır. Model değişmez; yalnızca puanlar seçimden önce düzenlenir.

| Ayar | Logitlere ne yapar? | Ayrıntısı |
| --- | --- | --- |
| Sıcaklık | Bütün logitleri bir sayıya böler; farklar büyür ya da küçülür. | [Sıcaklık](./temperature) |
| Top-k | En büyük k logit dışındakileri eksi sonsuza çeker. | [Top-k örnekleme](./top-k-sampling) |
| Top-p | Olasılığı en yüksek token'lardan, toplamı p'ye ulaşanlar dışındakileri eler. | [Top-p örnekleme](./top-p-sampling) |
| Tekrar, sıklık ve varlık cezaları | Daha önce geçmiş token'ların logitlerini düşürür. | [Tekrar cezası](./repetition-penalty), [Sıklık cezası](./frequency-penalty), [Varlık cezası](./presence-penalty) |
| `logit_bias` | Seçilen token'ların logitine sabit bir sayı ekler. | Bu bölüm |
| Kısıtlı kod çözme | Kurala uymayan token'ları eksi sonsuzla maskeler. | [Kısıtlı kod çözme](./constrained-decoding) |

### logit_bias: belirli token'ları itmek ya da yasaklamak

Bazı API'ler, belirli token'ların logitini doğrudan değiştirmenize izin verir. OpenAI'nin Chat Completions API'sindeki `logit_bias` parametresi buna bir örnektir. Kasım 2026 itibarıyla API başvuru belgesine göre bu parametre, token kimliklerini −100 ile 100 arasındaki değerlere eşler. Belge, bu değerin örneklemeden önce modelin ürettiği logitlere eklendiğini söyler. −1 ile 1 arasındaki değerler seçilme olasılığını hafifçe değiştirir. −100 ya da 100 gibi uç değerler ise ilgili token'ın yasaklanması ya da yalnızca onun seçilmesiyle sonuçlanmalıdır.

Aynı işlemi kendi logitlerimizle yapalım:

```python
def bias_uygula(logitler, bias):
    return {t: z + bias.get(t, 0) for t, z in logitler.items()}

yeni = softmax(bias_uygula(logitler, {"süt": -100}))
print({t: round(p, 3) for t, p in yeni.items()})

yeni = softmax(bias_uygula(logitler, {"kemik": 3}))
print({t: round(p, 3) for t, p in yeni.items()})
```

```text
{'süt': 0.0, 'uyudu': 0.581, 'mama': 0.283, 'su': 0.094, 'kemik': 0.042}
{'süt': 0.346, 'uyudu': 0.21, 'mama': 0.102, 'su': 0.034, 'kemik': 0.307}
```

İlk denemede "süt" logitine −100 eklendi. Logiti −97,9'a düştü ve olasılığı neredeyse sıfıra indi. Boşalan pay, öteki token'lara oranları korunarak dağıldı: "uyudu" 0,297'den 0,581'e çıktı. İkinci denemede "kemik" logitine 3 eklendi. Logiti −1,02'den 1,98'e çıktı ve olasılığı 0,022'den 0,307'ye yükseldi. +3, oranı e³ ≈ 20 kat artırır.

Gerçek API'lerde `logit_bias` kelimeyle değil, token kimliğiyle çalışır. Bir kelime birden fazla token'a bölünüyorsa ya da başında boşluk olan ve olmayan iki ayrı token'ı varsa, hepsini ayrı ayrı vermeniz gerekir.

### Maskeleme: izin verilmeyenleri eksi sonsuza çekmek

Bir token'ı kesin olarak yasaklamanın yolu, logitini eksi sonsuz yapmaktır. Böylece olasılığı yaklaşık değil, tam olarak 0 olur. Bu işleme **maskeleme** (**masking**) denir. Örneğin yalnızca "mama" ve "su" token'larına izin verelim:

```python
izinli = {"mama", "su"}
maskeli = {t: (z if t in izinli else -math.inf) for t, z in logitler.items()}
print({t: round(p, 3) for t, p in softmax(maskeli).items()})
# → {'süt': 0.0, 'uyudu': 0.0, 'mama': 0.75, 'su': 0.25, 'kemik': 0.0}
```

İzin verilen iki token, aralarındaki oranı koruyarak bütün olasılığı paylaştı: logit farkları 0,88 − (−0,22) = 1,1 olduğu için "mama", "su"dan e^1,1 ≈ 3 kat olasıdır; 0,75'e 0,25.

JSON çıktısını garanti eden sistemler bu yöntemi kullanır: her adımda, o ana kadar yazılmış metni geçerli JSON olarak sürdürebilecek token'lar dışındakiler maskelenir. Bu teknik [Kısıtlı kod çözme](./constrained-decoding), [JSON modu](./json-mode) ve [Dilbilgisi tabanlı kod çözme](./grammar-based-decoding) konularında anlatılıyor. Top-k örnekleme de aynı maskelemeyi, en büyük k logit dışındaki token'lara uygular.

::: tip Akılda tutun
Üretim ayarlarının çoğu logitleri değiştirerek çalışır. Logite sabit eklemek bir token'ı iter ya da geri çeker; eksi sonsuz yapmak onu kesin olarak yasaklar.
:::

::: danger Logitlere ve log olasılıklara geniş erişim, modelin iç yapısını sızdırabilir
Bir API hem `logit_bias` ile logitleri değiştirmenize hem de log olasılıkları görmenize izin veriyorsa, çok sayıda dikkatli seçilmiş istekle modelin gizli tutulan iç bilgileri hesaplanabilir. Carlini ve arkadaşlarının 2024'te yayımladığı "Stealing Part of a Production Language Model" çalışması, bu tür erişimle OpenAI'nin bazı modellerinin çıkış katmanını kopyalamayı ve gpt-3.5-turbo'nun gizli boyutunu bulmayı başardı. Araştırmacılar bulgularını sağlayıcılarla paylaştı ve makaleye göre OpenAI ile Google, saldırıyı önleyen ya da pahalılaştıran önlemler aldı. Kendi modelinizi bir API ile sunuyorsanız, ham logitleri ve sınırsız log olasılık erişimini açmadan önce bu riski değerlendirin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Logit | logit | Bir token için softmax'tan önce hesaplanan ham puan; herhangi bir gerçel sayı olabilir. |
| Gizli vektör | hidden vector | Son katmanın çıkışında bağlamı özetleyen sayı listesi. |
| Gizli boyut | hidden dimension | Gizli vektörün uzunluğu. |
| Çıkış katmanı | output layer (LM head) | Gizli vektörü her token için bir logite çeviren son katman. |
| Nokta çarpım | dot product | İki vektörün aynı sıradaki sayılarını çarpıp toplamak. |
| Matris çarpımı | matrix multiplication | Çok sayıda nokta çarpımın tablo halinde topluca yapılması. |
| Gömme | embedding | Token'ları vektörlere çeviren öğrenilmiş tablo. |
| Oran | odds | Bir olayın olma olasılığının olmama olasılığına bölümü. |
| Log-odds | log-odds | Oranın doğal logaritması; istatistikteki asıl anlamıyla logit. |
| Logit sapması | logit bias | Belirli token'ların logitine eklenen sabit sayı. |
| Maskeleme | masking | İzin verilmeyen token'ların logitini eksi sonsuz yapmak. |

## Özet

::: tip Özet
- Logit, modelin sözlükteki her token'a verdiği ham puandır. Eksi olabilir ve toplamı 1 değildir; softmax ile olasılığa çevrilir.
- Sayarak çalışan modelde log sayımlar kusursuz logitlerdir: ln 3, ln 2 ve ln 1 softmax'tan sonra 0,5, 0,333 ve 0,167 verir. Logiti 0 olan token'ın olasılığı 0 değildir; eksi sonsuz ise tam 0 verir.
- LLM'lerde logit, son katmandaki gizli vektör ile token'ın çıkış vektörünün nokta çarpımıdır. En küçük GPT-2'de bu katmanda 768 × 50.257 ağırlık vardır.
- Bütün logitlere aynı sayıyı eklemek olasılıkları değiştirmez. Logit farkı d olan iki token'ın olasılık oranı e^d'dir.
- İstatistikte logit, bir olasılığın log-odds değeridir: ln(p / (1 − p)). Berkson 1944'te bu adı verdi.
- Sıcaklık, top-k, cezalar, `logit_bias` ve kısıtlı kod çözme, softmax'tan önce logitleri değiştirerek çalışır.
- Logitlere ve log olasılıklara geniş erişim, modelin iç yapısı hakkında bilgi sızdırabilir.
:::

## Kaynaklar

- [Wikipedia: Logit](https://en.wikipedia.org/wiki/Logit)
- [PyTorch belgeleri: torch.nn.CrossEntropyLoss](https://docs.pytorch.org/docs/2.15/generated/torch.nn.CrossEntropyLoss.html)
- [Vaswani ve ark. (2017), Attention Is All You Need (arXiv)](https://arxiv.org/html/1706.03762)
- [OpenAI API başvurusu: Chat Completions](https://developers.openai.com/api/reference/resources/chat)
- [Carlini ve ark. (2024), Stealing Part of a Production Language Model (arXiv)](https://arxiv.org/html/2403.06634v2)
- [Hugging Face: openai-community/gpt2 yapılandırma dosyası](https://huggingface.co/openai-community/gpt2/blob/main/config.json)
