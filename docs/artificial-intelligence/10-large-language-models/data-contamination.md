---
title: Veri kirlenmesi (Data Contamination)
description: Test sorularının eğitim verisine sızması, sızma yolları ve kirlenme türleri, GPT-3'ün 13-gram yöntemi, Python ile n-gram örtüşmesi denetimi, kirli ve temiz alt kümelerin karşılaştırılması, GSM1k çalışması, kanarya dizeleri, eğitim verisinin temizlenmesi ve sonuçları okurken dikkat edilecekler.
---

# Veri kirlenmesi (Data Contamination)

Bir öğrenci sınav sorularını sınavdan önce görmüşse, aldığı not ne kadar bildiğini değil, ne kadar ezberlediğini ölçer. LLM'ler için de aynısı geçerlidir. Veri kirlenmesi (**data contamination**), bir modeli sınamak için kullanılan test sorularının ya da cevaplarının modelin eğitim verisine girmesidir. Bu sayfada kirlenmenin nasıl oluştuğunu, nasıl tespit edildiğini ve kıyaslama sonuçlarını okurken neye dikkat etmeniz gerektiğini göreceksiniz.

::: info Bu konuda
- Eğitim ve test ayrımı neden önemlidir?
- Test soruları eğitim verisine nasıl sızar?
- Kirlenme türleri: tam kopya, yalnızca soru, kaynak metin, yeniden yazım
- n-gram örtüşmesi ile kirlenme denetimi (Python)
- Kirli ve temiz alt kümeleri ayrı ölçmek
- Yeni test yazmak: GSM1k örneği
- Kanarya dizeleri ve eğitim verisinin temizlenmesi
:::

## Eğitim ve test neden ayrı tutulur?

Bir modelin gerçekten öğrenip öğrenmediğini anlamanın tek yolu, onu daha önce görmediği örneklerle sınamaktır. Bu fikir, örneklerden genelleme yapmanın temelidir: gördüğünüz örneklerden bir kural çıkarırsınız ve kuralın doğru olup olmadığını yeni örneklerde denersiniz. Tümevarımsal akıl yürütmenin genel çerçevesini [Tümevarımsal akıl yürütme](../03-fundamentals/inductive-reasoning) konusunda görmüştünüz.

LLM'ler, kıyaslama testleriyle (**benchmark**) karşılaştırılır. Kıyaslama testi, modellere sorulan standart bir soru setidir ve doğru cevap oranı bir puan olarak raporlanır. Örneğin GSM8K ilkokul düzeyinde matematik problemlerinden, MMLU ise pek çok alandan çoktan seçmeli sorulardan oluşur. Bu testler [Model değerlendirme ve doğrulama](./model-evaluation) konusunda ayrıntılı anlatılır.

Bir testin anlamlı olması için soruların modelin eğitim verisinde **bulunmaması** gerekir. Sorular eğitim verisindeyse model, cevabı akıl yürüterek değil hatırlayarak bulabilir. Puan yükselir ama modelin gerçek yeteneği değişmez.

::: tip Akılda tutun
Bir test, ancak model soruları daha önce görmediyse yeteneği ölçer. Eğitim verisinde bulunan test soruları, puanı ezberle şişirir.
:::

## Test soruları nasıl sızar?

Kimse test sorularını eğitim verisine bilerek koymaz. Sızma, web ölçeğinde veri toplamanın doğal bir yan etkisidir:

<LlmContaminationLeakDiagram />

1. **Test yayımlanır.** Araştırmacılar yeni bir testi makaleleriyle birlikte, soruları ve cevaplarıyla açık olarak yayımlar. Bu, testin herkes tarafından kullanılabilmesi için gereklidir.
2. **Sorular web'e kopyalanır.** Test dosyaları kod depolarına konur, sorular forumlarda tartışılır, çözümleri blog yazılarında anlatılır.
3. **Tarayıcılar bu sayfaları toplar.** Common Crawl gibi web arşivleri, bu sayfaları diğerleriyle birlikte arşivler.
4. **Filtrelerden geçer.** Test soruları iyi yazılmış, düzgün cümlelerdir. Kalite filtreleri onları atmaz, hatta "kaliteli" bulup tutar.
5. **Model eğitilir ve sınanır.** Model, sınandığı soruları eğitimde görmüş olur.

Bunun gerçekten olduğunu gösteren bulgular vardır. Dodge ve arkadaşları 2021'de C4 veri kümesini incelediğinde, içinde başka kıyaslama testlerinden alınmış değerlendirme örnekleri buldu. Lee ve arkadaşları da aynı yıl, C4'ün doğrulama bölümündeki örneklerin %4,6'sının eğitim bölümünde yakın bir kopyası olduğunu gösterdi. Yinelenen verinin bulunması [Yinelenen verinin ayıklanması](./data-deduplication) konusunda anlatılır.

::: warning Bilgi kesim tarihinden önce yayımlanan her test şüphelidir
Bir modelin eğitim verisi belli bir tarihe kadar toplanır. Bu tarihe bilgi kesim tarihi (**knowledge cutoff**) denir. Bu tarihten önce yayımlanmış ve web'de yaygın olarak paylaşılmış bir testin sorularının eğitim verisine girmiş olma olasılığı vardır. Bir modelin eski ve ünlü bir testteki yüksek puanını, aynı modelin kesim tarihinden sonra yazılmış bir testteki puanıyla karşılaştırmadan yorumlamayın.
:::

## Kirlenme türleri

Kirlenme her zaman "soru ve cevap aynen eğitim verisinde" demek değildir:

| Tür | Eğitim verisinde ne var? | Etkisi |
| --- | --- | --- |
| Tam kirlenme | Soru ve cevap birlikte, aynen | Model cevabı doğrudan hatırlayabilir |
| Yalnızca girdi | Soru var, cevap yok | Model soruya aşinadır ama cevabı hatırlamaz |
| Kaynak metin | Okuma sorusunun dayandığı paragraf | Model metni tanır, soru-cevap yine yenidir |
| Yeniden yazım | Sorunun başka kelimelerle ya da başka dilde yazılmış hali | Metin eşleşmesiyle bulunamaz, ama içerik aynıdır |

GPT-3 makalesi bu farkın önemini iyi gösterir. Okuma anlama testlerinde (QuAC, SQuAD2, DROP) örneklerin %90'ından fazlası kirli olarak işaretlendi. El ile incelendiğinde, eğitim verisinde bulunanın soruların dayandığı kaynak metin (genellikle Wikipedia sayfaları) olduğu, soru-cevap çiftlerinin ise bulunmadığı görüldü.

## n-gram örtüşmesiyle denetim

Kirlenmeyi bulmanın en yaygın yolu, test sorularındaki uzun kelime dizilerinin eğitim verisinde geçip geçmediğine bakmaktır. Art arda gelen n kelimelik diziye n-gram denir. "bir tren saatte 80" bir 4-gram'dır. Uzun bir n-gram'ın iki metinde tesadüfen aynı olması çok zordur. Bu yüzden 13 kelimelik bir dizi hem test sorusunda hem eğitim belgesinde geçiyorsa, büyük olasılıkla biri ötekinden kopyalanmıştır.

OpenAI, 2020'deki GPT-3 makalesinde bu yöntemi kullandı. Bir test örneği, eğitim verisindeki herhangi bir belgeyle en az bir N-gram paylaşıyorsa **kirli** (**dirty**), hiç paylaşmıyorsa **temiz** (**clean**) sayıldı. N genellikle 13'tü. Kısa örnekleri olan testlerde N, örnek uzunluğuna göre küçültüldü ama doğal dil testlerinde 8'in altına inilmedi; daha kısa dizilerde tesadüfi eşleşmeler çoğalıyordu.

Aşağıdaki kod, aynı fikri üç uydurma matematik sorusu ve üç uydurma eğitim belgesi üzerinde uygular. Sorular kısa olduğu için N = 8 seçildi:

```python
import re

def kelimeler(metin):
    return re.findall(r"\w+", metin.lower())

def ngramlar(metin, n):
    kel = kelimeler(metin)
    return {tuple(kel[i:i + n]) for i in range(len(kel) - n + 1)}

test_sorulari = {
    "S1": "Ayşe'nin 12 elması var. 5 tanesini Mehmet'e veriyor ve markete gidip 7 elma daha alıyor. Ayşe'nin kaç elması olur?",
    "S2": "Bir tren saatte 80 kilometre hızla 3 saat gidiyor. Tren toplam kaç kilometre yol alır?",
    "S3": "Bir kutuda 4 kırmızı ve 6 mavi top var. Rastgele çekilen topun mavi olma olasılığı nedir?",
}

egitim_belgeleri = [
    "Forum: Bu soruyu çözemedim. Ayşe'nin 12 elması var. 5 tanesini Mehmet'e veriyor ve markete gidip 7 elma daha alıyor. Cevap 14 mü?",
    "Hızı saatte 80 km olan bir tren üç saat yol alırsa 240 km gider.",
    "Kırmızı ve mavi toplarla oynanan bir çocuk oyunu anlatılıyor.",
]

N = 8
egitim_ngramlari = set()
for belge in egitim_belgeleri:
    egitim_ngramlari |= ngramlar(belge, N)

for kod, soru in test_sorulari.items():
    ortak = ngramlar(soru, N) & egitim_ngramlari
    durum = "KİRLİ" if ortak else "temiz"
    print(f"{kod} {durum} ({len(ortak)} ortak {N}-gram)")
```

```text
S1 KİRLİ (10 ortak 8-gram)
S2 temiz (0 ortak 8-gram)
S3 temiz (0 ortak 8-gram)
```

`kelimeler`, düzenli ifade `\w+` ile metindeki harf ve rakam dizilerini bulur; kesme işaretleri ve noktalar ayraç olur. `ngramlar`, art arda gelen n kelimeyi demet (**tuple**) olarak bir kümeye koyar. Önce bütün eğitim belgelerinin 8-gram'ları tek bir kümede toplanır (`|=` birleşim işlemidir). Sonra her sorunun 8-gram kümesiyle bu kümenin kesişimine bakılır.

S1, bir forum gönderisine aynen kopyalanmıştır ve 10 ortak 8-gram ile kirli bulunur. S3'ün kelimeleri eğitim belgesinde geçse de ("kırmızı", "mavi", "top") uzun bir dizi paylaşılmadığı için temizdir. Kısa n-gram'lar kullanılsaydı bu tür tesadüfi eşleşmeler kirlenme sanılırdı.

S2 ise ilginç bir durumdur. İkinci eğitim belgesi aynı problemi başka kelimelerle anlatıyor ve cevabını (240 km) da veriyor. Ama hiçbir 8 kelimelik dizi ortak olmadığı için denetim S2'yi temiz buluyor.

::: warning n-gram denetimi yeniden yazımları kaçırır
n-gram örtüşmesi yalnızca kelimesi kelimesine kopyaları bulur. Başka kelimelerle anlatılmış, başka dile çevrilmiş ya da sayıları değiştirilmiş bir soru bu denetimden temiz çıkar. Model ise içeriği tanıyabilir. "n-gram denetiminden temiz çıktı" sonucunu "kirlenme yok" diye değil, "kelimesi kelimesine kopya bulunamadı" diye okuyun.
:::

::: tip Akılda tutun
n-gram denetimi, test sorusundaki uzun kelime dizilerini eğitim verisinde arar. N çok küçükse tesadüfi eşleşmeler, çok büyükse kaçırılan kopyalar artar; GPT-3 genellikle 13 kullandı.
:::

## Kirli ve temiz alt kümeleri ayrı ölçmek

Kirli örnekleri bulduktan sonra asıl soru şudur: kirlenme puanı ne kadar etkiledi? Bunu ölçmek için test, kirli ve temiz alt kümelere ayrılır ve model her birinde ayrı ölçülür. İki puan yakınsa kirlenmenin etkisi küçüktür. Kirli alt kümede puan belirgin biçimde yüksekse, puanın bir kısmı ezberden geliyordur.

Aşağıdaki örnekte uydurma bir modelin 30 soruluk bir testteki cevapları var: 1 doğru, 0 yanlış demektir. İlk 10 soru kirli, son 20 soru temiz bulunmuştur:

```python
dogru_mu = {
    "kirli": [1, 1, 1, 1, 0, 1, 1, 1, 1, 1],
    "temiz": [1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1],
}

tum = dogru_mu["kirli"] + dogru_mu["temiz"]
print(f"tüm test : %{100 * sum(tum) / len(tum):.0f}")
for grup, liste in dogru_mu.items():
    print(f"{grup:<9}: %{100 * sum(liste) / len(liste):.0f} ({len(liste)} soru)")
```

```text
tüm test : %63
kirli    : %90 (10 soru)
temiz    : %50 (20 soru)
```

`sum(liste)` doğru cevap sayısını verir, çünkü her doğru cevap 1'dir. Bütün testte 30 sorunun 19'u doğrudur (%63). Ama bu ortalama iki çok farklı grubu birleştiriyor: kirli sorularda %90, temiz sorularda %50. Modelin gerçek yeteneğine en yakın tahmin, temiz alt kümedeki %50'dir. Raporlanan %63'ün 13 puanı ezberden gelmiş olabilir.

<LlmContaminationScoresDiagram />

Gerçek sonuçlar çoğu zaman bu kadar çarpıcı değildir. GPT-3 makalesindeki analizde PIQA testinin %29'u kirli işaretlendi ve temiz alt kümede yaklaşık 3 puanlık bir düşüş görüldü. Winograd testinde örneklerin %45'i işaretlendi ve temiz alt kümedeki düşüş %2,6 oldu. Yazarlar bu iki testi tablolarında yıldızla işaretledi. Wikipedia tabanlı bazı dil modelleme testleri ise neredeyse tamamen eğitim verisinde bulunduğu için hiç raporlanmadı. Yazarlar, ya yöntemlerinin kirlenmeyi fazla tahmin ettiği ya da kirlenmenin çoğu testte başarımı az etkilediği sonucuna vardı.

Makalede bir de itiraf vardır: ekip eğitimden önce test örnekleriyle örtüşen metni silmeye çalışmış, ama filtreleme kodundaki bir hata yüzünden bazı örtüşmeler kalmıştı. Modeli yeniden eğitmek çok pahalı olduğundan, kalan kirlenmenin etkisi sonradan analiz edildi. Bu örnek, temizliğin eğitimden **önce** ve dikkatle yapılması gerektiğini gösterir.

## Yeni test yazmak: GSM1k

Kirlenmeyi ölçmenin bir başka yolu, eski testin aynısı gibi ama hiç yayımlanmamış yeni sorular yazmaktır. Hugh Zhang ve arkadaşları 2024'te bunu GSM8K için yaptı. GSM8K'nın tarzını ve zorluğunu taklit eden yeni bir test hazırladılar: GSM1k. Zorluğun eşit olduğunu insanların çözme oranı, çözüm adımlarının sayısı ve cevapların büyüklüğü gibi ölçülerle kontrol ettiler.

Sonuçlar şöyleydi:

- Önde gelen açık ve kapalı modellerin doğruluğu, GSM1k'de GSM8K'ya göre %8'e varan oranlarda düştü.
- Bazı model ailelerinde, neredeyse bütün boyutlarda sistematik bir aşırı uyum (**overfitting**) belirtisi görüldü. Aşırı uyum, bir modelin eğitimde gördüğü örneklere fazla uyup yeni örneklerde daha kötü çalışmasıdır.
- En güçlü modellerin çoğunda ise aşırı uyum belirtisi çok azdı.
- Bir modelin GSM8K örneklerini aynen üretme olasılığı ile iki test arasındaki puan farkı arasında olumlu bir ilişki bulundu. Bu, bazı modellerin GSM8K'yı kısmen ezberlemiş olabileceğine işaret ediyor.

Bu yöntem pahalıdır ama güçlüdür: modelin eğitim verisine erişmeniz gerekmez. Kapalı ağırlıklı modellerde eğitim verisi çoğunlukla ayrıntılı olarak açıklanmadığı için ([Kapalı ağırlıklı modeller](./closed-weight-models)), kirlenmeyi dışarıdan ölçmenin en güvenilir yolu budur.

::: tip Akılda tutun
Eğitim verisini göremediğiniz bir modelde kirlenmeyi ölçmenin en iyi yolu, aynı zorlukta ama hiç yayımlanmamış sorularla yeniden sınamaktır. Eski testle yeni test arasındaki büyük fark, ezberin işaretidir.
:::

## Kirlenmeyi önlemek

Kirlenmeye karşı önlemler iki tarafta alınır: veri hazırlayanlar ve test hazırlayanlar.

**Eğitim verisini temizlemek.** Veri hazırlayanlar, bilinen testlerin sorularıyla örtüşen metni eğitimden önce bulup atar. DeepMind, Gopher'ın MassiveText veri kümesinde her eğitim belgesini test belgeleriyle 13-gram Jaccard benzerliğiyle karşılaştırdı ve 0,8'i geçen belgeleri attı. GPT-3 ekibi ise eşleşen 13-gram'ı çevresindeki 200 karakterle birlikte sildi. Bu işleme test ayıklama (**decontamination**) denir ve [Veri küratörlüğü](./data-curation) hattının bir adımıdır.

**Kanarya dizeleri.** Test hazırlayanlar, test dosyalarına benzersiz ve anlamsız bir metin koyabilir. 2022'de yayımlanan BIG-bench testinin bütün görev dosyaları, düzenlenmemesi istenen böyle bir "kanarya" (**canary**) dizesi içerir. Amaç, test görevlerinin web'den toplanan eğitim verisine girmesini engellemeye yardım etmektir. Veri hazırlayanlar bu dizeyi içeren belgeleri atabilir. Bir modelin bu dizeyi tamamlayabilmesi de test dosyalarını eğitimde görmüş olduğunu düşündürür. Ad, madenlerde zehirli gazı erken fark etmek için taşınan kanarya kuşlarından gelir.

**Gizli ve yeni testler.** Soruların bir kısmını hiç yayımlamamak ya da testi düzenli aralıklarla yeni sorularla yenilemek, sızmayı zorlaştırır.

**Raporlamak.** Bir model raporu, hangi testlerde kirlenme denetimi yapıldığını, nasıl yapıldığını ve kirli ile temiz alt kümelerdeki sonuçları açıklamalıdır.

::: danger Kendi gizli testiniz de sızabilir
Kendi işiniz için hazırladığınız özel bir test setini bir LLM'i sınamak için kullanıyorsanız, o test setini de koruyun. Soruları herkese açık bir depoya koyarsanız, gelecekteki modellerin eğitim verisine girebilirler. Üçüncü taraf bir API'ye gönderdiğiniz verinin nasıl saklandığı ve kullanıldığı ise sağlayıcının koşullarına bağlıdır. Hassas ya da gizli test verisini göndermeden önce sağlayıcının veri kullanım ve saklama koşullarını okuyun; gerekiyorsa veriyi eğitimde kullanmamayı taahhüt eden bir sözleşme ya da kendi altyapınızda çalışan bir model tercih edin.
:::

::: warning Lider tablosundaki puan, ürününüzdeki başarı değildir
Kıyaslama testlerinin sıralandığı lider tabloları (**leaderboard**), kirlenmeye ve teste özel ayarlamaya açıktır. Bir model popüler bir testte yüksek puan alıyor diye sizin işinizde de iyi olacağını varsaymayın. Kendi gerçek örneklerinizden, hiçbir yerde yayımlanmamış küçük bir değerlendirme seti hazırlayın ve modelleri onunla karşılaştırın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Veri kirlenmesi | data contamination | Test sorularının ya da cevaplarının eğitim verisine girmesi. |
| Kıyaslama testi | benchmark | Modelleri karşılaştırmak için kullanılan standart soru seti. |
| n-gram | n-gram | Art arda gelen n kelimelik dizi. |
| Kirli örnek | dirty example | Eğitim verisiyle en az bir uzun n-gram paylaşan test örneği. |
| Temiz örnek | clean example | Eğitim verisiyle uzun n-gram paylaşmayan test örneği. |
| Test ayıklama | decontamination | Test sorularıyla örtüşen metnin eğitim verisinden çıkarılması. |
| Bilgi kesim tarihi | knowledge cutoff | Eğitim verisinin toplandığı son tarih. |
| Aşırı uyum | overfitting | Modelin eğitim örneklerine fazla uyup yeni örneklerde kötüleşmesi. |
| Kanarya dizesi | canary string | Test dosyalarına konan ve eğitim verisinde aranabilen benzersiz metin. |
| Lider tablosu | leaderboard | Modellerin bir testteki puanlarına göre sıralandığı tablo. |

## Özet

::: tip Özet
- Veri kirlenmesi, test sorularının eğitim verisine girmesidir. Kirli bir test, yetenek yerine ezberi ölçer.
- Sızma kasıtsızdır: sorular yayımlanır, web'e kopyalanır, tarayıcılar toplar ve kaliteli göründükleri için filtrelerden geçerler.
- Kirlenme tam kopya, yalnızca soru, kaynak metin ya da yeniden yazım biçiminde olabilir. GPT-3'te okuma anlama testlerinin %90'ından fazlası işaretlendi, ama bulunan çoğunlukla kaynak metindi.
- n-gram örtüşmesi (GPT-3'te genellikle 13-gram) kelimesi kelimesine kopyaları bulur, yeniden yazımları kaçırır.
- Kirli ve temiz alt kümeleri ayrı ölçmek, kirlenmenin puana etkisini gösterir.
- GSM1k gibi yeni yazılmış testler, eğitim verisi görülemeyen modellerde bile kirlenmeyi ölçebilir; bazı modellerde doğruluk %8'e varan oranlarda düştü.
- Önlemler: eğitimden önce test ayıklama, kanarya dizeleri, gizli ve yenilenen testler ve şeffaf raporlama.
:::

## Kaynaklar

- [Brown ve diğerleri (2020): Language Models are Few-Shot Learners (GPT-3), Bölüm 4 ve Ek C](https://arxiv.org/abs/2005.14165)
- [Zhang ve diğerleri (2024): A Careful Examination of Large Language Model Performance on Grade School Arithmetic (GSM1k)](https://arxiv.org/abs/2405.00332)
- [Lee ve diğerleri (2021): Deduplicating Training Data Makes Language Models Better](https://arxiv.org/abs/2107.06499)
- [Rae ve diğerleri (2021): Scaling Language Models: Methods, Analysis & Insights from Training Gopher (Ek A)](https://arxiv.org/abs/2112.11446)
- [BIG-bench GitHub deposu](https://github.com/google/BIG-bench)
- [Dodge ve diğerleri (2021): Documenting Large Webtext Corpora: A Case Study on the Colossal Clean Crawled Corpus](https://arxiv.org/abs/2104.08758)
