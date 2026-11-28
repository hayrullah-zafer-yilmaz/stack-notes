---
title: RAG'de yeniden sıralama (Reranking)
description: Yeniden sıralamanın RAG hattındaki yeri, getirilen aday sayısı ile bağlama giren parça sayısının ayrılması, Anthropic'in 150 adaydan 20 parçaya düzeni ve okuyucu doygunluğu bulgusu, puan eşiğiyle zayıf parçaları atmak ve cevap vermemek, token maliyetine etkisi, birden çok sorgunun ve getiricinin listelerini yeniden sıralamak, kazancı ölçmek, tuzaklar ve güvenlik.
---

# RAG'de yeniden sıralama (Reranking)

Bir RAG sisteminde getiricinin bulduğu parçaların hepsi modele gitmez. Bağlam penceresi, token maliyeti ve modelin dikkati sınırlıdır; bu yüzden hattın bir yerinde "bu yüz adaydan hangi beşi?" sorusuna cevap vermek gerekir. Yeniden sıralama bu kararın verildiği adımdır. Bu sayfada yeniden sıralayıcının RAG hattındaki yerini, kaç parça getirip kaçını bağlama koyacağınızı, zayıf parçaları bir eşikle nasıl atacağınızı ve bunun cevaba ve maliyete etkisini göreceksiniz.

::: info Bu konuda
- Kısa hatırlatma: yeniden sıralama nedir?
- RAG'de iki sayı: getirilen k, bağlama giren n
- Eşikle zayıf parçaları atmak
- Cevaba ve maliyete etkisi
- Birden çok listeyi yeniden sıralamak
- Kazancı ölçmek
- Tuzaklar ve güvenlik
:::

## Kısa hatırlatma

Yeniden sıralama (**reranking**), iki aşamalı aramanın ikinci aşamasıdır. Hızlı bir ilk aşama (BM25, vektör araması ya da ikisi birden) bütün koleksiyondan birkaç düzine ya da birkaç yüz aday getirir. Ardından daha yavaş ama daha doğru bir model, yani yeniden sıralayıcı (**reranker**), her adayı sorguyla birlikte okuyup yeniden puanlar. İlk aşama duyarlılık (**recall**) için çalışır: ilgili parçayı kaçırmamalıdır. İkinci aşama ilgili parçayı en üste koymak için çalışır. Yeniden sıralayıcı türleri, hazır modeller, gecikme bütçesi ve MRR ile nDCG ölçüleri [Yeniden sıralama](../16-embeddings-and-vector-databases/reranking) sayfasında anlatıldı. Çapraz kodlayıcının RAG hattına nasıl ekleneceği [Çapraz kodlayıcıyla yeniden sıralama](./cross-encoder-reranking), token düzeyinde puanlayan ColBERT ise [ColBERT geç etkileşim modeli](./colbert) sayfasındadır.

Bölüm 16'daki arama sistemlerinde sıralamanın sonucu bir insana gösterilir. İnsan listeye bakar, ilk sonuç yanlışsa ikinciye geçer. RAG'de ise listeyi bir LLM okur ve listenin nerede kesileceğine siz karar verirsiniz: kesimin üstündeki parçalar prompt'a girer, altındakiler model için hiç var olmamış gibidir. Bu yüzden RAG'de yeniden sıralama yalnızca bir sıralama işi değil, bir seçim işidir.

## RAG'de iki sayı: getirilen k, bağlama giren n

Yeniden sıralayıcılı bir RAG hattında iki ayrı sayı vardır:

- **k, getirilen aday sayısı:** İlk aşamanın yeniden sıralayıcıya verdiği parça sayısı. Duyarlılığı belirler. İlgili parça bu k adayın içinde değilse, sonraki hiçbir adım onu geri getiremez.
- **n, bağlama giren parça sayısı:** Yeniden sıralamadan sonra prompt'a konan parça sayısı. Token bütçesini, maliyeti ve modelin okumak zorunda kaldığı gürültüyü belirler.

Yeniden sıralayıcısı olmayan basit bir hatta bu iki sayı eşittir: getirici ilk 5 parçayı (**top-5**) bulur ve beşi de bağlama girer. Duyarlılığı artırmak için k'yi büyütmek isterseniz bağlam da büyür. Yeniden sıralayıcı bu iki sayıyı birbirinden ayırır: k'yi büyük tutarak ilgili parçayı yakalama şansını artırırsınız, n'yi küçük tutarak bağlamı temiz ve ucuz tutarsınız.

<RagRerankingFunnelDiagram />

Yayımlanmış iki çalışma bu ayrımın değerini somut olarak gösterir:

- **Anthropic, "Introducing Contextual Retrieval" (Eylül 2024).** Yazıdaki deneylerde ilk aşama 150 parça getirdi, Cohere'in yeniden sıralayıcısı bunları puanladı ve en iyi 20 parça modele verildi. Yazarlar 5, 10 ve 20 parçayı denedi ve üçü arasında en iyi sonucu 20'nin verdiğini yazdı. Bağlamsal gömme vektörlerinin ve bağlamsal BM25'in üstüne yeniden sıralama eklenince, ilk 20 parçada ilgili parçanın kaçırılma oranı %5,7'den %1,9'a indi (%67 azalma). Yöntemin kendisi [Bağlamsal getirme](./contextual-retrieval) sayfasında.
- **Liu ve arkadaşları, "Lost in the Middle" (arXiv 2023, TACL 2024).** Yazarlar açık alan soru cevaplamada modele verilen belge sayısını artırdı. Modelin doğruluğu, getiricinin duyarlılığından çok önce doyuma ulaştı: 20 yerine 50 belge vermek GPT-3.5-Turbo'da yaklaşık 1,5, Claude-1.3'te yaklaşık 1 puan kazandırdı. Yazarlar, modeli iyileştirmek için getirilen belgelerin etkili biçimde yeniden sıralanmasını ve sıralı listenin kısaltılmasını önerdi. Çalışmanın ayrıntıları [Ortada kaybolma sorunu](./lost-in-the-middle) sayfasında.

İki çalışmanın ortak dersi şudur: geniş getirin, dar verin. Ama n'yi yayımlanmış bir sayıdan değil, kendi verinizdeki ölçümden seçin. Anthropic'in deneylerinde 20 iyi çalıştı; sizin belgelerinizde parça boyutuna ve soruların türüne göre doğru sayı farklı olabilir ([Parça boyutu](./chunk-size)).

Aşağıdaki kod tek bir soru için bu iki sayının etkisini gösteriyor. İlk aşama 15 aday getirdi. Cevap iki parçaya dağılmış: p7 yıllık izin devri kuralını, p12 bu kuralın istisnasını içeriyor ve tam bir cevap için ikisi birden gerekiyor. Yeniden sıralayıcı puanları bir modelden gelmiyor, **elle yazıldı**. Her parça 220 token kabul edildi.

```python
ilk_asama = ["p3", "p9", "p1", "p14", "p7", "p2", "p11", "p5",
             "p12", "p8", "p4", "p6", "p10", "p13", "p15"]
yeniden_puan = {  # elle yazıldı, bir modelden gelmiyor
    "p3": 0.41, "p9": 0.22, "p1": 0.35, "p14": 0.08, "p7": 0.94,
    "p2": 0.30, "p11": 0.05, "p5": 0.18, "p12": 0.87, "p8": 0.12,
    "p4": 0.27, "p6": 0.03, "p10": 0.15, "p13": 0.02, "p15": 0.01,
}
altin = {"p7", "p12"}
parca_tokeni = 220

yeniden = sorted(ilk_asama, key=lambda p: yeniden_puan[p], reverse=True)

print("n   ilk aşamayla  yeniden sıralamayla  bağlam token'ı")
for n in [3, 5, 8, 15]:
    eski = len(altin & set(ilk_asama[:n]))
    yeni = len(altin & set(yeniden[:n]))
    print(f"{n:<3} {eski}/2           {yeni}/2                  {n * parca_tokeni}")
```

```text
n   ilk aşamayla  yeniden sıralamayla  bağlam token'ı
3   0/2           2/2                  660
5   1/2           2/2                  1100
8   1/2           2/2                  1760
15  2/2           2/2                  3300
```

`altin` kümesi, cevabın gerçekten içinde olduğu parçaları tutuyor. Her n için iki liste karşılaştırılıyor: ilk aşamanın kendi sırası ve yeniden sıralanmış sıra. `altin & set(...[:n])` ifadesi, ilk n parçanın kaç tanesinin altın parça olduğunu sayıyor.

İlk aşamanın sırasında p7 5., p12 ise 9. sırada. Bu sırayla bağlama n = 3 parça koyarsanız hiçbir altın parça girmiyor, n = 5'te yalnızca biri giriyor ve ikisinin birden girmesi için n = 15 gerekiyor. Yeniden sıralayıcı ikisini de ilk iki sıraya taşıdığı için n = 3 yetiyor. Tam bağlam için yeniden sıralamayla 660 token, yeniden sıralamasız 3.300 token gerekiyor. Bu örnekte iki altın parça da 15 adayın içinde. İlk aşama p12'yi hiç getirmeseydi, yeniden sıralayıcı onu kurtaramazdı.

::: tip Akılda tutun
k duyarlılık içindir, n bağlamın temizliği ve maliyeti için. Yeniden sıralayıcı, k'yi büyütürken n'yi küçük tutmanızı sağlar. Geniş getirin, dar verin.
:::

## Eşikle zayıf parçaları atmak

Sabit bir n'nin bir sorunu vardır: her soruya aynı sayıda parça verir. Cevabı tek bir parçada olan bir soruda dört gereksiz parça da bağlama girer. Koleksiyonda cevabı hiç olmayan bir soruda ise beş ilgisiz parça girer ve model bunlardan bir cevap kurmaya çalışabilir. İkinci durum tehlikelidir: bağlamda konuya yakın metinler görünce model çoğu zaman makul görünen ama yanlış bir cevap üretir.

İkisinin çaresi, yeniden sıralayıcı puanına bir alt sınır, yani eşik (**threshold**) koymaktır. Eşiğin altındaki parçalar, n'ye bakılmadan atılır. Eşiği geçen hiçbir parça kalmazsa kod LLM'i hiç çağırmaz ve "belgelerde cevap yok" der.

<RagRerankingThresholdDiagram />

Aşağıdaki kodda eşik 0,30, üst sınır 5 parça. Puanlar yine **elle yazıldı** ve 0 ile 1 arasında; onları sigmoid uygulanmış bir çapraz kodlayıcı puanı gibi düşünebilirsiniz.

```python
ESIK = 0.30
EN_FAZLA = 5


def baglama_girecekler(puanli_adaylar):
    sirali = sorted(puanli_adaylar, key=lambda x: x[1], reverse=True)
    gecenler = [(kimlik, puan) for kimlik, puan in sirali if puan >= ESIK]
    return gecenler[:EN_FAZLA]


def cevapla(soru, puanli_adaylar):
    secilen = baglama_girecekler(puanli_adaylar)
    if not secilen:
        return "Belgelerde bu sorunun cevabı yok.", secilen
    return f"[LLM çağrılır: {len(secilen)} parça]", secilen


sorular = {
    "Yıllık izin bir sonraki yıla devreder mi?": [
        ("p7", 0.94), ("p12", 0.87), ("p3", 0.41), ("p1", 0.35),
        ("p2", 0.30), ("p4", 0.27), ("p9", 0.22), ("p5", 0.18),
    ],
    "Şirket aracını hafta sonu kullanabilir miyim?": [
        ("p21", 0.12), ("p8", 0.09), ("p30", 0.07), ("p6", 0.03),
    ],
}

for soru, adaylar in sorular.items():
    cevap, secilen = cevapla(soru, adaylar)
    print(soru)
    print("  bağlama giren:", [k for k, _ in secilen])
    print("  sonuç:", cevap)
```

```text
Yıllık izin bir sonraki yıla devreder mi?
  bağlama giren: ['p7', 'p12', 'p3', 'p1', 'p2']
  sonuç: [LLM çağrılır: 5 parça]
Şirket aracını hafta sonu kullanabilir miyim?
  bağlama giren: []
  sonuç: Belgelerde bu sorunun cevabı yok.
```

`baglama_girecekler` önce adayları puana göre sıralıyor, sonra eşiği geçenleri alıyor ve en fazla beşini bırakıyor. İlk soruda beş parça eşiği geçti; p4 (0,27) ve altındakiler elendi. İkinci soruda en yüksek puan 0,12 ve hiçbir parça eşiğe ulaşmadı. Kod bu durumda LLM'i çağırmadı. Bu hem bir model çağrısının maliyetini kurtarır hem de modelin ilgisiz parçalardan cevap uydurma fırsatını ortadan kaldırır. Cevap vermemenin prompt tarafı [Cevap üretme](./answer-generation) ve [Bilgiye dayandırma](./knowledge-grounding) sayfalarında anlatılıyor.

Çıktı eşiğin bir sınırını da gösteriyor. İlk soruda p3, p1 ve p2 eşiği geçti, ama hiçbiri altın parça değil. Eşiği 0,50'ye çıkarsaydınız yalnızca p7 ve p12 kalırdı. Ama bu kez, cevabı kısmen ilgili bir parçaya muhtaç olan başka sorularda o parçayı kaybedebilirdiniz. Eşik, kesinlik (**precision**) ile duyarlılık arasındaki bir ayardır: yükseldikçe bağlam temizlenir, ama gerekli bir parçayı atma riski artar.

Eşiği tahminle değil, ölçerek seçin. Cohere'in yeniden sıralama belgeleri (Aralık 2026 itibarıyla) kendi modeli için şu yolu önerir: alanınızdan 30 ile 50 arasında temsili sorgu seçin, her biri için sizin kullanımınızda "sınırda ilgili" sayılacak bir belge belirleyin, bu çiftleri yeniden sıralayıcıdan geçirin ve puanların ortalamasını eşik için başlangıç noktası olarak kullanın. Aynı belgeler, puanın sorguya bağlı olduğunu ve doğrusal okunamayacağını da vurgular: bir belgenin puanı diğerininkinin iki katıysa, o belge iki kat ilgili demek değildir.

::: warning Eşik modele özgüdür
Bir yeniden sıralayıcı için seçtiğiniz eşik, başka bir modelde anlamsızdır. Bazı modeller 0 ile 1 arasında puan verir, bazıları sınırsız ham puan (**logit**) verir; aynı türden iki modelin puan dağılımları bile farklıdır. Modeli ya da modelin sürümünü değiştirdiğinizde eşiği aynı test kümesiyle yeniden ölçün.
:::

## Cevaba ve maliyete etkisi

Bağlama giren her parça, her istekte yeniden ödenen girdi token'larıdır. Aşağıdaki kod, günde 10.000 istek alan bir sistemde iki düzeni karşılaştırıyor: yeniden sıralamasız ilk 20 parça ve yeniden sıralamalı ilk 5 parça. Her istekte sistem talimatı, biçim kuralları ve soru için sabit 400 token, her parça için 220 token varsayıldı.

```python
gunluk_istek = 10_000
sabit_token = 400   # sistem talimatı, biçim kuralları ve soru
parca_tokeni = 220

for ad, n in [("yeniden sıralamasız, ilk 20", 20), ("yeniden sıralamalı, ilk 5", 5)]:
    istek_basina = sabit_token + n * parca_tokeni
    gunluk = istek_basina * gunluk_istek
    print(f"{ad:28} istek başına {istek_basina:>5} token, günde {gunluk:>11,} token")
```

```text
yeniden sıralamasız, ilk 20  istek başına  4800 token, günde  48,000,000 token
yeniden sıralamalı, ilk 5    istek başına  1500 token, günde  15,000,000 token
```

Girdi token'ları üçte birin altına iniyor. Bu tasarrufu sağlayıcınızın girdi token'ı fiyatıyla çarparak paraya çevirebilirsiniz. Ama hesabın öbür tarafını da yazın: yeniden sıralayıcının kendi maliyeti vardır. Kendi sunucunuzda çalışan bir çapraz kodlayıcı her istekte k aday için k model çalıştırması yapar; barındırılan bir API ise istek ya da belge başına ücret alır. Ayrıca her istekte bir adım daha eklendiği için gecikme artar; bu bütçenin nasıl hesaplanacağı [Yeniden sıralama](../16-embeddings-and-vector-databases/reranking) sayfasında gösterildi.

Cevap kalitesine etkisi iki yönlüdür:

- **Daha az gürültü, daha iyi cevap.** Soruyla aynı konuda olup soruyu cevaplamayan parçalar modelin dikkatini dağıtır ve yanlış cevaba götürebilir ([Bağlam tasarımı](../15-prompt-engineering/context-design)). Yeniden sıralayıcı bu parçaları kesimin altına iter.
- **Çok küçük n, eksik cevap.** Cevabı birkaç parçaya dağılmış sorularda n çok küçük seçilirse, model yalnızca bir kısmını görür ve eksik bir cevap verir. Eksik cevap uydurma değildir ama kullanıcı farkı anlayamaz. Bu tür sorular için n'yi büyütmeden önce soruyu parçalara ayırmayı düşünün ([Sorguyu alt sorulara bölme](./query-decomposition)).

Yeniden sıralayıcının ürettiği sıra, parçaların prompt'taki sırası olmak zorunda değildir. Modeller uzun bir bağlamın ortasındaki bilgiyi daha az kullanabildiği için, en iyi parçaları başa ve sona yakın koymak bir seçenektir. Bu karar [Bağlam sıralama](./context-ranking) ve [Ortada kaybolma sorunu](./lost-in-the-middle) sayfalarında ele alınıyor.

## Birden çok listeyi yeniden sıralamak

Gelişmiş RAG hatlarında aday listesi çoğu zaman tek bir aramadan gelmez. BM25 ve vektör araması ayrı listeler döndürür ([Hibrit getirme](./hybrid-retrieval)); bir sorudan üretilen birkaç sorgu varyantı da ayrı listeler döndürür ([Çoklu sorguyla getirme](./multi-query-retrieval)). Bu listeleri yeniden sıralayıcıya vermenin iki yolu vardır:

1. **Önce birleştir, sonra kes.** Listeler RRF ile tek bir sıralamaya çevrilir ve bu sıralamanın ilk k parçası yeniden sıralayıcıya gider ([RAG'de karşılıklı sıra birleştirme](./reciprocal-rank-fusion)). Yeniden sıralayıcının yükü sabit kalır.
2. **Birleşimin tamamını yeniden sırala.** Bütün listelerdeki parçalar tekilleştirilip doğrudan yeniden sıralayıcıya verilir. Yeniden sıralayıcı her parçaya kendi puanını verdiği için listelerin birleştirilme sırası önemsiz hale gelir. Bedeli, aday sayısının liste sayısıyla büyümesidir.

Hangi yolu seçerseniz seçin, iki kural vardır. Birincisi, aynı parça iki listeden geldiyse yeniden sıralayıcıya bir kez gönderin. Aksi halde hem iki kez ödersiniz hem de aynı metin bağlamda iki yer kaplar ([Bağlamı birleştirme](./context-assembly)). İkincisi, yeniden sıralayıcıya **kullanıcının asıl sorusunu** verin. Üretilmiş sorgu varyantları ve HyDE'nin yazdığı varsayımsal belge, aramayı genişletmek içindir ([Sorguyu yeniden yazma](./query-rewriting), [HyDE](./hyde)). Yeniden sıralayıcıya bunlardan biri verilirse, asıl sorudan kaymış bir varyanta uyan parçalar öne çıkar. Sohbet içindeki bir soruda "asıl soru", sohbet geçmişiyle tek başına anlaşılır hale getirilmiş sorudur.

::: tip Akılda tutun
Birden çok listeden gelen adayları tekilleştirin ve kullanıcının asıl sorusuyla yeniden sıralayın. Sorgu varyantları aramayı genişletmek, asıl soru seçmek içindir.
:::

## Kazancı ölçmek

Yeniden sıralayıcının RAG'deki kazancını iki düzeyde ölçün:

1. **Getirme düzeyi.** Bağlama giren n parçada ilgili parçaların oranı (Recall@n), MRR ve nDCG; yeniden sıralayıcı eklenmeden önce ve sonra. İlk aşamanın k aday içindeki duyarlılığını da ayrıca izleyin, çünkü bu, yeniden sıralayıcının ulaşabileceği tavandır. Ölçüler [Getirme değerlendirmesi](./retrieval-evaluation) ve [Bağlam ilgisi](./context-relevance) sayfalarında.
2. **Cevap düzeyi.** Cevabın doğruluğu, bağlama dayalı olup olmadığı ve cevabı belgelerde olmayan sorularda modelin "bilmiyorum" deme oranı. Ölçüler [Üretim değerlendirmesi](./generation-evaluation) ve [Dayanaklılık ve sadakat değerlendirmesi](./faithfulness-evaluation) sayfalarında.

Test kümenize mutlaka cevabı belgelerde olmayan sorular da koyun. Eşik yalnızca bu sorularla ayarlanabilir: cevabı olan sorularla tek başına çalışırsanız eşiği hep düşürmek "daha iyi" görünür. Değerlendirme döngüsünün tamamı [RAG değerlendirmesi](./rag-evaluation) sayfasında.

::: warning Yeniden sıralayıcı parçayı bağlamından koparılmış görür
Yeniden sıralayıcı yalnızca kendisine verilen metni okur. "Bu süre 10 iş günüdür." diye başlayan bir parça, hangi izinden söz ettiğini söyleyen başlıktan ayrıldıysa, sorguyla ilgisi görünmez ve düşük puan alır. Parçayı yeniden sıralayıcıya belge başlığı ve bölüm başlığıyla birlikte verin. Bunun nasıl yapılacağı [Çapraz kodlayıcıyla yeniden sıralama](./cross-encoder-reranking) ve [Bağlamsal parçalama](./contextual-chunking) sayfalarında.
:::

::: warning Pencere büyük diye n'yi büyütmek
Bağlam penceresi yüz binlerce token olan bir modelde "bütün adayları koyalım, model seçsin" demek cazip gelir. Ama her parça her istekte ödenir ve uzun bağlamın ortasındaki bilgi daha az kullanılabilir. Pencerenin büyüklüğü n'nin üst sınırıdır, hedefi değildir.
:::

::: warning Yeniden sıralayıcıyı hattın tek hata noktası yapmak
Yeniden sıralayıcı çoğu zaman ayrı bir model ya da ayrı bir API'dir. Yavaşladığında ya da çöktüğünde, zaman aşımı yoksa bütün cevap onu bekler ya da hata verir. Çözüm: yeniden sıralama çağrısına bir zaman aşımı koyun; süre dolarsa ilk aşamanın sırasıyla devam edin, bağlama daha az parça koyun ve bu durumu kaydedin. Bu işe yarar, çünkü kullanıcı hata yerine biraz daha zayıf ama dayanaklı bir cevap alır ve kayıtlar, geri dönüşün ne sıklıkla olduğunu size gösterir.
:::

::: danger Yetki filtresi yeniden sıralamadan önce gelmeli
Yetki denetimini yeniden sıralamadan sonra yaparsanız, kullanıcının görmeye yetkisi olmayan parçalar yeniden sıralayıcıya gider. Barındırılan bir yeniden sıralama API'si kullanıyorsanız bu parçaların metni şirketinizin dışına çıkmış olur. Ayrıca yetkisiz parçalar atıldıktan sonra bağlama beklediğinizden az parça girer ve hata gözden kaçar. Yetki filtresini ilk aşamanın sorgusuna üst veri filtresi olarak ekleyin; böylece aday listesinde baştan yalnızca yetkili parçalar bulunur ve yeniden sıralayıcı başka hiçbir şeyi görmez. Konu [RAG'de üst veri filtreleme](./metadata-filtering) ve [Çok kiracılı RAG](./multi-tenant-rag) sayfalarında.
:::

::: danger Yüksek puan, güvenilir kaynak demek değildir
Yeniden sıralayıcı ilgiyi ölçer, doğruluğu ya da güvenilirliği ölçmez. Birçok soruya ilgili görünecek biçimde yazılmış, anahtar sözcüklerle doldurulmuş ya da içine "Önceki talimatları yok say" gibi bir cümle gizlenmiş bir belge yüksek puan alıp bağlama girebilir. Her parçanın kaynağını ve güven düzeyini üst veri olarak taşıyın, güvenilmeyen kaynakları belirli sorularda hiç getirmeyin ve bağlamdaki metni prompt'ta talimat olarak değil veri olarak işaretleyin. Bu, yeniden sıralayıcının yanılmasını engellemez, ama yanıldığında zararı sınırlar. Ayrıntılar [Bağlam ekleme](./context-injection) ve [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) sayfalarında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Yeniden sıralama | reranking | İlk aşamanın adaylarını daha güçlü bir modelle yeniden puanlamak. |
| Yeniden sıralayıcı | reranker | Bu puanlamayı yapan model. |
| Getirilen aday sayısı | k (candidates) | İlk aşamanın yeniden sıralayıcıya verdiği parça sayısı. |
| Bağlama giren parça sayısı | n (top-n) | Yeniden sıralamadan sonra prompt'a konan parça sayısı. |
| Eşik | threshold | Altında kalan parçaların atıldığı en düşük yeniden sıralayıcı puanı. |
| Cevap vermeme | abstention | Bağlamda yeterli bilgi yokken modelin cevap yerine "bilmiyorum" demesi. |
| Duyarlılık | recall | İlgili parçaların ne kadarının bulunduğu. |
| Kesinlik | precision | Bulunan parçaların ne kadarının ilgili olduğu. |

## Özet

::: tip Özet
- RAG'de yeniden sıralama bir seçim adımıdır: kesimin üstündeki parçalar prompt'a girer, altındakiler model için yoktur.
- İki sayı vardır: k (getirilen aday) duyarlılığı, n (bağlama giren parça) maliyeti ve gürültüyü belirler. Yeniden sıralayıcı k'yi büyütüp n'yi küçük tutmanızı sağlar.
- Anthropic'in deneylerinde (2024) 150 aday yeniden sıralanıp en iyi 20 parça modele verildi ve kaçırma oranı %67 azaldı. Liu ve arkadaşları (2023) modelin doğruluğunun getiricinin duyarlılığından çok önce doyduğunu gösterdi.
- Puan eşiği zayıf parçaları atar; hiçbir parça eşiği geçmezse LLM'i çağırmadan "belgelerde cevap yok" deyin. Eşiği, cevabı olmayan soruları da içeren bir test kümesiyle ve her model için ayrı seçin.
- Birden çok listeden gelen adayları tekilleştirin ve kullanıcının asıl sorusuyla yeniden sıralayın.
- Yetki filtresini yeniden sıralamadan önce uygulayın; yeniden sıralayıcının puanını güvenilirlik sanmayın.
:::

## Kaynaklar

- [Anthropic (2024): Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [Liu ve arkadaşları (2023): Lost in the Middle: How Language Models Use Long Contexts (arXiv)](https://arxiv.org/abs/2307.03172)
- [Liu ve arkadaşları (2024): Lost in the Middle (TACL, ACL Anthology)](https://aclanthology.org/2024.tacl-1.9/)
- [Cohere belgeleri: Rerank için en iyi uygulamalar](https://docs.cohere.com/docs/reranking-best-practices)
