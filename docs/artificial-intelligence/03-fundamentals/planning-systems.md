---
title: Planlama sistemleri (Planning Systems)
description: Planlamanın tanımı ve aramadan farkı, klasik planlamanın varsayımları, durumların olgu kümeleriyle temsili, STRIPS ve eylem şemaları (ön koşullar, ekleme ve silme listeleri), çerçeve problemi, Python ile ileri aramalı bir planlayıcı, bloklar dünyası, Sussman anomalisi, geri arama ve planlama sezgileri, PDDL ve klasik planlamanın ötesi.
---

# Planlama sistemleri (Planning Systems)

Bir hedefe ulaşmak için çoğu zaman tek bir hamle yetmez. Bir eylemler dizisi gerekir ve bu dizinin sırası önemlidir: kahveyi almadan önce mutfağa gitmelisiniz. Planlama (**planning**), bir başlangıç durumundan hedefe götüren eylem dizisini, eylemlerin ne gerektirdiğini ve neyi değiştirdiğini bilerek bulma işidir. Bu sayfada planlama problemlerinin nasıl yazıldığını, 1971'den beri kullanılan STRIPS gösterimini ve Python ile küçük bir planlayıcının nasıl kurulduğunu göreceksiniz.

::: info Bu konuda
- Planlama nedir, aramadan ne farkı vardır?
- Klasik planlamanın varsayımları
- Durumları olgu kümeleriyle yazmak ve kapalı dünya varsayımı
- STRIPS: ön koşullar, ekleme listesi ve silme listesi
- Çerçeve problemi ve STRIPS'in ona cevabı
- Python ile kahve getiren bir robot için ileri aramalı planlayıcı
- Eylem şemaları ve bloklar dünyası
- Hedefler birbirini bozduğunda: Sussman anomalisi
- Geri arama, planlama sezgileri ve PDDL
- Klasik planlamanın ötesi: belirsizlik, hiyerarşi ve yeniden planlama
:::

## Planlama nedir?

Sabah evden çıkmadan önce kafanızda kısa bir plan kurarsınız: kahvaltı et, bulaşığı makineye koy, makineyi çalıştır, çantanı al, çık. Bu planı kurarken iki tür bilgi kullanırsınız. Birincisi, şu anki durumdur: bulaşıklar tezgahta, çanta yatak odasında. İkincisi, eylemlerin ne işe yaradığıdır: "makineyi çalıştır" eylemi ancak bulaşıklar makinedeyse anlamlıdır ve sonunda bulaşıkları temizler.

Planlama, bu iki tür bilgiyi açıkça yazıp bir programa hedefe giden eylem dizisini buldurmaktır. Bir planlama problemi dört parçadan oluşur:

- **Başlangıç durumu** (**initial state**): Dünyanın şu anki hali.
- **Hedef** (**goal**): Ulaşılmak istenen koşullar. "Bulaşıklar temiz ve ben dışarıdayım."
- **Eylemler** (**actions**): Her eylemin ne zaman yapılabileceği ve dünyayı nasıl değiştirdiği.
- **Plan**: Başlangıç durumundan hedefe götüren eylem dizisi. Planlayıcının çıktısı budur.

Bu tanım size [Durum uzayı araması](./state-space-search) konusundaki tanımı hatırlatabilir. Gerçekten de planlama bir tür aramadır. Fark, durumların ve eylemlerin nasıl yazıldığındadır. Genel aramada her durum, algoritmanın içini göremediği bir kara kutudur ve her problem için ayrı bir "sonraki durumlar" fonksiyonu yazılır. Planlamada ise durumlar ve eylemler herkesin okuyabileceği ortak bir dille yazılır. Bu sayede aynı planlayıcı, hiç değiştirilmeden kahve getiren robota da, depo düzenleyen robota da plan kurabilir. Böyle planlayıcılara **alandan bağımsız planlayıcı** (**domain-independent planner**) denir.

::: tip Akılda tutun
Planlama, eylemlerin ön koşullarını ve etkilerini açıkça yazılmış bir arama problemidir. Bu açık yazım sayesinde tek bir planlayıcı pek çok farklı problemde çalışabilir.
:::

### Klasik planlamanın varsayımları

Bu sayfanın büyük bölümü **klasik planlama** (**classical planning**) üzerinedir. Klasik planlama dünyayı bilerek basitleştirir:

| Varsayım | Anlamı | Ne zaman bozulur? |
| --- | --- | --- |
| Tam gözlem | Başlangıç durumu eksiksiz bilinir | Robot bir kapının kilitli olup olmadığını bilmiyorsa |
| Belirlenimci eylemler | Bir eylemin sonucu her zaman aynıdır | Robot bardağı tutmaya çalışır ama bazen düşürürse |
| Durağan dünya | Dünyayı yalnızca ajanın eylemleri değiştirir | Siz plan yaparken biri kahveyi içerse |
| Anlık eylemler | Eylemler süre almaz, birer birer yapılır | Bir eylem saatler sürüyor ve diğerleriyle çakışıyorsa |
| Tek ajan | Ortamda plan yapan tek bir ajan vardır | Birden çok robot aynı koridoru paylaşıyorsa |

Bu varsayımların adları [Ajan ortamları](./agent-environments) konusundaki ortam özellikleriyle aynıdır. Varsayımlar gerçek dünyada çoğu zaman tam doğru değildir, ama planlamanın temel fikirlerini görmek için en temiz zemini sağlar. Sayfanın sonunda bu varsayımlar gevşetildiğinde ne olduğunu göreceksiniz.

## Durumları olgularla yazmak

Planlamada bir durum, o anda doğru olan **olguların** (**facts**) kümesidir. Bir olgu, dünya hakkında doğru ya da yanlış olabilen kısa bir önermedir: "robot ofiste", "kahve mutfakta", "robotun eli boş". Bu bölümde olguları Python'da kısa metinler olarak yazacağız:

```text
{"robot_ofiste", "kahve_mutfakta", "eli_bos"}
```

Bu küme, kahve robotunun başlangıç durumudur. Burada önemli bir kural gizlidir: kümede yazmayan her olgu yanlış kabul edilir. Kümede "robot_mutfakta" yoksa, robot mutfakta değildir. Buna **kapalı dünya varsayımı** (**closed-world assumption**) denir. Bu varsayım sayesinde durumları kısa tutabilirsiniz: dünyadaki sonsuz sayıda yanlış şeyi tek tek yazmanız gerekmez.

Olgular, [Bilgi temsili](./knowledge-representation) konusunda göreceğiniz önermelerin en basit halidir. "Ali'nin annesi Ayşe'dir" gibi bir bilgi bir bilgi tabanında nasıl duruyorsa, "robot ofiste" de planlayıcının durumunda öyle durur.

::: tip Akılda tutun
Planlamada durum, doğru olan olguların kümesidir. Kümede olmayan her şey yanlıştır.
:::

## STRIPS: eylemleri üç listeyle anlatmak

**STRIPS** (**Stanford Research Institute Problem Solver**), Richard Fikes ve Nils Nilsson tarafından SRI International'da geliştirildi ve 1971'de *Artificial Intelligence* dergisinde yayımlandı. STRIPS, 1966–1972 yılları arasında aynı enstitüde geliştirilen Shakey adlı robot projesinin bir parçasıydı. Shakey, kendi eylemleri hakkında akıl yürütebilen ilk genel amaçlı gezgin robot olarak bilinir. [A* araması](./a-star-search) da bu projeden çıkmıştır.

STRIPS'in bugün hala kullanılan katkısı, bir eylemi üç olgu listesiyle tarif etme biçimidir:

- **Ön koşullar** (**preconditions**): Eylemin yapılabilmesi için doğru olması gereken olgular.
- **Ekleme listesi** (**add list**): Eylemden sonra doğru hale gelen olgular.
- **Silme listesi** (**delete list**): Eylemden sonra artık doğru olmayan olgular.

Kahve robotunun "kahveyi al" eylemi şöyle yazılır:

| Liste | Olgular | Anlamı |
| --- | --- | --- |
| Ön koşullar | robot_mutfakta, kahve_mutfakta, eli_bos | Robot mutfakta olmalı, kahve orada olmalı, eli boş olmalı |
| Ekleme listesi | kahve_robotta | Artık kahveyi robot taşıyor |
| Silme listesi | kahve_mutfakta, eli_bos | Kahve tezgahta değil, robotun eli dolu |

Bir eylemi bir duruma uygulamak iki kural demektir. Önce, ön koşulların hepsi durumda bulunmalıdır. Sonra yeni durum şöyle hesaplanır: **yeni durum = (eski durum − silme listesi) ∪ ekleme listesi**. Yani önce silinecekleri çıkarırsınız, sonra eklenecekleri koyarsınız.

<AiStripsActionDiagram />

::: tip Akılda tutun
Bir STRIPS eylemi üç listedir: ne gerektirir (ön koşullar), neyi doğru yapar (ekleme), neyi yanlış yapar (silme). Listelerde adı geçmeyen her olgu olduğu gibi kalır.
:::

### Çerçeve problemi

Son cümle küçük görünür ama çok önemlidir. Robot mutfağa gittiğinde kahvenin yeri değişmez, duvarın rengi değişmez, ofisteki bilgisayar kapanmaz. Bunların hepsini her eylem için tek tek "değişmez" diye yazmak zorunda kalsaydınız, eylem tarifleri sonsuza kadar uzardı.

Bu güçlüğe **çerçeve problemi** (**frame problem**) denir. John McCarthy ve Patrick Hayes 1969'da yayımlanan "Some Philosophical Problems from the Standpoint of Artificial Intelligence" makalesinde ortaya koydu. Sorun şudur: bir eylemin neyi değiştirdiğini mantıkla yazmak kolaydır, ama neyi değiştirmediğini de yazmak gerekir ve bunlar sayısızdır.

STRIPS bu soruna pratik bir cevap verir: listelerde adı geçmeyen her olgu aynı kalır. Bu varsayım çerçeve problemini felsefi olarak tümüyle çözmez, ama planlayıcının işini görür. Bugünkü planlama dillerinin çoğu aynı varsayımı kullanır.

### STRIPS eylemi Python'da

Şimdi bu fikri koda dökelim. Bunun için Python'un iki aracı işimize yarar:

- **`frozenset`**, değiştirilemeyen bir kümedir. Normal bir küme (`set`) gibi çalışır, ama içeriği sonradan değiştirilemez. Bu özellik, durumları ileride "ziyaret edilenler" kümesinde saklayabilmemiz için gereklidir. Python yalnızca değişmeyen değerleri bir kümenin öğesi yapabilir.
- **`@dataclass(frozen=True)`**, birkaç alanı bir arada tutan küçük bir veri yapısı tanımlamanın kısa yoludur. Burada her eylemin bir adı ve üç listesi olacak.

Kümelerle üç işlem yapacağız: `a <= b` (a'nın her öğesi b'de var mı?), `a - b` (a'dan b'dekileri çıkar) ve `a | b` (ikisini birleştir).

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Eylem:
    ad: str
    on_kosullar: frozenset   # yapılabilmesi için doğru olması gerekenler
    eklenenler: frozenset    # eylemden sonra doğru olanlar
    silinenler: frozenset    # eylemden sonra yanlış olanlar

def uygulanabilir_mi(eylem, durum):
    return eylem.on_kosullar <= durum          # ön koşulların hepsi durumda mı?

def uygula(eylem, durum):
    return (durum - eylem.silinenler) | eylem.eklenenler

mutfaga_git = Eylem(
    ad="mutfaga_git",
    on_kosullar=frozenset({"robot_ofiste"}),
    eklenenler=frozenset({"robot_mutfakta"}),
    silinenler=frozenset({"robot_ofiste"}),
)

durum = frozenset({"robot_ofiste", "kahve_mutfakta", "eli_bos"})
print(uygulanabilir_mi(mutfaga_git, durum))       # → True
yeni_durum = uygula(mutfaga_git, durum)
print(sorted(yeni_durum))   # → ['eli_bos', 'kahve_mutfakta', 'robot_mutfakta']
print(uygulanabilir_mi(mutfaga_git, yeni_durum))  # → False
```

Robot ofisteyken `mutfaga_git` uygulanabilir. Uygulandığında "robot_ofiste" silinir, "robot_mutfakta" eklenir. "kahve_mutfakta" ve "eli_bos" listelerde geçmediği için olduğu gibi kalır: çerçeve problemine STRIPS'in cevabı tam olarak budur. Robot artık mutfakta olduğu için aynı eylem ikinci kez uygulanamaz. `sorted` ise kümenin öğelerini alfabetik sırayla yazdırmak için kullanıldı. Kümelerin kendi içinde bir sırası yoktur.

::: warning Silme listesini unutmak
`mutfaga_git` eyleminde silme listesini boş bırakırsanız, yeni durumda hem "robot_ofiste" hem "robot_mutfakta" bulunur. Robot aynı anda iki odada görünür. Planlayıcı bu tutarsız durumdan yola çıkarak gerçekte yapılamayacak planlar üretir. Bir eylem bir olguyu doğru yapıyorsa, onunla çelişen olguyu silip silmediğini her zaman denetleyin.
:::

## İleri aramalı bir planlayıcı

Elimizde eylemleri uygulama aracı var. Şimdi bir planlayıcı kuralım. En doğrudan yol **ileri arama** (**forward search**, **progression**) yöntemidir. Başlangıç durumundan başlanır. Uygulanabilir her eylem denenir ve ortaya çıkan yeni durumlar sınıra (**frontier**) eklenir. Hedefin bütün olgularını içeren bir duruma ulaşılınca, o duruma götüren eylem dizisi plandır.

Önce kahve robotunun dört eylemini yazalım. Kısa yazmak için `eylem` adlı küçük bir yardımcı fonksiyon kullanıyoruz. Bu fonksiyon, normal kümeleri `frozenset`'e çevirip bir `Eylem` oluşturur:

```python
def eylem(ad, on, ekle, sil):
    return Eylem(ad, frozenset(on), frozenset(ekle), frozenset(sil))

eylemler = [
    eylem("mutfaga_git", {"robot_ofiste"}, {"robot_mutfakta"}, {"robot_ofiste"}),
    eylem("ofise_git", {"robot_mutfakta"}, {"robot_ofiste"}, {"robot_mutfakta"}),
    eylem("kahveyi_al", {"robot_mutfakta", "kahve_mutfakta", "eli_bos"},
          {"kahve_robotta"}, {"kahve_mutfakta", "eli_bos"}),
    eylem("kahveyi_ver", {"robot_ofiste", "kahve_robotta"},
          {"kahve_teslim", "eli_bos"}, {"kahve_robotta"}),
]
```

Şimdi planlayıcının kendisi. Bu, [Genişlik öncelikli arama](./breadth-first-search) algoritmasının durumlar yerine olgu kümeleriyle çalışan halidir. Sınırda her öğe bir çifttir: bir durum ve o duruma götüren plan. `deque`, iki ucundan hızlıca öğe eklenip çıkarılabilen bir kuyruktur.

```python
from collections import deque

def planla(baslangic, hedef, eylemler):
    sinir = deque([(baslangic, [])])            # (durum, şimdiye kadarki plan)
    ziyaret_edilenler = {baslangic}
    while sinir:
        durum, plan = sinir.popleft()           # kuyruğun başındakini al
        if hedef <= durum:                      # hedefin olgularının hepsi var mı?
            return plan
        for e in eylemler:
            if uygulanabilir_mi(e, durum):
                sonraki = uygula(e, durum)
                if sonraki not in ziyaret_edilenler:
                    ziyaret_edilenler.add(sonraki)
                    sinir.append((sonraki, plan + [e.ad]))
    return None                                 # hiçbir plan hedefe ulaşmıyor

baslangic = frozenset({"robot_ofiste", "kahve_mutfakta", "eli_bos"})
hedef = frozenset({"kahve_teslim"})
print(planla(baslangic, hedef, eylemler))
# → ['mutfaga_git', 'kahveyi_al', 'ofise_git', 'kahveyi_ver']
```

Hedefin yalnızca tek bir olgu içerdiğine dikkat edin: "kahve_teslim". Robotun nerede durduğu ya da elinin boş olup olmadığı umurumuzda değil. Hedef testi `hedef <= durum` olduğu için, bu olguyu içeren her durum hedeftir. Planlamada hedef çoğu zaman tek bir durum değil, bir durum kümesidir.

Arama şöyle ilerledi:

| Seviye | Kuyruktan alınan durum | Uygulanabilir eylemler | Kuyruğa eklenen |
| --- | --- | --- | --- |
| 0 | robot_ofiste, kahve_mutfakta, eli_bos | mutfaga_git | robot_mutfakta, kahve_mutfakta, eli_bos |
| 1 | robot_mutfakta, kahve_mutfakta, eli_bos | ofise_git, kahveyi_al | ofise_git başlangıca döner (ziyaret edildi). Yalnızca kahveyi_al'ın sonucu eklenir |
| 2 | robot_mutfakta, kahve_robotta | ofise_git | robot_ofiste, kahve_robotta |
| 3 | robot_ofiste, kahve_robotta | mutfaga_git, kahveyi_ver | mutfaga_git bir önceki duruma döner. kahveyi_ver'in sonucu eklenir |
| 4 | robot_ofiste, kahve_teslim, eli_bos | — | Hedef testi geçti: plan döndürülür |

Planlayıcı kahve robotu hakkında hiçbir özel bilgi içermiyor. Bütün bilgi `eylemler` listesinde. Aynı `planla` fonksiyonunu birazdan bambaşka bir problemde, hiç değiştirmeden kullanacağız.

::: tip Akılda tutun
İleri aramalı planlayıcı, başlangıç durumundan uygulanabilir eylemleri dener ve hedefin olgularını içeren ilk duruma götüren eylem dizisini döndürür. Genişlik öncelikli çalıştığı için en az adımlı planı bulur.
:::

## Eylem şemaları ve bloklar dünyası

Kahve robotunda her eylem tek bir somut olaydı. Ama çoğu problemde aynı eylem farklı nesnelerle yapılır. "A bloğunu B'nin üstüne koy" ile "C bloğunu A'nın üstüne koy" aynı eylemin iki örneğidir. Her birini ayrı ayrı yazmak yerine değişkenli bir kalıp yazılır: "x'i y'nin üstüne koy". Böyle kalıplara **eylem şeması** (**action schema**) denir. Şemadaki değişkenlere somut nesneler yerleştirerek gerçek eylemler elde etmeye de **somutlaştırma** (**grounding**) denir.

Yapay zeka tarihinin en çok kullanılan oyuncak problemi **bloklar dünyası** (**blocks world**) bunu görmek için idealdir. Masada birkaç blok vardır. Bir robot kolu tek seferde tek bir blok tutabilir. Bir bloğu ancak üstü boşsa kaldırabilir. Dört eylem şeması yeter:

| Şema | Ön koşullar | Ekleme | Silme |
| --- | --- | --- | --- |
| masadan_al(x) | masada(x), bos(x), el_bos | tutuyor(x) | masada(x), bos(x), el_bos |
| masaya_koy(x) | tutuyor(x) | masada(x), bos(x), el_bos | tutuyor(x) |
| ustten_al(x, y) | uzerinde(x, y), bos(x), el_bos | tutuyor(x), bos(y) | uzerinde(x, y), bos(x), el_bos |
| ustune_koy(x, y) | tutuyor(x), bos(y) | uzerinde(x, y), bos(x), el_bos | tutuyor(x), bos(y) |

Burada `bos(x)`, x bloğunun üstünde başka blok olmadığını söyler. Aşağıdaki fonksiyon bu dört şemayı verilen bloklar için somutlaştırır. `permutations(bloklar, 2)`, farklı iki bloktan oluşan bütün sıralı çiftleri üretir: (A, B), (A, C), (B, A) ve diğerleri. Bir blok kendi üstüne konamayacağı için (A, A) gibi çiftler üretilmez. Kod, önceki bloklardaki `eylem` ve `planla` fonksiyonlarını kullanır.

```python
from itertools import permutations

def blok_eylemleri(bloklar):
    sonuc = []
    for x in bloklar:                                  # tek bloklu şemalar
        sonuc.append(eylem(f"masadan_al({x})",
            {f"masada({x})", f"bos({x})", "el_bos"},
            {f"tutuyor({x})"},
            {f"masada({x})", f"bos({x})", "el_bos"}))
        sonuc.append(eylem(f"masaya_koy({x})",
            {f"tutuyor({x})"},
            {f"masada({x})", f"bos({x})", "el_bos"},
            {f"tutuyor({x})"}))
    for x, y in permutations(bloklar, 2):              # iki bloklu şemalar
        sonuc.append(eylem(f"ustten_al({x},{y})",
            {f"uzerinde({x},{y})", f"bos({x})", "el_bos"},
            {f"tutuyor({x})", f"bos({y})"},
            {f"uzerinde({x},{y})", f"bos({x})", "el_bos"}))
        sonuc.append(eylem(f"ustune_koy({x},{y})",
            {f"tutuyor({x})", f"bos({y})"},
            {f"uzerinde({x},{y})", f"bos({x})", "el_bos"},
            {f"tutuyor({x})", f"bos({y})"}))
    return sonuc

blok_eylem_listesi = blok_eylemleri(["A", "B", "C"])
print(len(blok_eylem_listesi))   # → 18

# Başlangıç: C, A'nın üstünde. A ve B masada.
baslangic = frozenset({"uzerinde(C,A)", "masada(A)", "masada(B)",
                       "bos(C)", "bos(B)", "el_bos"})
# Hedef: A, B'nin üstünde; B, C'nin üstünde (üç katlı bir kule).
hedef = frozenset({"uzerinde(A,B)", "uzerinde(B,C)"})

for adim in planla(baslangic, hedef, blok_eylem_listesi):
    print(adim)
# → ustten_al(C,A)
# → masaya_koy(C)
# → masadan_al(B)
# → ustune_koy(B,C)
# → masadan_al(A)
# → ustune_koy(A,B)
```

Üç blok için 3 × 2 = 6 tek bloklu eylem ve 6 sıralı çift × 2 = 12 iki bloklu eylem, toplam 18 somut eylem oluştu. Planlayıcı altı adımlık bir plan buldu: önce C'yi A'nın üstünden kaldırıp masaya bırakıyor, sonra B'yi C'nin üstüne, en son A'yı B'nin üstüne koyuyor. `planla` fonksiyonunda tek bir satır değişmedi. Değişen yalnızca eylem listesi ve problemin tanımıydı.

::: warning Durum uzayı blok sayısıyla patlar
Üç blokla ulaşılabilecek yalnızca 22 farklı durum vardır. Ama her yeni blok bu sayıyı katlar. Bu sayfadaki kodla sayıldığında 4 blokta 125, 5 blokta 866, 6 blokta 7057 durum çıkar ve sayı her yeni blokla altı ila sekiz kat büyür. Genişlik öncelikli arama bunların büyük bölümünü bellekte tutar. Birkaç düzine bloklu bir problemde düz ileri arama işe yaramaz. Bu yüzden gerçek planlayıcılar, aşağıda göreceğiniz sezgileri kullanır.
:::

## Hedefler birbirini bozduğunda: Sussman anomalisi

Yukarıdaki problem tesadüfen seçilmedi. Gerald Sussman'ın doktora araştırmasında tarif ettiği ve 1975'te kitap olarak yayımlanan bu örnek, **Sussman anomalisi** (**Sussman anomaly**) adıyla bilinir. Planlama tarihinde önemli bir ders vermiştir.

Hedefin iki parçası var: "A, B'nin üstünde" ve "B, C'nin üstünde". Akla ilk gelen strateji, büyük bir problemi parçalara bölmektir: önce birinci hedefi sağla, sonra ikinciyi. Erken dönem planlayıcıların bir kısmı tam olarak böyle çalışıyordu. Bu stratejiyi kendi planlayıcımızla deneyelim:

```python
def plani_yurut(durum, plan, eylemler):
    sozluk = {e.ad: e for e in eylemler}   # ada göre eylem bulmak için
    for ad in plan:
        durum = uygula(sozluk[ad], durum)
    return durum

hedef_1 = frozenset({"uzerinde(A,B)"})
hedef_2 = frozenset({"uzerinde(B,C)"})

plan_1 = planla(baslangic, hedef_1, blok_eylem_listesi)    # önce yalnızca 1. hedef
ara_durum = plani_yurut(baslangic, plan_1, blok_eylem_listesi)
plan_2 = planla(ara_durum, hedef_2, blok_eylem_listesi)    # sonra yalnızca 2. hedef
son_durum = plani_yurut(ara_durum, plan_2, blok_eylem_listesi)

print(plan_1)
# → ['ustten_al(C,A)', 'masaya_koy(C)', 'masadan_al(A)', 'ustune_koy(A,B)']
print(plan_2)
# → ['ustten_al(A,B)', 'masaya_koy(A)', 'masadan_al(B)', 'ustune_koy(B,C)']
print("uzerinde(A,B)" in son_durum, "uzerinde(B,C)" in son_durum)   # → False True
```

Birinci plan A'yı B'nin üstüne koydu. İkinci plan ise B'yi C'nin üstüne koyabilmek için önce A'yı B'nin üstünden kaldırmak zorunda kaldı. Böylece birinci hedefi bozdu. Sonunda yalnızca ikinci hedef sağlanmış durumda. Sırayı tersine çevirseniz de sonuç değişmez: önce B'yi C'nin üstüne koyarsanız, A'nın üstündeki C'yi kaldırmak için B ile C'den oluşan kuleyi bozmanız gerekir.

<AiSussmanAnomalyDiagram />

Dersi şudur: bazı problemlerde hedefler birbirinden bağımsız değildir. Doğru plan, iki hedefin adımlarını iç içe geçirir. Önce C kaldırılır (birinci hedef için hazırlık), sonra B, C'nin üstüne konur (ikinci hedef), en son A, B'nin üstüne konur (birinci hedef). Bütün hedefi birden arayan ileri arama bu yüzden doğru planı buldu.

::: warning Hedefleri bağımsız sanmak
"Önce şunu hallederim, sonra bunu" yaklaşımı günlük hayatta çoğu zaman işe yarar. Ama bir hedefin adımları diğerinin sonucunu bozabiliyorsa, parçaları ayrı ayrı çözüp arka arkaya eklemek ya hedefe ulaşmaz ya da gereksiz uzun bir plan üretir. Hedeflerin birbirini etkileyip etkilemediğini sınamanın en kolay yolu, her parçanın planını yürüttükten sonra önceki hedeflerin hala doğru olup olmadığına bakmaktır.
:::

## Geri arama ve planlama sezgileri

İleri arama, başlangıçtan ileriye doğru çalışır ve o an uygulanabilir her eylemi dener. Bu, alakasız eylemlerle çok zaman kaybettirebilir. Bir depoda yüz kutu varsa, robot hedefle hiçbir ilgisi olmayan kutuları da kaldırıp indirmeyi dener.

**Geri arama** (**backward search**, **regression**) ters yönden başlar. "Hedefe ulaşmak için son eylem ne olabilir?" diye sorar. Yalnızca hedefteki bir olguyu ekleyen eylemler aday olur. Kahve örneğinde "kahve_teslim" olgusunu ekleyen tek eylem `kahveyi_ver`'dir. Onun ön koşulları ("robot_ofiste", "kahve_robotta") yeni alt hedef olur ve soru tekrarlanır. Geri arama yalnızca ilgili eylemlere baktığı için dallanması çoğu zaman küçüktür. Bu fikir, [Çıkarım motorları](./inference-engines) konusundaki geri zincirlemeye benzer: hedeften başlayıp onu sağlayacak şeylere doğru gidilir.

Büyük problemlerde hangi yön seçilirse seçilsin, aramayı yönlendirecek bir [sezgisel fonksiyon](./heuristic-search) gerekir. Planlamanın güzel yanı, iyi sezgilerin problemin kendisinden otomatik olarak türetilebilmesidir. İki yaygın fikir şunlardır:

- **Eksik hedef sayısı:** Hedefteki olgulardan kaç tanesinin henüz doğru olmadığını sayın. Basittir ama bir eylem birden çok hedefi birden sağlayabildiği için bazen yanıltıcıdır.
- **Silme listelerini yok saymak:** Her eylemin silme listesini boşaltırsanız, problem gevşetilmiş (**relaxed**) olur. Artık hiçbir eylem bir şeyi bozamaz ve Sussman anomalisi gibi çakışmalar ortadan kalkar. Bu kolay problemin çözüm uzunluğu, gerçek problem için iyi bir tahmindir. Gevşetilmiş problemlerden sezgi türetme fikri [Sezgisel arama](./heuristic-search) konusunda ayrıntılı anlatılır.

Bu sezgiler [A* araması](./a-star-search) ya da açgözlü arama ile birleştirildiğinde, binlerce olgulu problemler için saniyeler içinde plan bulan planlayıcılar ortaya çıkar.

::: tip Akılda tutun
İleri arama "şu an ne yapabilirim?", geri arama "hedef için en son ne yapmalıyım?" diye sorar. Silme listelerini yok sayarak gevşetilen problem, planlayıcıya ücretsiz ve güçlü bir sezgi verir.
:::

## PDDL: planlamanın ortak dili

STRIPS'in fikirleri bugün **PDDL** (**Planning Domain Definition Language**) adlı ortak bir dilde yaşıyor. PDDL, Drew McDermott ve arkadaşları tarafından 1998'de, Uluslararası Planlama Yarışması'nda (**International Planning Competition**, **IPC**) kullanılmak üzere geliştirildi. Dil zamanla genişledi. Örneğin 2002'deki PDDL 2.1 süre alan eylemleri ve sayısal değerleri ekledi. Yarışmalar bu dille düzenlendiği için araştırmacılar planlayıcılarını aynı problemler üzerinde karşılaştırabilir.

PDDL'de bir problem iki dosyaya ayrılır. **Alan** (**domain**) dosyası eylem şemalarını, **problem** dosyası nesneleri, başlangıç durumunu ve hedefi içerir. Bloklar dünyasındaki `ustune_koy` şeması PDDL'de aşağı yukarı şöyle görünür:

```text
(:action ustune-koy
  :parameters (?x ?y)
  :precondition (and (tutuyor ?x) (bos ?y))
  :effect (and (uzerinde ?x ?y) (bos ?x) (el-bos)
               (not (tutuyor ?x)) (not (bos ?y))))
```

Soru işaretiyle başlayan `?x` ve `?y` şemanın değişkenleridir. `:effect` bölümünde `not` ile yazılanlar silme listesini, diğerleri ekleme listesini oluşturur. Bu dilde yazılmış bir problemi, PDDL okuyabilen herhangi bir planlayıcıya verebilirsiniz.

## Klasik planlamanın ötesi

Klasik planlamanın varsayımları gerçek dünyada çoğu zaman bozulur. Her varsayım gevşetildiğinde ayrı bir planlama türü ortaya çıkar:

| Bozulan varsayım | Planlama türü | Temel fikir |
| --- | --- | --- |
| Eylemlerin sonucu kesin değil | Olasılıksal planlama | Plan bir eylem dizisi değil, her durumda ne yapılacağını söyleyen bir kuraldır. Beklenen fayda en büyük yapılır. Ayrıntısı [Karar verme](./decision-making) konusundadır |
| Dünya tam gözlenemiyor | Koşullu planlama (**conditional planning**) | Planın içinde "algılayıcı şunu gösterirse bunu yap" dalları bulunur |
| Problem çok büyük ve katmanlı | Hiyerarşik görev ağları (**hierarchical task network**, **HTN**) | "Taşın" gibi büyük bir görev, "kutuları topla, kamyonu yükle, yola çık" gibi alt görevlere bölünür |
| Eylemler süre alıyor, kaynaklar sınırlı | Zamanlama (**scheduling**) | Hangi eylemin ne zaman başlayacağı, kaynak kısıtlarıyla birlikte hesaplanır. Bu kısım çoğu zaman bir [kısıt sağlama problemi](./constraint-satisfaction) olarak çözülür |
| Dünya plan yürütülürken değişiyor | Plan izleme ve yeniden planlama | Ajan her adımdan sonra dünyayı gözler. Beklenmedik bir şey olursa planı onarır ya da yeniden kurar |

Son satır, planlamayı [Hedef tabanlı ajanlar](./goal-based-agents) konusuna bağlar. Hedef tabanlı bir ajan, hedefine ulaşmak için plan kuran ve bu planı yürüten bir ajandır. Plan, ajanın kafasındaki bir modele göre kurulur. Dünya bu modelden saparsa, iyi bir ajan bunu fark edip yeniden plan yapar.

::: danger Model dünyadan saparsa plan zarar verebilir
Bir planlayıcının ürettiği plan, yalnızca ona verilen eylem modeline göre doğrudur. Bir depo robotu "koridor boş" olgusunu başlangıçta doğru kabul edip planını ona göre kurduysa ve yürütme sırasında algılayıcılarına hiç bakmıyorsa, koridora sonradan giren bir insana çarpabilir. Fiziksel dünyada çalışan sistemlerde plan her adımda gözlemlerle karşılaştırılmalı ve güvenlik kuralları plandan bağımsız, her zaman çalışan bir katmanda tutulmalıdır. Bu katmanlı yapı [Ajan mimarileri](./agent-architectures) ve [Otonom sistemler](./autonomous-systems) konularında ele alınır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Planlama | Planning | Başlangıçtan hedefe götüren eylem dizisini bulma |
| Plan | Plan | Planlayıcının ürettiği eylem dizisi |
| Klasik planlama | Classical planning | Tam gözlem, belirlenimci eylemler ve durağan dünya varsayan planlama |
| Alandan bağımsız planlayıcı | Domain-independent planner | Problemin tanımı değiştirilerek her alanda çalışan planlayıcı |
| Olgu | Fact | Doğru ya da yanlış olabilen kısa önerme |
| Kapalı dünya varsayımı | Closed-world assumption | Durumda yazmayan her olgunun yanlış sayılması |
| Ön koşul | Precondition | Eylemin yapılabilmesi için doğru olması gereken olgu |
| Ekleme / silme listesi | Add / delete list | Eylemin doğru / yanlış yaptığı olgular |
| Çerçeve problemi | Frame problem | Bir eylemin neyi değiştirmediğini yazmanın güçlüğü |
| İleri arama | Forward search, progression | Başlangıçtan uygulanabilir eylemlerle ilerleyen arama |
| Geri arama | Backward search, regression | Hedeften, onu sağlayan eylemlere doğru giden arama |
| Eylem şeması | Action schema | Değişkenli eylem kalıbı |
| Somutlaştırma | Grounding | Şemadaki değişkenlere somut nesneler yerleştirme |
| Bloklar dünyası | Blocks world | Blokları üst üste dizmeye dayanan klasik örnek problem |
| Sussman anomalisi | Sussman anomaly | Hedefleri ayrı ayrı çözmenin işe yaramadığı bloklar dünyası örneği |
| Gevşetilmiş problem | Relaxed problem | Bazı kuralları kaldırılarak kolaylaştırılmış problem |
| PDDL | Planning Domain Definition Language | Planlama problemlerini yazmak için ortak dil |
| Hiyerarşik görev ağı | Hierarchical task network (HTN) | Büyük görevleri alt görevlere bölerek planlama |

## Özet

::: tip Özet
- Planlama, başlangıç durumundan hedefe götüren eylem dizisini bulmaktır. Durumlar ve eylemler açık bir dille yazıldığı için tek bir planlayıcı pek çok problemde çalışır.
- Klasik planlama tam gözlem, belirlenimci eylemler, durağan dünya ve tek ajan varsayar.
- Bir durum, doğru olguların kümesidir. Yazılmayan her olgu yanlıştır.
- STRIPS (Fikes ve Nilsson, 1971) eylemi üç listeyle tarif eder: ön koşullar, ekleme listesi, silme listesi. Listelerde geçmeyen olgular değişmez. Bu, çerçeve problemine pratik bir cevaptır.
- İleri aramalı planlayıcı, genişlik öncelikli aramayı olgu kümeleri üzerinde çalıştırır ve en kısa planı bulur.
- Eylem şemaları, değişkenli kalıplardır ve somutlaştırılarak gerçek eylemlere dönüşür.
- Sussman anomalisi, hedefleri ayrı ayrı çözüp birleştirmenin her zaman işe yaramadığını gösterir.
- Silme listelerini yok saymak gibi gevşetmeler, planlayıcıya güçlü sezgiler verir. PDDL, bugünkü planlayıcıların ortak dilidir.
:::

## Kaynaklar

- [Wikipedia: Stanford Research Institute Problem Solver (STRIPS)](https://en.wikipedia.org/wiki/Stanford_Research_Institute_Problem_Solver)
- [Wikipedia: Shakey the robot](https://en.wikipedia.org/wiki/Shakey_the_robot)
- [Wikipedia: Sussman anomaly](https://en.wikipedia.org/wiki/Sussman_anomaly)
- [Wikipedia: Planning Domain Definition Language](https://en.wikipedia.org/wiki/Planning_Domain_Definition_Language)
- [Stanford Encyclopedia of Philosophy: The Frame Problem](https://plato.stanford.edu/entries/frame-problem/)
- [Wikipedia: Automated planning and scheduling](https://en.wikipedia.org/wiki/Automated_planning_and_scheduling)
