---
title: Öz tutarlılık (Self-Consistency)
description: Öz tutarlılık yönteminin fikri, Wang ve arkadaşlarının 2022 sonuçları, örnekleme ayarları ve yol sayısı, Python'da cevap çıkarma, normalleştirme, çoğunluk oyu ve uyum oranıyla güven eşiği, erken durdurarak maliyeti düşürmek, serbest metinde evrensel öz tutarlılık, akıl yürüten modellerle ilişkisi ve tuzaklar.
---

# Öz tutarlılık (Self-Consistency)

Zor bir soruyu bir kez çözen bir öğrenci hata yapabilir. Aynı soruyu birbirinden bağımsız beş kez, farklı yollardan çözen ve beşinde de aynı sonuca varan bir öğrenciye ise daha çok güvenirsiniz. Öz tutarlılık (**self-consistency**) bu sezgiyi dil modellerine uygular: aynı soru için birkaç farklı düşünce zinciri ürettirir ve en sık çıkan cevabı seçer. Bu sayfada yöntemin nasıl çalıştığını, ne zaman işe yaradığını ve maliyetini nasıl kontrol altında tutacağınızı göreceksiniz.

::: info Bu konuda
- Öz tutarlılık nedir, tek bir düşünce zincirinden farkı ne?
- Wang ve arkadaşlarının 2022 sonuçları: hangi testlerde ne kadar fayda?
- Kaç yol, hangi sıcaklık? Pratik ayarlar
- Python'da cevap çıkarma, normalleştirme ve çoğunluk oyu
- Uyum oranını bir güven ölçüsü olarak kullanmak
- Erken durdurarak maliyeti düşürmek
- Serbest metin cevaplar ve evrensel öz tutarlılık
- Tuzaklar
:::

## Fikir: birçok yol, tek cevap

[Düşünce zinciri](./chain-of-thought-prompting) ile model cevaptan önce ara adımlar yazar. Ama her istekte tek bir zincir üretilirse, o zincirdeki tek bir hata cevabı bozar. Öz tutarlılık bu tek zinciri bir oylamayla değiştirir. Yöntem üç adımdır:

1. **Aynı prompt'u birkaç kez gönderin.** Prompt düşünce zinciri istemelidir: az örnekli ya da örneksiz olabilir.
2. **Her seferinde farklı bir yol ürettirin.** Bunun için örnekleme (**sampling**) açık olmalıdır, yani sıcaklık sıfırdan büyük olmalıdır. Sıcaklık sıfırken model her seferinde aynı zinciri yazar ve oylamanın anlamı kalmaz. Bkz. [Sıcaklık](../10-large-language-models/temperature) ve [Örnekleme](../10-large-language-models/sampling).
3. **Her zincirin son cevabını çıkarın ve en sık çıkanı seçin.** Buna çoğunluk oyu (**majority voting**) denir.

<PeSelfConsistencyFlowDiagram />

Yöntemin dayandığı gözlem şudur: karmaşık bir problemin doğru cevabına genellikle birçok farklı yoldan varılabilir, yanlış cevaplar ise çoğu zaman dağınıktır. Beş zincirden üçü farklı yollardan 18'e, biri 25'e, biri 24'e varıyorsa, 18'in doğru olma olasılığı tek bir zincirin cevabından daha yüksektir.

::: tip Akılda tutun
Öz tutarlılık, tek bir düşünce zincirine güvenmek yerine birkaç bağımsız zincir ürettirip son cevaplar arasında oylama yapmaktır. Yolların farklı olması için örnekleme açık olmalıdır.
:::

## 2022 sonuçları: Wang ve arkadaşları

Yöntemi öneren "Self-Consistency Improves Chain of Thought Reasoning in Language Models" makalesi, Google araştırmacıları (Wang ve arkadaşları) tarafından Mart 2022'de yayımlandı ve ICLR 2023'te sunuldu. Yazarlar öz tutarlılığı, düşünce zinciriyle kullanılan açgözlü çözümlemenin (**greedy decoding**), yani her adımda en olası token'ı seçmenin yerine önerdi. Açgözlü çözümleme [Açgözlü çözümleme](../10-large-language-models/greedy-decoding) konusunda anlatılıyor.

Makalenin özetindeki mutlak kazançlar şöyle:

| Test | Görev türü | Düşünce zincirine göre kazanç |
| --- | --- | --- |
| GSM8K | İlkokul düzeyinde sözel matematik | +17,9 puan |
| SVAMP | Sözel matematik (değiştirilmiş sorular) | +11,0 puan |
| AQuA | Çoktan seçmeli cebir | +12,2 puan |
| StrategyQA | Çok adımlı genel bilgi soruları | +6,4 puan |
| ARC-challenge | Bilim soruları | +3,9 puan |

GSM8K'de iki büyük modelin sonuçları, aynı CoT prompt'uyla tek zincir (açgözlü) ve öz tutarlılık karşılaştırması olarak:

| Model | Tek zincir | Öz tutarlılık (40 yol) |
| --- | --- | --- |
| PaLM 540B | %56,5 | %74,4 |
| GPT-3 code-davinci-002 | %60,1 | %78,0 |

Kazanç model büyüdükçe artıyordu. 20 milyar parametreli UL2 modelinde aynı karşılaştırma yalnızca 3,2 puanlık bir fark verdi (%4,1'den %7,3'e). Öz tutarlılık, modelin zaten bazen doğru çözebildiği soruları daha güvenilir çözmesini sağlar; modelin hiç çözemediği bir soruyu çözdüremez.

### Kaç yol, hangi ayarlar?

Makalede ana sonuçlar her soru için 40 yol örneklenerek alındı. PaLM 540B ve GPT-3 için sıcaklık 0,7 kullanıldı. Yazarlar yol sayısı arttıkça doğruluğun sürekli arttığını, ama kazancın çoğu zaman hızla doyduğunu, 5 ya da 10 yolun faydanın büyük kısmını sağladığını yazdı. Maliyeti düşük tutmak için 5–10 yolla başlamayı önerdiler.

Yazarlar ayrıca oyları ağırlıklandırmayı da denedi: her zincire, modelin o zinciri üretme olasılığına göre bir ağırlık verip ağırlıklı toplamla seçmek. PaLM 540B ile GSM8K'de basit çoğunluk oyu %74,4, uzunluğa göre normalleştirilmiş olasılıkla ağırlıklı toplam %74,1 verdi; ağırlıklandırmanın normalleştirilmemiş biçimleri ise çok daha kötü sonuç verdi. Basit çoğunluk oyu hem en kolayı hem de en iyiler arasındaydı.

::: tip Akılda tutun
Öz tutarlılık için 5–10 yol ve sıfırdan büyük bir sıcaklıkla başlayın. Basit çoğunluk oyu, olasılıkla ağırlıklandırılmış oylama kadar iyi çalışır.
:::

## Python ile öz tutarlılık

Aşağıdaki örnekte bir modelden aynı soru için yedi cevap örneklendiğini varsayıyoruz. Soru şu: "Bir çiftlikte günde 16 yumurta toplanıyor. 3'ü kahvaltıda, 4'ü kekte kullanılıyor, kalanı tanesi 2 TL'den satılıyor. Günde kaç TL kazanılır?" Doğru cevap 18'dir.

`ornek_cevaplar` bir modelden gelmiyor; gerçek örneklemede görülebilecek çeşitliliği göstermek için elle yazıldı. Cevapların bazısı farklı yollardan 18'e varıyor, bazısı yanlış. Dikkat edin: doğru cevapların yazımı da farklı: `18`, `18 TL`, `18,00 TL`, `18 lira`. Oylamadan önce bunların aynı cevap olduğunu programın anlaması gerekir.

Kod üç parçadan oluşuyor:

- `cevap_kalibi`, `Cevap:` sözcüğünden sonraki sayıyı ve varsa virgülden sonraki kesir kısmını yakalar. `(?:,(\d+))?` "isteğe bağlı olarak bir virgül ve rakamlar" demektir.
- `cevabi_cikar`, yakalanan sayıyı tek bir biçime getirir: `18,00` ile `18` aynı cevap sayılır. Bu işleme normalleştirme (**normalization**) denir.
- `oz_tutarlilik`, cevapları sayar, en sık olanı bulur ve **uyum oranını**, yani kazanan cevabın oy payını hesaplar. Uyum eşiğin altındaysa cevap vermek yerine "emin değil" döndürür.

`collections.Counter`, bir listedeki her öğenin kaç kez geçtiğini sayan bir sözlüktür; `most_common(1)` en sık öğeyi ve sayısını verir.

```python
import re
from collections import Counter

ornek_cevaplar = [
    "Günde 16 yumurta var. 3 + 4 = 7 tanesi kullanılıyor. 16 - 7 = 9 yumurta satılıyor. 9 * 2 = 18.\nCevap: 18 TL",
    "16 yumurtadan 7'si gidiyor, 9 kalıyor. Her biri 2 TL, toplam 18.\nCevap: 18",
    "16 - 3 = 13, 13 - 4 = 9. 9 yumurta * 2 TL = 18 TL.\nCevap: 18,00 TL",
    "16 yumurta * 2 TL = 32 TL. 3 + 4 = 7 yumurta kullanıldığı için 32 - 7 = 25.\nCevap: 25",
    "Satılan yumurta 16 - 7 = 9. Gelir 9 * 2 = 18 TL.\nCevap: 18 lira",
    "16 - 4 = 12 yumurta satılıyor, 12 * 2 = 24.\nCevap: 24",
    "Kahvaltıda 3, kekte 4 yumurta: 7. Kalan 9. 9 * 2 = 18.\nCevap: 18",
]

cevap_kalibi = re.compile(r"Cevap:\s*(\d+)(?:,(\d+))?")


def cevabi_cikar(metin):
    eslesme = cevap_kalibi.search(metin)
    if eslesme is None:
        return None
    tam, kesir = eslesme.groups()
    if kesir and int(kesir) != 0:
        return f"{tam}.{kesir}"
    return tam


def oz_tutarlilik(metinler, esik=0.6):
    cevaplar = [cevabi_cikar(m) for m in metinler]
    gecerli = [c for c in cevaplar if c is not None]
    sayim = Counter(gecerli)
    kazanan, oy = sayim.most_common(1)[0]
    uyum = oy / len(metinler)
    karar = kazanan if uyum >= esik else "emin değil"
    return cevaplar, sayim, uyum, karar


cevaplar, sayim, uyum, karar = oz_tutarlilik(ornek_cevaplar)
print("Çıkarılan cevaplar:", cevaplar)
print("Oylar:", dict(sayim))
print(f"Uyum: {uyum:.2f}")
print("Karar:", karar)
```

```text
Çıkarılan cevaplar: ['18', '18', '18', '25', '18', '24', '18']
Oylar: {'18': 5, '25': 1, '24': 1}
Uyum: 0.71
Karar: 18
```

Yedi cevaptan beşi 18'de birleşti. Dördüncü cevap problemi yanlış kurdu (kullanılan yumurta sayısını liradan çıkardı), altıncı cevap bir adımı atladı (kahvaltıdaki 3 yumurtayı unuttu). Tek bir örnek alsaydınız, bu iki yanlıştan birine denk gelme olasılığınız yediden ikiydi. Oylama ikisini de eledi.

Uyum oranının paydası geçerli cevap sayısı değil, bütün örneklerin sayısıdır. Böylece `Cevap:` satırı olmayan, okunamayan örnekler de güveni düşürür. Biçime uymayan cevaplar çoğalıyorsa sorun büyük olasılıkla prompt'tadır.

<PeSelfConsistencyAgreementDiagram />

### Uyum oranı bir güven ölçüsüdür

Wang ve arkadaşları, örneklerin son cevapta ne kadar uzlaştığının doğrulukla güçlü biçimde ilişkili olduğunu gözlemledi. Uyumun düşük olması, modelin o soruda emin olmadığının bir işaretidir. Bu sizin için ücretsiz bir yan üründür: hangi cevaplara güvenebileceğinizi ve hangilerini bir insana, daha güçlü bir modele ya da ek bir kontrole göndermeniz gerektiğini gösterir.

Yukarıdaki `esik=0.6` değeri örnek amaçlıdır. Doğru eşik görevinize göre değişir ve elinizdeki doğru cevaplı bir test kümesiyle seçilmelidir: eşiği yükselttikçe kabul ettiğiniz cevaplar daha doğru olur, ama daha çok soruyu "emin değil" olarak geri çevirirsiniz. Bu ölçümü kurmak [Prompt değerlendirme](./prompt-evaluation) konusunda anlatılıyor.

::: tip Akılda tutun
Oylamada kazanan cevabın oy payı, modelin o sorudaki güveninin kaba ama kullanışlı bir ölçüsüdür. Düşük uyumlu cevapları otomatik kabul etmeyin, başka bir kontrole yönlendirin.
:::

## Erken durdurarak maliyeti düşürmek

Öz tutarlılığın bedeli açıktır: 10 yol, kabaca 10 kat token ve 10 kat ücret demektir. Ama her soru için bütün yolları üretmek gerekmez. Kolay bir soruda ilk beş örnek aynı cevabı veriyorsa, kalan örnekler sonucu değiştiremez.

Aşağıdaki fonksiyon örnekleri teker teker alır ve her örnekten sonra şunu sorar: önde giden cevabın ikinciye farkı, kalan örnek sayısından büyük mü? Büyükse, kalan bütün örnekler ikinci cevaba gitse bile sıralama değişmez ve döngü durabilir. `sahte_ornekleyici`, her çağrıldığında listeden sıradaki cevabı veren küçük bir fonksiyon döndürür. Gerçek bir sistemde bu fonksiyonun yerinde modele giden bir istek ve cevap çıkarma adımı olur. `iter` bir listeden sırayla öğe veren bir yineleyici (**iterator**) kurar, `next` sıradaki öğeyi alır.

```python
from collections import Counter


def erken_duran_oylama(ornekle, en_fazla):
    sayim = Counter()
    for i in range(1, en_fazla + 1):
        sayim[ornekle()] += 1
        siralama = sayim.most_common(2)
        birinci = siralama[0][1]
        ikinci = siralama[1][1] if len(siralama) > 1 else 0
        kalan = en_fazla - i
        if birinci - ikinci > kalan:
            return siralama[0][0], i, dict(sayim)
    return sayim.most_common(1)[0][0], en_fazla, dict(sayim)


def sahte_ornekleyici(cevaplar):
    akis = iter(cevaplar)
    return lambda: next(akis)


kolay_soru = sahte_ornekleyici(["18", "18", "18", "18", "18", "18", "18", "18", "18"])
zor_soru = sahte_ornekleyici(["18", "24", "18", "25", "24", "18", "24", "18", "18"])

print(erken_duran_oylama(kolay_soru, en_fazla=9))
print(erken_duran_oylama(zor_soru, en_fazla=9))
```

```text
('18', 5, {'18': 5})
('18', 9, {'18': 5, '24': 3, '25': 1})
```

Kolay soruda beşinci örnekten sonra 18'in beş oyu vardı, ikinci bir cevap yoktu ve yalnızca dört örnek kalmıştı. Dört örnek beş oyluk farkı kapatamayacağı için döngü durdu: maliyetin yaklaşık %45'i kurtarıldı. Zor soruda cevaplar dağınık olduğu için dokuz örneğin hepsi gerekti. Erken durdurma, hesabı ihtiyaç duyulan yere, yani modelin kararsız kaldığı sorulara harcar.

::: warning Erken durdurma sonucu değiştirmez, ama eşiği değiştirebilir
Bu fonksiyon yalnızca kesinleşmiş bir sıralamada durur, bu yüzden kazanan cevap bütün örnekleri üretseydiniz çıkacak cevapla aynıdır. Ama uyum oranı artık erken durulan örnek sayısına göre hesaplanır (kolay soruda 5/5). Uyum eşiğiyle karar veriyorsanız, eşiği aynı yöntemle ölçülmüş bir test kümesinde ayarlayın.
:::

## Serbest metin cevaplar

Çoğunluk oyu ancak cevaplar karşılaştırılabildiğinde işe yarar: bir sayı, bir seçenek harfi, bir etiket. Wang ve arkadaşları da bunu bir sınır olarak belirtti: yöntem, son cevabın sabit bir cevap kümesinden geldiği durumlara uygulanabilir. "Bu e-postayı özetle" gibi bir görevde beş özetin hiçbiri harfi harfine aynı olmaz ve sayılacak bir şey kalmaz.

Kasım 2023'te Google araştırmacıları (Chen ve arkadaşları) bu sınırı aşmak için evrensel öz tutarlılığı (**universal self-consistency**, **USC**) önerdi. Burada cevapları kodla saymak yerine, bütün aday cevaplar modele birlikte verilir ve modelden "en tutarlı" olanı, yani diğerleriyle en çok örtüşeni seçmesi istenir. Yazarlara göre yöntem özetleme ve açık uçlu soru cevaplamada işe yaradı; matematik sorularında, cevapların aynı biçimde yazılmasını gerektirmeden, standart öz tutarlılıkla aynı düzeyde sonuç verdi.

```text
Aşağıda aynı soruya verilmiş beş cevap var.
Cevapları karşılaştır ve diğerleriyle en çok örtüşen cevabın numarasını yaz.
Yalnızca numarayı yaz.

Cevap 1: ...
Cevap 2: ...
Cevap 3: ...
Cevap 4: ...
Cevap 5: ...
```

Bu yaklaşımda seçimi yine bir model yaptığı için seçimin kendisi de hata yapabilir. Kod yazarken iki yolu birleştirmek mümkündür: cevaplar normalleştirilebiliyorsa kodla sayın, normalleştirilemiyorsa seçimi modele bırakın.

::: tip Akılda tutun
Cevapları kodla karşılaştırabiliyorsanız çoğunluk oyu kullanın. Serbest metin cevaplarda adayları modele verip en tutarlı olanı seçtirmek bir alternatiftir, ama seçimin kendisini de değerlendirmeniz gerekir.
:::

## Akıl yürüten modeller ve öz tutarlılık

Öz tutarlılık, test anında hesaplamanın (**test-time compute**) en basit biçimidir: modeli değiştirmeden, her soruda daha çok hesap harcayarak başarıyı artırmak. Akıl yürüten modellerin tanıtımında da aynı fikir görülür; OpenAI'ın 2024'te o1 için yayımladığı sonuçlar, tek denemeyle 64 denemenin ortak cevabı arasında belirgin bir fark gösteriyordu. Bu sonuçlar ve çoğunluk oyunun getirisinin nasıl azaldığını gösteren bir simülasyon [Akıl yürüten modeller](../10-large-language-models/reasoning-models) konusunda.

Akıl yürüten bir model tek bir uzun düşünce içinde birkaç yolu kendisi deneyip karşılaştırabilir. Bu yüzden onlarla öz tutarlılığın getirisi standart modellere göre daha küçük olabilir, maliyeti ise daha yüksektir, çünkü her örnek uzun bir düşünce bölümü içerir. Önce tek örnekle düşünme ayarını (örneğin `effort` gibi bir parametreyi) yükseltmeyi deneyin. Öz tutarlılığı, bu yetmediğinde ve cevabın doğru olmasının maliyetten daha önemli olduğu işlerde kullanın.

## Tuzaklar

::: warning Sıcaklık sıfırken oylama işe yaramaz
Sıcaklık 0'da model her istekte büyük olasılıkla aynı zinciri üretir; beş örnek beş kez aynı cevabı verir ve uyum oranı yanıltıcı biçimde %100 çıkar. Öz tutarlılık için örneklemeyi açın. Örnekleme ayarlarının hangi modelde değiştirilebildiği sağlayıcıya ve modele göre değişir; hangi ayarı kullanırsanız kullanın, örneklerin gerçekten farklı yollar izleyip izlemediğini birkaç soruda gözle kontrol edin.
:::

::: warning Ortak bir hata çoğunluğu kazanabilir
Model bir soruyu sistematik biçimde yanlış anlıyorsa (örneğin sorudaki bir kelimeyi hep aynı yanlış biçimde yorumluyorsa), örneklerin çoğu aynı yanlış cevaba varır. Çoğunluk oyu bu durumda yanlış cevabı daha emin biçimde seçer ve uyum oranı yüksek çıkar. Oylama rastgele hataları eler, sistematik hataları elemez. Bunu yakalamanın yolu, doğru cevabı bilinen bir test kümesiyle ölçmektir.
:::

::: warning Cevapları normalleştirmeden saymayın
`18`, `18 TL`, `18,00` ve `on sekiz` aynı cevaptır, ama metin olarak karşılaştırılırsa dört ayrı oy olur ve doğru cevap bölünür. Prompt'ta cevabın biçimini sınırlayın ("Son satıra yalnızca sayıyı yaz") ve kodda yine de normalleştirin. Biçim talimatları [Çıktı biçimlendirme](./output-formatting) konusunda.
:::

::: danger Her örnek ayrı bir istektir: araç çağrılarını tekrarlamayın
Öz tutarlılığı yalnızca cevap üreten adımlarda kullanın. Model bir zincirin içinde e-posta göndermek, ödeme yapmak ya da bir kaydı silmek gibi bir eylem tetikliyorsa, on örnek o eylemi on kez tetikleyebilir. Eylem içeren akışlarda önce oylamayla kararı verin, eylemi sonra ve yalnızca bir kez, programınız çalıştırsın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Öz tutarlılık | Self-consistency | Birkaç düşünce zinciri ürettirip son cevaplar arasında oylama yapmak. |
| Çoğunluk oyu | Majority voting | En sık çıkan cevabı seçmek. |
| Açgözlü çözümleme | Greedy decoding | Her adımda en olası token'ı seçerek tek bir cevap üretmek. |
| Örnekleme | Sampling | Token'ları olasılıklarına göre rastgele seçerek farklı cevaplar üretmek. |
| Uyum oranı | Agreement rate | Kazanan cevabın bütün örnekler içindeki payı. |
| Normalleştirme | Normalization | Aynı anlamdaki farklı yazımları tek bir biçime getirmek. |
| Evrensel öz tutarlılık | Universal self-consistency (USC) | Serbest metin adaylar arasından en tutarlısını modele seçtirmek. |
| Test anında hesaplama | Test-time compute | Modeli değiştirmeden kullanım sırasında daha çok hesap harcamak. |

## Özet

::: tip Özet
- Öz tutarlılık, aynı CoT prompt'undan örneklemeyle birkaç zincir ürettirip son cevaplar arasında çoğunluk oyu yapmaktır.
- Wang ve arkadaşlarının 2022 çalışmasında yöntem GSM8K'de +17,9, SVAMP'ta +11,0, AQuA'da +12,2 puan kazandırdı; PaLM 540B'de GSM8K doğruluğu %56,5'ten %74,4'e çıktı.
- 5–10 yol ve sıfırdan büyük bir sıcaklıkla başlayın. Basit çoğunluk oyu, olasılıkla ağırlıklandırılmış oylama kadar iyi çalışır.
- Cevapları saymadan önce normalleştirin. Kazanan cevabın oy payı bir güven ölçüsüdür; düşük uyumlu cevapları başka bir kontrole yönlendirin.
- Sıralama kesinleştiğinde örneklemeyi durdurmak, kolay sorularda maliyeti düşürür ve hesabı zor sorulara bırakır.
- Serbest metin cevaplarda çoğunluk oyu çalışmaz; adayları modele verip en tutarlısını seçtirmek (USC, 2023) bir alternatiftir.
- Oylama rastgele hataları eler, sistematik hataları elemez. Eylem içeren akışlarda eylemi oylamadan sonra ve bir kez çalıştırın.
:::

## Kaynaklar

- [Wang ve arkadaşları (2022): Self-Consistency Improves Chain of Thought Reasoning in Language Models (arXiv)](https://arxiv.org/abs/2203.11171)
- [Chen ve arkadaşları (2023): Universal Self-Consistency for Large Language Model Generation (arXiv)](https://arxiv.org/abs/2311.17311)
- [Wei ve arkadaşları (2022): Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (arXiv)](https://arxiv.org/abs/2201.11903)
- [Python belgeleri: collections.Counter](https://docs.python.org/3/library/collections.html)
