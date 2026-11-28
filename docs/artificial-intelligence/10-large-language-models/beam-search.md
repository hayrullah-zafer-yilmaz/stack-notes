---
title: Işın araması (Beam Search)
description: Işın aramasının fikri, ışın genişliği, logaritmik olasılıkların toplanması, genişlik 2 ile küçük bir ağaçta adım adım izleme ve açgözlü kod çözmeyle karşılaştırma, Python ile ışın araması, Bölüm 3'teki arama algoritmalarıyla bağı, uzunluk cezası, maliyet ve sohbet modellerinin ışın aramasını neden nadiren kullandığı.
---

# Işın araması (Beam Search)

[Açgözlü kod çözme](./greedy-decoding) her adımda yalnızca en olası token'ı seçer ve geri dönmez. Işın araması (**beam search**) ise aynı anda birkaç aday metni birlikte taşır ve her adımda bunların en umut verici olanlarını tutar. Bu sayfada ışın aramasını küçük bir olasılık ağacında adım adım izleyecek, Python ile yazacak, [Arama algoritmaları](../03-fundamentals/search-algorithms) konusundaki aramalarla bağını kuracak ve bugünkü sohbet modellerinin onu neden nadiren kullandığını göreceksiniz.

::: info Bu konuda
- Açgözlü kod çözmenin kör noktası
- Işın genişliği ve dizi puanı: olasılıkları çarpmak, logaritmaları toplamak
- Genişlik 2 ile küçük bir ağaçta adım adım izleme
- Python ile ışın araması; genişlik 1, 2 ve 3'ün karşılaştırması
- Bölüm 3'teki arama algoritmalarıyla bağ
- Uzunluk sorunu ve uzunluk cezası
- Maliyet ve sohbet modellerinin ışın aramasını neden nadiren kullandığı
:::

## Açgözlü kod çözmenin kör noktası

Bir LLM metni token token üretir. Token, modelin metni böldüğü parçadır (Türkçe kaynaklarda "belirteç"): bir kelime, bir kelimenin parçası ya da bir noktalama işareti olabilir. Model her adımda sözlüğündeki her token için bir olasılık verir. Bu olasılıkların nasıl hesaplandığı [Token olasılığı](./token-probability) konusunda anlatılır.

Bir dizinin, yani art arda gelen token'ların olasılığı, her adımdaki olasılıkların çarpımıdır. "Kahvaltıda" diye başlayan bir cümlede model önce "peynir"i 0,35 olasılıkla, sonra "peynir"den sonra "yedim"i 0,60 olasılıkla seçiyorsa, "peynir yedim" devamının olasılığı 0,35 × 0,60 = 0,21'dir.

Açgözlü kod çözme her adımda o adımın en olası token'ını seçer. Sorun şudur: ilk adımda en olası görünen token, sonrasında zayıf devamlara açılabilir. İlk adımda biraz daha az olası olan bir token ise çok güçlü bir devama açılabilir. Açgözlü yöntem ilk adımda karar verdiği için ikinci yolu hiç görmez.

Bu durum [Sezgisel arama](../03-fundamentals/heuristic-search) konusundaki tepe tırmanmaya benzer: sisli bir dağda her adımda en çok yukarı çıkaran adımı atan yürüyüşçü, daha yüksek bir tepeye giden yolu kaçırabilir.

## Fikir: en iyi k adayı birlikte taşımak

Işın araması tek bir aday yerine **k** adayı birlikte taşır. k'ye ışın genişliği (**beam width** ya da **beam size**) denir. Her adımda şunlar yapılır:

1. Elinizdeki k adayın her birini, olası her token'la bir adım uzatın.
2. Ortaya çıkan bütün yeni adayları dizi puanlarına göre sıralayın.
3. En iyi k tanesini tutun, gerisini atın.

Tutulan adaylara ışın (**beam**) ya da hipotez (**hypothesis**) denir. Adın kaynağı bir el feneri ışığıdır: arama, ağacın tamamını değil yalnızca ışığın düştüğü dar bir şeridi aydınlatır.

k = 1 seçerseniz her adımda tek aday kalır; bu tam olarak açgözlü kod çözmedir. k büyüdükçe arama daha fazla yolu görür ama daha pahalı hale gelir.

::: tip Akılda tutun
Işın araması her adımda dizi puanı en yüksek k adayı tutar. k = 1, açgözlü kod çözmedir.
:::

### Dizi puanı: logaritmaları toplamak

Uzun bir dizinin olasılığı, birden küçük yüzlerce sayının çarpımıdır ve çok hızlı küçülür. 0,5'i kendisiyle 1.100 kez çarparsanız sonuç, bilgisayarların ondalıklı sayılarla gösterebildiği en küçük değerin de altına düşer ve sıfıra yuvarlanır. Bu yüzden uygulamalar olasılıkları çarpmak yerine logaritmalarını toplar:

```text
log(p1 × p2 × p3) = log(p1) + log(p2) + log(p3)
```

Logaritma sırayı korur: daha olası dizi, daha büyük (sıfıra daha yakın) bir log-olasılık toplamına sahiptir. Olasılıklar 1'den küçük olduğu için logaritmaları negatiftir. 0,21'in doğal logaritması yaklaşık −1,56'dır. Hugging Face transformers kütüphanesindeki ışın araması da dizi puanını log-olasılıkların toplamı olarak tutar.

## Genişlik 2 ile adım adım

Aşağıdaki ağaç "Kahvaltıda" ile başlayan iki kelimelik devamları gösterir. Olasılıklar uydurmadır ve elle seçilmiştir.

<LlmBeamSearchTreeDiagram />

**Adım 1.** Kökün üç çocuğu vardır: çay (0,40), peynir (0,35), simit (0,25). Işın genişliği 2 olduğu için en iyi iki aday tutulur: çay ve peynir. simit atılır. Bu andan sonra simit'in devamları **hiç hesaplanmaz**.

**Adım 2.** Tutulan iki aday uzatılır. Beş yeni aday çıkar ve dizi olasılıklarına göre sıralanır:

| Aday | Hesap | Dizi olasılığı | Sonuç |
| --- | --- | --- | --- |
| peynir yedim | 0,35 × 0,60 | 0,2100 | tutuldu (1.) |
| çay içtim | 0,40 × 0,40 | 0,1600 | tutuldu (2.) |
| çay ve | 0,40 × 0,35 | 0,1400 | atıldı |
| peynir ve | 0,35 × 0,40 | 0,1400 | atıldı |
| çay demledim | 0,40 × 0,25 | 0,1000 | atıldı |

Arama burada biter ve en yüksek puanlı aday seçilir: **peynir yedim** (0,21).

Açgözlü kod çözme ise ilk adımda en olası token olan çay'ı seçer, ikinci adımda çay'ın en olası devamı olan içtim'i seçer: **çay içtim** (0,16). Işın araması daha olası bir dizi bulmuştur, çünkü ilk adımda ikinci sıradaki peynir'i elde tutmuştur.

Ağaçta bir ders daha var. Simit'in altındaki **simit aldım** devamının olasılığı 0,25 × 0,95 = 0,2375'tir; bu, bütün ağaçtaki en olası dizidir. Işın araması onu bulamaz, çünkü simit ilk adımda budanmıştır. Işın araması açgözlüden daha iyi olabilir, ama **en iyiyi bulmayı garanti etmez**.

## Python ile ışın araması

Aynı ağacı Python sözlüğü olarak yazalım. Anahtarlar, o ana kadarki token'ları tutan demetlerdir (**tuple**). `()` boş demettir ve kökü temsil eder. Değerler, o önekten sonra gelebilecek token'ların olasılıklarıdır:

```python
import math

agac = {
    (): {"çay": 0.40, "peynir": 0.35, "simit": 0.25},
    ("çay",): {"içtim": 0.40, "ve": 0.35, "demledim": 0.25},
    ("peynir",): {"yedim": 0.60, "ve": 0.40},
    ("simit",): {"aldım": 0.95, "yedim": 0.05},
}

def isin_aramasi(genislik, adim=2):
    isinlar = [((), 0.0)]
    for n in range(1, adim + 1):
        adaylar = []
        for onek, log_p in isinlar:
            for token, p in agac[onek].items():
                adaylar.append((onek + (token,), log_p + math.log(p)))
        adaylar.sort(key=lambda a: a[1], reverse=True)
        isinlar = adaylar[:genislik]
        print(f"  adım {n}: " + " | ".join(
            f"{' '.join(o)} {math.exp(lp):.4f}" for o, lp in isinlar))
    return isinlar[0]

for genislik in (1, 2, 3):
    print(f"ışın genişliği {genislik}:")
    onek, log_p = isin_aramasi(genislik)
    print(f"  sonuç: {' '.join(onek)} (olasılık {math.exp(log_p):.4f})")
```

```text
ışın genişliği 1:
  adım 1: çay 0.4000
  adım 2: çay içtim 0.1600
  sonuç: çay içtim (olasılık 0.1600)
ışın genişliği 2:
  adım 1: çay 0.4000 | peynir 0.3500
  adım 2: peynir yedim 0.2100 | çay içtim 0.1600
  sonuç: peynir yedim (olasılık 0.2100)
ışın genişliği 3:
  adım 1: çay 0.4000 | peynir 0.3500 | simit 0.2500
  adım 2: simit aldım 0.2375 | peynir yedim 0.2100 | çay içtim 0.1600
  sonuç: simit aldım (olasılık 0.2375)
```

Kodu adım adım okuyalım:

- `isinlar` listesi, her biri (önek, log-olasılık toplamı) çifti olan ışınları tutar. Başta tek bir ışın vardır: boş önek ve 0 puan. log(1) = 0 olduğu için boş dizinin puanı 0'dır.
- Her adımda her ışın, `agac[onek]` içindeki her token'la uzatılır. Yeni puan, eski puana `math.log(p)` eklenerek bulunur.
- `adaylar.sort(..., reverse=True)` adayları puana göre büyükten küçüğe sıralar. `adaylar[:genislik]` en iyi `genislik` tanesini tutar. Işın aramasının bütün "zekası" bu iki satırdadır.
- Ekrana yazarken `math.exp(lp)` log-olasılığı yeniden olasılığa çevirir, böylece sayıları tablodakilerle karşılaştırabilirsiniz.

Çıktı tablodaki izlemeyi doğrular. Genişlik 1 açgözlü kod çözmedir ve çay içtim'i bulur. Genişlik 2 peynir yedim'i bulur. Genişlik 3 ilk adımda hiçbir şeyi budamaz; üç dalın hepsi açılır ve en olası dizi olan simit aldım bulunur. Bu küçük ağaçta genişlik 3 bütün olasılıkları denemek demektir. Gerçek bir modelde ise sözlükte on binlerce token vardır ve bütün dizileri denemek imkansızdır; ışın araması bu yüzden vardır.

::: tip Akılda tutun
Işın genişliğini artırmak daha fazla dalı açık tutar ve daha olası diziler bulma şansını artırır, ama hiçbir genişlik, sözlüğün tamamını kapsamadıkça en iyi diziyi garanti etmez.
:::

## Arama algoritmalarıyla bağı

Işın araması, Bölüm 3'te gördüğünüz arama algoritmalarının bir akrabasıdır. Kök başlangıç durumu, her token bir eylem, her önek bir durumdur. Arama ağacı katman katman büyür; bu, [Genişlik öncelikli arama](../03-fundamentals/breadth-first-search)'nın yayılma biçimidir. Fark şudur: genişlik öncelikli arama bir katmandaki bütün düğümleri sınırda (**frontier**) tutar, ışın araması ise her katmanda yalnızca en iyi k düğümü tutar ve gerisini kalıcı olarak atar.

| Yöntem | Her katmanda tutulan | Tam mı? | En iyiyi garanti eder mi? |
| --- | --- | --- | --- |
| Genişlik öncelikli arama | Bütün düğümler | Evet | Yalnızca eşit maliyetlerde |
| Işın araması (genişlik k) | En iyi k düğüm | Hayır | Hayır |
| Açgözlü kod çözme (k = 1) | Tek düğüm | Hayır | Hayır |

Wikipedia'daki tanım da aynı çerçeveyi kullanır: ışın araması, en iyi öncelikli aramanın (**best-first search**) belleği azaltan bir değişikliğidir. Bütün kısmi çözümleri değil, yalnızca önceden belirlenmiş sayıda en iyi kısmi çözümü aday olarak tutar; bu yüzden açgözlü bir algoritmadır. Genişlik sonsuz olursa budama kalmaz ve yöntem en iyi öncelikli aramayla aynı olur; genişlik 1 olursa tepe tırmanmaya dönüşür. Budama bir hedefi atabileceği için ışın araması ne tamdır ne de en iyiyi garanti eder. Yöntemin ilk kullanımı, Bruce Lowerre'in 1976 tarihli doktora tezinde anlatılan Harpy konuşma tanıma sistemidir.

Işın aramasının değeri belleği sınırlamasıdır. [Genişlik öncelikli arama](../03-fundamentals/breadth-first-search) sayfasında gördüğünüz gibi, bütün bir katmanı tutmanın maliyeti derinlikle üstel büyür. Bir LLM'de dallanma faktörü sözlük boyutudur, yani on binlercedir. Işın araması bu patlamayı her adımda k × (sözlük boyutu) adayı sıralayıp k tanesini tutarak kontrol altına alır.

::: tip Akılda tutun
Işın araması, belleği k düğümle sınırlanmış bir genişlik öncelikli aramadır. Bedeli, tamlığı ve en iyiliği kaybetmektir.
:::

## Bitiş ve uzunluk sorunu

Gerçek üretimde diziler farklı uzunluklarda biter. Model, cümlenin bittiğini söyleyen özel bir dizi sonu token'ı (**end-of-sequence token**, EOS) üretebilir. Bu token'la biten ışın "bitmiş" sayılır ve bir kenara konur. Arama, yeterince bitmiş aday toplanınca ya da bir uzunluk sınırına gelince durur. Hugging Face'teki `early_stopping` ayarı, aramanın tam olarak ne zaman duracağını belirler: `True` ile ışın sayısı kadar bitmiş aday toplanır toplanmaz durur.

Burada bir sorun ortaya çıkar. Her yeni token puana negatif bir sayı ekler. Uzun bir dizi, her adımı çok olası olsa bile, kısa bir diziden daha düşük toplam puana sahip olur. Ham log-olasılık toplamı **kısa dizileri kayırır**.

Hugging Face bunu uzunluk cezası (**length penalty**) ile dengeler. Belgesine göre puan, dizi uzunluğunun `length_penalty` kuvvetine bölünür:

```text
puan = log-olasılık toplamı / (uzunluk ^ length_penalty)
```

Log-olasılık negatif olduğu için `length_penalty > 0` daha uzun dizileri, `length_penalty < 0` daha kısa dizileri destekler. Küçük bir örnekle görelim:

```python
import math

kisa = [0.6, 0.5]
uzun = [0.8, 0.7, 0.9, 0.8, 0.6, 0.9]

def puan(olasiliklar, uzunluk_cezasi):
    toplam = sum(math.log(p) for p in olasiliklar)
    return toplam / len(olasiliklar) ** uzunluk_cezasi

for ceza in (0.0, 1.0):
    k, u = puan(kisa, ceza), puan(uzun, ceza)
    kazanan = "kısa" if k > u else "uzun"
    print(f"uzunluk cezası {ceza}: kısa {k:.3f}, uzun {u:.3f} -> {kazanan}")
```

```text
uzunluk cezası 0.0: kısa -1.204, uzun -1.525 -> kısa
uzunluk cezası 1.0: kısa -0.602, uzun -0.254 -> uzun
```

Kısa dizi iki token'dır ve olasılığı 0,6 × 0,5 = 0,30'dur. Uzun dizi altı token'dır; her adımı 0,6 ile 0,9 arasında olasıdır, ama çarpımı yaklaşık 0,22'dir. Uzunluk cezası 0 iken (`uzunluk ** 0` her zaman 1'dir) ham toplamlar karşılaştırılır ve kısa dizi kazanır. Uzunluk cezası 1 iken toplam token sayısına bölünür; bu, token başına ortalama log-olasılıktır. Uzun dizinin her adımı daha güvenli olduğu için o kazanır.

::: warning Işın araması kısa ve kesik cevaplara yatkındır
Uzunluk cezası olmadan ışın araması, erken biten adayları kayırır. Çeviri ya da özet gibi işlerde bu, eksik ve kesik çıktılar olarak görünür. Işın aramasını kullanırken uzunluk cezasını ve bitiş ayarlarını bilinçli seçin; varsayılan değerlerin işinize uyduğunu varsaymayın.
:::

## Maliyet

Işın araması ücretsiz değildir. Genişlik k ise model her adımda k ayrı önek için çalışır. Bu çalıştırmalar aynı anda toplu (**batch**) yapılabilir, ama hesap ve bellek yine de yaklaşık k katına çıkar.

Bellek tarafında özellikle bir maliyet öne çıkar. Modeller hızlanmak için daha önce işledikleri token'larla ilgili ara sonuçları bellekte saklar; buna KV önbelleği (**KV cache**) denir ve [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda anlatılır. Her ışının kendi geçmişi olduğu için her ışın kendi önbelleğine ihtiyaç duyar.

Bir de akış (**streaming**) sorunu vardır. Sohbet uygulamaları cevabı üretildikçe ekrana yazar. Işın aramasında ise hangi ışının kazanacağı aramanın sonuna kadar belli değildir. 5. adımda önde olan ışın, 20. adımda budanabilir. Bu yüzden kullanıcıya erkenden token göstermek zordur.

## Sohbet modelleri neden nadiren kullanır?

Işın araması, makine çevirisi gibi işlerde uzun süre standart yöntemdi. Bugünkü sohbet modellerinde ise neredeyse hiç kullanılmaz. Bunun birkaç nedeni vardır.

**En olası metin, en iyi metin değildir.** Holtzman ve arkadaşlarının 2019'da yayımlanan ve ICLR 2020'de sunulan "The Curious Case of Neural Text Degeneration" makalesi bunu çarpıcı biçimde gösterir. Makalenin ilk şeklinde, 32 genişlikli ışın aramasının ürettiği metin aynı ifadeyi tekrar tekrar yazar; makale buna "dejeneratif tekrar" der. Makalenin özetine göre olasılığı en üst düzeye çıkarmayı hedefleyen kod çözme, "sıradan ve tuhaf biçimde tekrarlı" metin üretir. Makale ayrıca insan yazısının her adımda en olası kelimeyi seçmediğini, insanların zaman zaman şaşırtıcı kelimeler kullandığını gösterir. Bu çalışma, bugün yaygın olan [top-p örnekleme](./top-p-sampling) yöntemini de önerir.

**Sohbet çeşitlilik ister.** Aynı soruya her seferinde kelimesi kelimesine aynı cevabı vermek çoğu sohbet uygulamasında istenmez. Örnekleme, [sıcaklık](./temperature) ile ayarlanabilen kontrollü bir çeşitlilik sağlar. Işın araması ise deterministiktir ve "ortalama" cevaba çeker.

**Maliyet ve akış.** Yukarıda gördüğünüz gibi ışın araması k kat hesap ister ve cevabın akışla gösterilmesini zorlaştırır. Milyonlarca kullanıcıya hizmet veren bir sistem için ikisi de ciddi sorundur.

**API'lerde parametresi yoktur.** Kasım 2026 itibarıyla OpenAI'ın Chat Completions ve Responses API başvuru belgelerinde, Anthropic'in Messages API başvuru belgesinde ışın araması parametresi bulunmaz. OpenAI Chat Completions'taki `n` parametresi birden fazla cevap üretir, ama bunlar bağımsız örneklerdir; birbiriyle yarışan ışınlar değildir. Belgeye göre bütün seçeneklerin token'ları faturalanır ve yeni modeller `n`'i açıkça belirtmeyi reddeder.

::: warning Işın araması "daha akıllı" cevap demek değildir
Işın araması daha olası bir dizi bulur, daha doğru bir dizi değil. Model bir konuda yanılıyorsa, ışın araması o yanlışı daha emin bir dille yazabilir. Bir sohbet modelinin cevaplarını iyileştirmek için ışın genişliğini artırmak yerine prompt'u, örnekleme ayarlarını ya da modeli değiştirin.
:::

### Nerede hala işe yarar?

Hugging Face belgesi, ışın aramasının girdiye sıkı sıkıya bağlı (**input-grounded**) işler için en uygun olduğunu söyler: bir görüntüyü betimlemek ya da konuşmayı yazıya dökmek gibi. Bu işlerde "doğru cevap" büyük ölçüde girdide vardır ve çeşitlilik değil sadakat istenir. Makine çevirisi de aynı gruptadır; Wikipedia'ya göre birçok çeviri sistemi ışın aramasını kullanmıştır. Açık ağırlıklı modelleri Hugging Face transformers ile çalıştırırken `num_beams` parametresiyle ışın aramasını açabilirsiniz; `num_beams=1` ışın araması yok demektir.

::: tip Akılda tutun
Cevabın büyük ölçüde girdide belli olduğu işlerde (çeviri, konuşmadan yazıya, görüntü betimleme) ışın araması iyi bir seçenektir. Açık uçlu sohbet ve yaratıcı yazıda örnekleme tercih edilir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Işın araması | beam search | Her adımda dizi puanı en yüksek k adayı tutan kod çözme yöntemi. |
| Işın genişliği | beam width, beam size | Her adımda tutulan aday sayısı (k). |
| Işın, hipotez | beam, hypothesis | Arama sırasında tutulan aday dizilerden biri. |
| Log-olasılık | log-probability | Bir olasılığın logaritması; dizi puanında toplanır. |
| Budama | pruning | Umut vermeyen adayların atılması. |
| Dizi sonu token'ı | end-of-sequence (EOS) token | Modelin dizinin bittiğini bildirdiği özel token. |
| Uzunluk cezası | length penalty | Dizi puanını uzunluğa göre düzelten katsayı. |
| KV önbelleği | KV cache | Daha önce işlenen token'lara ait ara sonuçların saklandığı bellek. |
| Akış | streaming | Cevabın üretildikçe parça parça gönderilmesi. |

## Özet

::: tip Özet
- Işın araması her adımda k adayı birlikte taşır ve dizi puanı en yüksek k tanesini tutar. k = 1 açgözlü kod çözmedir.
- Dizi puanı olasılıkların çarpımıdır; sayılar çok küçüldüğü için uygulamada log-olasılıklar toplanır.
- Örnek ağaçta açgözlü kod çözme çay içtim'i (0,16), genişlik 2 peynir yedim'i (0,21) bulur. En olası dizi simit aldım (0,2375) ilk adımda budandığı için bulunamaz.
- Işın araması, her katmanda yalnızca k düğüm tutan bir genişlik öncelikli aramadır; ne tamdır ne de en iyiyi garanti eder.
- Ham puan kısa dizileri kayırır; Hugging Face bunu `length_penalty` ile dengeler.
- Maliyet yaklaşık k katıdır ve akış zorlaşır. Holtzman ve arkadaşları (2019), ışın aramasının tekrarlı ve sıradan metin ürettiğini gösterir.
- Sohbet modelleri örneklemeyi tercih eder; ışın araması çeviri, konuşma tanıma ve görüntü betimleme gibi girdiye bağlı işlerde kullanılır.
:::

## Kaynaklar

- [Wikipedia: Beam search](https://en.wikipedia.org/wiki/Beam_search)
- [Holtzman ve ark. (2019): The Curious Case of Neural Text Degeneration (arXiv)](https://arxiv.org/abs/1904.09751)
- [Hugging Face belgeleri: Generation strategies](https://huggingface.co/docs/transformers/main/en/generation_strategies)
- [Hugging Face belgeleri: Generation (GenerationConfig parametreleri)](https://huggingface.co/docs/transformers/main/en/main_classes/text_generation)
- [OpenAI API başvurusu: Create chat completion](https://developers.openai.com/api/reference/resources/chat/subresources/completions/methods/create)
