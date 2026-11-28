---
title: Top-k örnekleme (Top-K Sampling)
description: Yalnızca en olası k token arasından örnekleme yapan top-k yönteminin fikri ve kökeni (Fan ve ark. 2018), adım adım algoritması, k = 3 kesmesinin önce ve sonra tablosu, Python ile heapq.nlargest kullanımı, 1000 çekilişte etkisi, k = 1 ve büyük k uç durumları, sabit k'nin sivri ve düz dağılımlardaki sorunu, sıcaklıkla birlikte kullanımı ve API'lerdeki durum.
---

# Top-k örnekleme (Top-K Sampling)

Saf örnekleme, modelin olasılık verdiği her token'ı seçilebilir bırakır. Bu, olasılığı çok küçük ama anlamsız token'ların da ara sıra seçilmesi demektir. Top-k örnekleme bu soruna en basit cevabı verir: en olası k adayı tut, gerisini at ve yalnızca kalanlar arasından çek. Bu sayfada top-k'nin nasıl çalıştığını aynı küçük örnek üzerinde Python ile göreceksiniz. Basitliğinin bir bedeli olduğunu da göreceksiniz: sabit bir k, bazı durumlarda fazla, bazı durumlarda az gelir.

::: info Bu konuda
- Top-k'nin fikri ve kökeni
- Algoritma: sırala, k tanesini tut, yeniden ölçekle, çek
- k = 3 kesmesi: önce ve sonra
- Python'da `heapq.nlargest` ile top-k ve 1000 çekilişte etkisi
- Uç durumlar: k = 1 ve k = sözlük boyutu
- Sabit k'nin sorunu: sivri ve düz dağılımlar
- Sıcaklıkla birlikte kullanım, API'lerdeki durum ve pratik öneriler
:::

## Top-k'nin fikri

Önce kısa bir hatırlatma. Bir LLM metni **token** adı verilen parçalarla işler (Türkçesiyle "belirteç"). Her adımda sözlüğündeki her token'a bir olasılık verir ve bu olasılıklardan biri seçilir. Olasılıklara göre rastgele seçim yapmaya örnekleme denir. Ayrıntılar [Örnekleme](./sampling) sayfasındadır.

[Örnekleme](./sampling) sayfasında saf örneklemenin bir sorununu gördük: dağılımın **kuyruğu**. Kuyruk, tek tek olasılığı çok düşük olan çok sayıdaki adaydır. Her biri nadiren seçilir, ama bir cevap yüzlerce token'dan oluştuğu için kuyruktan bir şey çekmek er geç gerçekleşir. Kuyruktan çekilen anlamsız bir token cümleyi bozar.

**Top-k örnekleme** (**top-k sampling**), kuyruğu kesmenin en doğrudan yoludur: her adımda yalnızca olasılığı en yüksek k token'ı tutar. Diğer bütün token'ların olasılığı sıfırlanır. Kalan k token'ın olasılıkları, toplamları yine 1 olacak şekilde yeniden ölçeklenir ve çekiliş bu k token arasında yapılır.

Yöntem, LLM'ler yaygınlaşmadan önce metin üretimi araştırmalarında kullanılmaya başlandı. Angela Fan, Mike Lewis ve Yann Dauphin'in 2018 tarihli "Hierarchical Neural Story Generation" makalesi, öykü üretirken her adımda en olası 10 aday arasından rastgele seçim yaptı (k = 10). Yazarlar bu yaklaşımın, yaygın kalıp ifadeler ve tekrarlı metin üreten ışın aramasından belirgin biçimde daha etkili olduğunu bildirdi. Sonraki yıllarda top-k, metin üreten kütüphanelerin standart bir ayarı oldu.

Bunu bir yemek seçimi gibi düşünebilirsiniz. Menüde 200 yemek var. Her seferinde zar atıp herhangi birini seçerseniz, ara sıra hiç sevmediğiniz bir şeyi yersiniz. Bunun yerine önce en sevdiğiniz 3 yemeği ayırır, zarı yalnızca onlar arasında atarsınız. Hem çeşitlilik korunur hem de kötü sürprizler ortadan kalkar.

::: tip Akılda tutun
Top-k, her adımda yalnızca en olası k adayı tutar ve çekilişi onlar arasında yapar. Kuyruktaki adaylar hiç seçilemez hale gelir.
:::

## Algoritma: dört adım

Top-k bir token seçerken şu dört adımı izler:

1. **Sırala.** Adayları olasılıklarına göre büyükten küçüğe sırala.
2. **Kes.** İlk k adayı tut, gerisini at.
3. **Yeniden ölçekle.** Kalan k olasılığın toplamını bul ve her birini bu toplama böl. Böylece kalanların toplamı yine 1 olur. Bu işleme **yeniden normalleştirme** (**renormalization**) de denir.
4. **Çek.** Yeniden ölçeklenmiş olasılıklarla örnekle.

Yeniden ölçekleme, kalan adaylar arasındaki oranı korur. Kesmeden önce "güzel", "sıcak"tan 0.406 / 0.246 ≈ 1.65 kat olasıydı. Kesmeden sonra da 1.65 kat olasıdır. Değişen yalnızca, atılan adayların payının kalanlara orantılı olarak dağıtılmasıdır.

## k = 3 kesmesi: önce ve sonra

[Örnekleme](./sampling) sayfasındaki sekiz adayı kullanalım. Model "Bugün hava çok" metnini görmüş ve şu logitleri vermiş olsun (sayılar örnek amaçlıdır; "masa" bilerek konmuş anlamsız bir adaydır). Önce softmax'ı yazıyor, sonra top-k'yi uyguluyoruz.

En büyük k öğeyi bulmak için Python'un `heapq` modülündeki `nlargest` fonksiyonu kullanılır. `nlargest(k, öğeler, key=...)`, bütün listeyi sıralamadan en büyük k öğeyi döndürür. `key=lambda cift: cift[1]`, her `(kelime, olasılık)` çiftinin ikinci elemanına, yani olasılığa göre karşılaştırma yapılmasını sağlar.

```python
import heapq
import math
import random
from collections import Counter

logitler = {
    "güzel": 4.0, "sıcak": 3.5, "soğuk": 3.0, "güneşli": 2.4,
    "bulutlu": 2.0, "nemli": 1.5, "kötü": 1.0, "masa": 0.0,
}

def softmax(puanlar):
    en_buyuk = max(puanlar.values())
    usler = {k: math.exp(v - en_buyuk) for k, v in puanlar.items()}
    toplam = sum(usler.values())
    return {k: u / toplam for k, u in usler.items()}

def top_k_filtrele(olasiliklar, k):
    secilenler = heapq.nlargest(k, olasiliklar.items(), key=lambda cift: cift[1])  # 1-2. sırala, kes
    toplam = sum(p for _, p in secilenler)
    return {kelime: p / toplam for kelime, p in secilenler}                        # 3. yeniden ölçekle

olasiliklar = softmax(logitler)
kesilmis = top_k_filtrele(olasiliklar, 3)

print("kelime     önce   sonra")
for kelime, p in olasiliklar.items():
    print(f"{kelime:8} {p:7.3f} {kesilmis.get(kelime, 0.0):7.3f}")
print("korunan toplam:", round(sum(sorted(olasiliklar.values())[-3:]), 3))
```

```text
kelime     önce   sonra
güzel      0.406   0.506
sıcak      0.246   0.307
soğuk      0.149   0.186
güneşli    0.082   0.000
bulutlu    0.055   0.000
nemli      0.033   0.000
kötü       0.020   0.000
masa       0.007   0.000
korunan toplam: 0.802
```

İlk üç adayın toplam olasılığı 0.802'dir. Her biri bu sayıya bölündü: "güzel" için 0.406 / 0.802 ≈ 0.506. Kesilen beş adayın toplam payı (0.198) kalan üçe, kendi büyüklükleri oranında dağıtıldı. "Masa" artık hiçbir koşulda seçilemez, ama aynı şey makul adaylar olan "güneşli" ve "bulutlu" için de geçerlidir.

<LlmTopKCutDiagram />

### 1000 çekilişte top-k

Şimdi kesilmiş dağılımdan 1000 kez çekelim. `ornekle` fonksiyonu [Örnekleme](./sampling) sayfasındakinin aynısıdır: 0 ile 1 arasında rastgele bir sayı çeker ve sayının düştüğü adayı döndürür.

```python
def ornekle(olasiliklar, rng):
    r = rng.random()
    birikimli = 0.0
    for kelime, p in olasiliklar.items():
        birikimli += p
        if r < birikimli:
            return kelime
    return kelime

rng = random.Random(2024)
sayac = Counter(ornekle(kesilmis, rng) for _ in range(1000))
print(dict(sayac))  # → {'güzel': 507, 'sıcak': 296, 'soğuk': 197}
```

1000 çekilişte yalnızca üç kelime görüldü ve sayıları yeni olasılıklara (506, 307, 186) yakın. Saf örneklemede aynı tohumla "masa" 14 kez seçilmişti ([Örnekleme](./sampling) sayfasındaki tablo). Top-k ile bu sayı sıfırdır.

::: tip Akılda tutun
Top-k'den sonra kalan adayların olasılıkları, toplamları 1 olacak şekilde yeniden ölçeklenir. Aralarındaki oran değişmez; atılanların payı kalanlara orantılı dağıtılır.
:::

## Uç durumlar

Top-k'nin iki uç değeri, bildiğiniz iki yönteme karşılık gelir:

```python
print(top_k_filtrele(olasiliklar, 1))                # → {'güzel': 1.0}
print(len(top_k_filtrele(olasiliklar, 8)))           # → 8
print(round(top_k_filtrele(olasiliklar, 8)["masa"], 3))  # → 0.007
```

- **k = 1** ise yalnızca en olası aday kalır ve olasılığı 1 olur. Çekiliş her zaman aynı sonucu verir: bu, [açgözlü kod çözmedir](./greedy-decoding).
- **k, aday sayısına eşit ya da ondan büyükse** hiçbir şey kesilmez. Dağılım değişmez ("masa" yine 0.007) ve top-k, saf örneklemeyle aynı olur. Gerçek bir modelde sözlük on binlerce token içerdiği için, k = 50 bile sözlüğün çok küçük bir kısmıdır.

## Sabit k'nin sorunu

Top-k'nin en büyük zayıflığı, k'nin bağlamdan bağımsız olarak sabit olmasıdır. Modelin bazı adımlarda neredeyse emin, bazı adımlarda ise gerçekten kararsız olduğunu düşünün. Aynı k, iki durumda çok farklı sonuçlar verir.

İki bağlamı karşılaştıralım. Logitler yine örnek amaçlıdır.

- **"Türkiye'nin başkenti ..."** Burada model cevaptan neredeyse emindir. Olasılık tek bir adayda toplanır. Bu tür dağılıma **sivri** (**peaked**) dağılım denir.
- **"Kahvaltıda ... yedim"** Burada birçok cevap eşit derecede makuldür: peynir, zeytin, simit, yumurta... Olasılık birçok adaya yayılır. Bu tür dağılıma **düz** (**flat**) dağılım denir.

```python
baskent = {"Ankara": 9.0, "İstanbul": 4.5, "İzmir": 3.0, "Bursa": 2.5,
           "Konya": 2.0, "Paris": 1.0, "elma": 0.0, "mavi": -1.0}
kahvalti = {"peynir": 2.2, "zeytin": 2.1, "simit": 2.0, "yumurta": 2.0,
            "menemen": 1.9, "bal": 1.8, "domates": 1.8, "kaya": -2.0}

for ad, puanlar in [("başkent", baskent), ("kahvaltı", kahvalti)]:
    olasiliklar_b = softmax(puanlar)
    kalan = top_k_filtrele(olasiliklar_b, 3)
    disarida = [k for k in olasiliklar_b if k not in kalan]
    print(ad, {k: round(p, 3) for k, p in kalan.items()})
    print("   dışarıda kalan:", disarida)
```

```text
başkent {'Ankara': 0.987, 'İstanbul': 0.011, 'İzmir': 0.002}
   dışarıda kalan: ['Bursa', 'Konya', 'Paris', 'elma', 'mavi']
kahvaltı {'peynir': 0.367, 'zeytin': 0.332, 'simit': 0.301}
   dışarıda kalan: ['yumurta', 'menemen', 'bal', 'domates', 'kaya']
```

<LlmTopKFixedKDiagram />

İki sonuç da sorunludur, ama ters yönlerde:

- **Sivri dağılımda k = 3 fazla geldi.** Doğru cevap tek: Ankara. Ama top-k iki yanlış cevabı listede tuttu. Üstelik yeniden ölçekleme onların payını çok az da olsa artırdı: "İstanbul"un olasılığı 0.01093'ten 0.01096'ya çıktı. Her 1000 cevaptan yaklaşık 11'inde model Türkiye'nin başkentini İstanbul diye söyler.
- **Düz dağılımda k = 3 az geldi.** Yedi makul kahvaltılıktan dördü (yumurta, menemen, bal, domates) atıldı. Model hep peynir, zeytin ya da simit der. Çeşitlilik gereksiz yere kısıldı.

Holtzman ve arkadaşlarının 2019 tarihli makalesi bu sorunu ayrıntılı inceler. Makaleye göre dağılımın başı bazen onlarca, hatta yüzlerce makul seçenek arasında düzdür; küçük bir k burada sıradan ve sıkıcı metin riski taşır. Sivri dağılımlarda ise büyük bir k uygunsuz adayları içeri alır ve yeniden ölçekleme onların seçilme şansını artırır. Yazarlar, sabit bir k'nin farklı bağlamlarda en iyi sonucu vermediği sonucuna varır. Bu gözlem, bir sonraki sayfadaki [top-p örneklemenin](./top-p-sampling) çıkış noktasıdır: kesilecek aday sayısını sabit tutmak yerine dağılıma göre değiştirmek.

::: warning Eşit olasılıklı adaylardan biri keyfi olarak elenebilir
Çıktıda "simit" listede kaldı, "yumurta" atıldı. Oysa ikisinin logiti de 2.0, yani olasılıkları tamamen aynı. "Yumurta" yalnızca sözlükte sonra geldiği için elendi. Python belgelerine göre `heapq.nlargest`, `sorted(..., reverse=True)[:k]` ile eşdeğerdir; bu sıralama eşit değerlerde öğelerin ilk sırasını korur, bu yüzden önce gelen öğe kalır. Gerçek kütüphanelerde de sınırda eşitlik olduğunda hangi adayın kalacağı uygulamanın ayrıntısına bağlıdır. Sınırdaki adayların sonucu keyfi olabilir; top-k'nin sert bir kesme olduğunu unutmayın.
:::

::: warning Tek bir k değeri her bağlama uymaz
"k = 40 iyi bir değerdir" gibi genel kurallar yanıltıcıdır. Aynı k, model emin olduğunda yanlış cevaplara kapı açar, kararsız olduğunda iyi seçenekleri atar. Top-k'yi kullanıyorsanız, onu kuyruktaki çok sayıdaki anlamsız token'ı kesen kaba bir güvenlik sınırı olarak düşünün (örneğin k = 40 ya da 50), çeşitliliği ayarlamak içinse [sıcaklık](./temperature) ya da [top-p](./top-p-sampling) kullanın.
:::

::: tip Akılda tutun
Top-k, modelin ne kadar emin olduğuna bakmaz. Sivri dağılımda fazla, düz dağılımda az aday tutabilir.
:::

## Sıcaklıkla birlikte kullanım

Top-k, [sıcaklık](./temperature) ile birlikte kullanılabilir. Sıcaklık dağılımın şeklini değiştirir, top-k ise kaç adayın kalacağını belirler. İkisi farklı şeyleri kontrol eder:

- Top-k sıralamaya baktığı için, sıcaklık hangi k adayın kalacağını değiştirmez. Sıcaklık sıralamayı değiştirmez; en olası 3 aday her sıcaklıkta aynı üç adaydır.
- Ama sıcaklık, kalan k aday arasındaki olasılıkları değiştirir. Düşük sıcaklıkta "güzel" kalan üç aday arasında daha baskın olur, yüksek sıcaklıkta üçü birbirine yaklaşır.

Holtzman ve arkadaşlarının makalesindeki karşılaştırmalarda top-k = 40 ile sıcaklık 0.7 birlikte kullanılan bir ayar da vardır. Yani iki ayarı birlikte kullanmak alışılmadık değildir. Ama hangi ayarın ne etki yaptığını görmek için önce birini sabit tutup diğerini değiştirmek daha iyi bir başlangıçtır.

## API'lerde top-k (Kasım 2026)

Top-k, sıcaklık ve top-p kadar yaygın bir API parametresi değildir:

| Sağlayıcı | Top-k desteği (Kasım 2026) |
| --- | --- |
| OpenAI Chat Completions | `top_k` parametresi yoktur; yalnızca `temperature` ve `top_p` vardır. |
| Google Gemini API | `topK` vardır; varsayılanı modele göre değişir. Belgelere göre çekirdek örnekleme kullanan modeller `topK` ayarına izin vermez. Gemini 3.6 Flash ve daha yeni modellerde alan desteklenmez ve sessizce yok sayılır. |
| Anthropic Claude API | `top_k`, `temperature` ve `top_p` ile birlikte API sürümü `2026-10-21`'de kaldırıldı. |
| Hugging Face `transformers` | `top_k` vardır. Modelin `generation_config.json` dosyasında tanımlı değilse varsayılan 50'dir. Örnekleme `do_sample=True` ile açılmadıkça kullanılmaz. |

Top-k ayarını en çok, kendi sunucunuzda ya da bilgisayarınızda çalıştırdığınız [açık ağırlıklı modellerde](./open-weight-models) göreceksiniz. Bu araçların çoğu top-k, top-p ve sıcaklığı birlikte sunar.

## Pratik öneriler

- **Top-k'yi bir güvenlik sınırı olarak düşünün.** Sözlükteki on binlerce token'ın büyük çoğunluğu, herhangi bir adımda anlamsızdır. Kırk ya da elli gibi bir k, bu uzun kuyruğun tamamını keser ve makul adayların çoğunu tutar.
- **Çeşitliliği top-k ile değil, sıcaklık ya da top-p ile ayarlayın.** Top-k'yi çok küçültmek (örneğin 3), düz dağılımlarda iyi seçenekleri atar.
- **k = 1'in açgözlü kod çözme olduğunu unutmayın.** Rastgeleliği tamamen kaldırmak istiyorsanız, bunu açıkça açgözlü kod çözme ya da sıcaklık 0 ile yapmak daha anlaşılırdır.
- **Kullandığınız modelin desteğini kontrol edin.** Bazı API'lerde top-k hiç yoktur, bazılarında yeni modeller onu yok sayar.

::: tip Akılda tutun
Top-k basit ve hızlıdır, ama modelin ne kadar emin olduğunu hesaba katmaz. Kuyruğu kesmek için kaba bir sınır olarak kullanın; ince ayarı sıcaklık ya da top-p ile yapın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Top-k örnekleme | Top-k sampling | Yalnızca en olası k token arasından örnekleme yapmak. |
| Kuyruk | Tail | Tek tek olasılığı çok düşük olan çok sayıdaki aday. |
| Yeniden normalleştirme | Renormalization | Kalan olasılıkları, toplamları 1 olacak şekilde yeniden ölçeklemek. |
| Sivri dağılım | Peaked distribution | Olasılığın bir ya da birkaç adayda toplandığı dağılım. |
| Düz dağılım | Flat distribution | Olasılığın birçok adaya yakın oranlarda yayıldığı dağılım. |
| Kesmeli örnekleme | Truncation sampling | Bazı adayları atıp kalanlardan örnekleyen yöntemler. |
| Yığın | Heap | En büyük ya da en küçük öğeleri hızlıca bulmaya yarayan veri yapısı; Python'da `heapq`. |

## Özet

::: tip Özet
- Top-k, her adımda yalnızca en olası k token'ı tutar, kalanların olasılıklarını toplamları 1 olacak şekilde yeniden ölçekler ve onlar arasından örnekler.
- Fan ve ark. (2018), öykü üretiminde k = 10 ile örneklemenin ışın aramasından daha iyi sonuç verdiğini bildirdi.
- Örneğimizde k = 3, ilk üç adayın 0.802'lik toplam payını 1'e ölçekler: "güzel" 0.406'dan 0.506'ya çıkar, "masa" hiç seçilemez.
- k = 1 açgözlü kod çözmedir; k, aday sayısına eşitse top-k saf örneklemedir.
- Sabit k'nin sorunu: sivri dağılımlarda yanlış adayları içeride tutar, düz dağılımlarda iyi adayları atar. Bu sorun top-p'nin çıkış noktasıdır.
- Kasım 2026 itibarıyla OpenAI Chat Completions'ta top-k yoktur, Claude API onu kaldırmıştır, Gemini'nin yeni modelleri yok sayar. Hugging Face'te varsayılan 50'dir.
:::

## Kaynaklar

- [Fan, Lewis, Dauphin (2018): Hierarchical Neural Story Generation (arXiv)](https://arxiv.org/abs/1805.04833)
- [Holtzman ve ark. (2019): The Curious Case of Neural Text Degeneration (arXiv)](https://arxiv.org/abs/1904.09751)
- [Hugging Face blogu: How to generate text (Patrick von Platen, 2020)](https://huggingface.co/blog/how-to-generate)
- [Hugging Face Transformers belgeleri: Generation ve GenerationConfig](https://huggingface.co/docs/transformers/main_classes/text_generation)
- [Gemini API başvurusu: generateContent ve GenerationConfig](https://aistudio.google.com/api-reference/generate-content)
- [Python belgeleri: heapq modülü](https://docs.python.org/3/library/heapq.html)
