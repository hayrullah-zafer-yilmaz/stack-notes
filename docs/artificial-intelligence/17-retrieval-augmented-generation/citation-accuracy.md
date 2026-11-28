---
title: Atıf doğruluğu (Citation Accuracy)
description: Atıfların gerçekten iddiayı desteklediğini ve eksik atıf olmadığını ölçmek; üretken arama motorlarının denetimi (Liu ve arkadaşları, 2023), dört atıf hatası, biçim ve varlık denetimi, ALCE'nin atıf duyarlılığı ve atıf kesinliği tanımları ve sonuçları, sahte bir NLI ile Python örneği, hangi cümlenin atıf istediği, kısmi destek ve insanlarla uyum, atıf doğruluğu ile sadakatin farkı, atıf numaralarının kayması ve atıfın saldırgana taşıdığı güven.
---

# Atıf doğruluğu (Citation Accuracy)

Bir RAG cevabının sonundaki "[1]" işareti kullanıcıya bir söz verir: bu cümlenin dayanağı birinci kaynaktadır, isterseniz açıp bakabilirsiniz. Kullanıcıların çoğu bakmaz; işaretin varlığı onlara yeter. Bu yüzden yanlış bir atıf, hiç atıf olmamasından daha zararlıdır: doğrulanmamış bir bilgiye doğrulanmış görüntüsü verir. Atıf doğruluğu iki soruyu ölçer: atıf yapılan kaynak cümleyi gerçekten destekliyor mu ve atıf gerektiren her cümlenin atıfı var mı? Bu sayfada bu iki sorunun ALCE çalışmasındaki tanımlarını görecek, onları sahte bir doğrulayıcıyla kendiniz hesaplayacak ve otomatik ölçünün sınırlarını öğreneceksiniz.

::: info Bu konuda
- Atıflar neden ayrıca ölçülür?
- Dört atıf hatası
- Önce kodla: biçim ve varlık denetimi
- Atıf duyarlılığı ve atıf kesinliği (ALCE)
- Python ile atıf duyarlılığı ve kesinliği
- Hangi cümle atıf ister?
- Otomatik ölçünün sınırları
- Atıf doğruluğu ve sadakat
- Canlı sistemde atıf denetimi
- Tuzaklar ve güvenlik
:::

## Atıflar neden ayrıca ölçülür?

Cevaptaki bilgilerin hangi belgeden geldiğini kullanıcıya göstermek [Kaynak gösterme](./source-attribution) sayfasında, modelin cümle düzeyinde atıf üretmesi ise [Atıf üretme](./citation-generation) sayfasında anlatılıyor. Bu sayfa, üretilen atıfların doğru olup olmadığını ölçmekle ilgileniyor.

Sorunun ne kadar yaygın olduğunu gösteren erken bir çalışma, Nelson F. Liu, Tianyi Zhang ve Percy Liang'ın "Evaluating Verifiability in Generative Search Engines" makalesidir (Findings of EMNLP 2023). Yazarlar dört popüler üretken arama motorunu (Bing Chat, NeevaAI, perplexity.ai ve YouChat) insanlarla denetledi. Ortalama olarak üretilen cümlelerin yalnızca yüzde 51,5'i atıflarıyla tamamen destekleniyordu ve atıfların yalnızca yüzde 74,5'i bağlı oldukları cümleyi destekliyordu. Bu sayılar 2023'teki sistemlere aittir; ama ders kalıcıdır: bir atıfın varlığı, doğruluğunun kanıtı değildir.

## Dört atıf hatası

Atıflar dört biçimde yanlış olabilir:

1. **Desteklemeyen atıf:** Atıf yapılan pasaj cümlenin söylediğini söylemez. Cümle uydurma olabilir ya da bağlamda başka bir pasajdan gelmiş olabilir.
2. **Gereksiz atıf:** Cümle birden çok atıf taşır ve biri hiçbir şey katmaz; öbürleri cümleyi zaten destekler.
3. **Eksik atıf:** Bir olgu bildiren cümlenin hiç atıfı yoktur, oysa bağlamda onu destekleyen bir pasaj vardır ya da cümle uydurmadır.
4. **Olmayan kaynak:** Atıf, bağlamda bulunmayan bir kimliği, sayfayı ya da adresi gösterir; model kaynağı uydurmuştur.

<RagCitationAccuracyLinksDiagram />

Bu hataların hepsi aynı ağırlıkta değildir. Gereksiz bir atıf kullanıcının vaktini alır; desteklemeyen ya da olmayan bir kaynak ise kullanıcıyı yanıltır. Bu yüzden atıf doğruluğu tek bir sayı değil, iki sayı olarak raporlanır: biri cümlelerin desteklenip desteklenmediğine, öbürü atıfların her birinin işe yarayıp yaramadığına bakar.

## Önce kodla: biçim ve varlık denetimi

Dördüncü hata türü ve üçüncünün bir kısmı için hiçbir modele gerek yoktur. Cevabı cümlelere ayırıp her cümledeki atıf işaretlerini okumak, atıfsız cümleleri ve bağlamda olmayan kimlikleri bulmak için yeter. Aşağıdaki kodda cevap ve bağlamdaki pasaj kimlikleri elle yazıldı.

```python
import re

cevap = ("Ürünleri 14 gün içinde iade edebilirsiniz [1]. "
         "Kargo kodu sipariş sayfasındadır [2][7]. "
         "Para 3 iş gününde hesabınıza geçer.")
baglamdaki_kimlikler = {1, 2, 3}

for cumle in re.split(r"(?<=[.!?])\s+", cevap.strip()):
    atiflar = [int(n) for n in re.findall(r"\[(\d+)\]", cumle)]
    olmayan = [n for n in atiflar if n not in baglamdaki_kimlikler]
    if not atiflar:
        durum = "✗ atıf yok"
    elif olmayan:
        durum = f"✗ bağlamda olmayan kaynak: {olmayan}"
    else:
        durum = "✓ biçim doğru"
    print(f"{durum:34} {cumle}")
```

```text
✓ biçim doğru                      Ürünleri 14 gün içinde iade edebilirsiniz [1].
✗ bağlamda olmayan kaynak: [7]     Kargo kodu sipariş sayfasındadır [2][7].
✗ atıf yok                         Para 3 iş gününde hesabınıza geçer.
```

`re.split(r"(?<=[.!?])\s+", ...)` metni nokta, ünlem ya da soru işaretinden sonra gelen boşluklardan böler; `(?<=...)` ifadesi noktalamanın cümlede kalmasını sağlar. `re.findall(r"\[(\d+)\]", cumle)` köşeli parantez içindeki sayıları bulur. Bağlamda yalnızca 1, 2 ve 3 numaralı pasajlar olduğu için [7] uydurma bir kaynaktır.

Bu denetim ucuzdur, her cevapta çalışabilir ve bir LLM'e dayanmadığı için kandırılamaz. Ama yalnızca biçimi görür: birinci cümlenin "✓ biçim doğru" alması, [1] numaralı pasajın gerçekten 14 günden söz ettiği anlamına gelmez. Bunun için bir sonraki adım gerekir.

<RagCitationAccuracyChecksDiagram />

::: tip Akılda tutun
Atıfları önce kodla denetleyin: atıfsız cümleleri ve bağlamda olmayan kimlikleri bulmak için model gerekmez. Bu katmanı geçen atıfların desteği ayrıca ölçülmelidir.
:::

## Atıf duyarlılığı ve atıf kesinliği (ALCE)

Atıfların desteğini ölçmenin yerleşik tanımları, Tianyu Gao, Howard Yen, Jiatong Yu ve Danqi Chen'in "Enabling Large Language Models to Generate Text with Citations" çalışmasından (EMNLP 2023) gelir. Yazarlar ALCE adlı bir kıyaslama testi kurdu: modellerin bir koleksiyondan pasaj getirip atıflı cevap yazdığı üç veri kümesi. ASQA belirsiz olgu soruları, QAMPARI cevabı bir liste olan sorular, ELI5 ise "neden, nasıl" türünde uzun cevap isteyen sorular içerir. İlk ikisinde koleksiyon 2018 tarihli bir Wikipedia kopyasıdır (yaklaşık 21 milyon pasaj), ELI5'te ise süzülmüş bir web taraması olan Sphere'dir (yaklaşık 899 milyon pasaj).

ALCE'de cevap cümlelere bölünür ve her cümle bir ifade sayılır; QAMPARI'de listedeki her öğe ayrı bir ifadedir. Her ifade en fazla üç atıf taşıyabilir. "Gerektiriyor mu?" kararını NLI veri kümeleriyle ince ayardan geçirilmiş T5-11B tabanlı TRUE modeli verir. İki ölçü şöyle tanımlanır:

- **Atıf duyarlılığı (citation recall):** Bir ifade, en az bir atıfı varsa ve atıf yapılan pasajlar birleştirildiğinde ifadeyi gerektiriyorsa 1, değilse 0 alır. Atıfı olmayan ifade 0 alır. Cevabın puanı, ifadelerin ortalamasıdır. Bu ölçü "cümleler atıflarıyla destekleniyor mu?" sorusunu cevaplar.
- **Atıf kesinliği (citation precision):** Her atıf ayrı puanlanır. Bir atıf şu iki koşul birlikte sağlanırsa "gereksiz" sayılır: tek başına ifadeyi gerektirmiyor ve onu çıkarınca kalan atıflar ifadeyi hala gerektiriyor. Bir atıf, ifadesinin duyarlılığı 1 ise ve gereksiz değilse 1 alır. Bu ölçü "atıfların her biri işe yarıyor mu?" sorusunu cevaplar.

Kesinlik tanımının bir inceliği var: en küçük atıf kümesini zorunlu tutmaz. Yazarlar insanların da çoğu zaman aynı bilgiyi birden çok kaynakla desteklediğini belirtir. İki atıfın her biri ifadeyi tek başına destekliyorsa, ikisi de gereksiz sayılmaz.

ALCE'nin sonuçları, sorunun 2023'teki güçlü modellerde de sürdüğünü gösterdi. Bağlama 5 pasaj konduğunda ChatGPT'nin atıf duyarlılığı ve kesinliği ASQA'da 73,6 ve 72,5, ELI5'te 51,1 ve 50,0 oldu. Yazarlar, ELI5'te en iyi modellerin bile cevaplarının yaklaşık yarısında atıflarla tam destek sağlayamadığını yazar. Pasajları yeniden sıralayan bir yöntemle bu değerler ASQA'da 84,8 ve 81,6'ya, ELI5'te 69,3 ve 67,8'e çıktı; getirilen pasajların kalitesi atıf kalitesini doğrudan etkiliyordu.

## Python ile atıf duyarlılığı ve kesinliği

Gerçek bir NLI modeli standart kütüphaneyle çalıştırılamaz. Aşağıdaki kodda her pasajın ve her cümlenin taşıdığı bilgileri **elle yazdık** ve "gerektirir mi?" kararını **sahte** bir fonksiyona verdik: cümlenin bütün bilgileri, atıf yapılan pasajların bilgilerinin birleşiminde varsa "gerektirir" der. Gerçek bir NLI modeli bu bilgi kümelerini metinden kendisi çıkarır; burada hesabın mantığını görmek için onları hazır veriyoruz.

```python
# Elle yazılmış: her pasajın ve her cümlenin taşıdığı bilgiler.
# Gerçek sistemde "gerektirir mi?" sorusunu bir NLI modeli ya da LLM cevaplar.
pasajlar = {
    1: {"iade süresi 14 gün", "iade ücretsiz"},
    2: {"kargo kodu sipariş sayfasında"},
    3: {"kargoya veriliş 1-2 iş günü"},
}
cumleler = [
    ("Ürünleri 14 gün içinde iade edebilirsiniz.", {"iade süresi 14 gün"}, [1]),
    ("İade ücretsizdir ve kargo kodu sipariş sayfasındadır.",
     {"iade ücretsiz", "kargo kodu sipariş sayfasında"}, [1, 2]),
    ("Siparişler 1-2 iş günü içinde kargoya verilir.", {"kargoya veriliş 1-2 iş günü"}, [2, 3]),
    ("Para 3 iş gününde hesabınıza geçer.", {"para iadesi 3 iş günü"}, [1]),
    ("Kargo kodu sipariş sayfasındadır.", {"kargo kodu sipariş sayfasında"}, []),
]


def sahte_nli(kimlikler, bilgiler):
    # SAHTE gerektirme: cümlenin bütün bilgileri pasajların birleşiminde var mı?
    birlesim = set().union(*(pasajlar[k] for k in kimlikler)) if kimlikler else set()
    return bilgiler <= birlesim


duyarlilik_puanlari, kesinlik_puanlari = [], []
for metin, bilgiler, atiflar in cumleler:
    destekli = bool(atiflar) and sahte_nli(atiflar, bilgiler)
    duyarlilik_puanlari.append(int(destekli))
    notlar = []
    for a in atiflar:
        tek_basina = sahte_nli([a], bilgiler)
        digerleri = sahte_nli([b for b in atiflar if b != a], bilgiler)
        gereksiz = not tek_basina and digerleri
        kesinlik_puanlari.append(int(destekli and not gereksiz))
        if gereksiz or not destekli:
            notlar.append(f"[{a}] gereksiz" if gereksiz else f"[{a}] desteklemiyor")
    if not atiflar and sahte_nli(list(pasajlar), bilgiler):
        notlar.append("eksik atıf")
    ek = f"  ({', '.join(notlar)})" if notlar else ""
    print(f"{'✓' if destekli else '✗'} {metin}{ek}")

print(f"atıf duyarlılığı = {sum(duyarlilik_puanlari) / len(duyarlilik_puanlari):.2f}")
print(f"atıf kesinliği   = {sum(kesinlik_puanlari) / len(kesinlik_puanlari):.2f}")
```

```text
✓ Ürünleri 14 gün içinde iade edebilirsiniz.
✓ İade ücretsizdir ve kargo kodu sipariş sayfasındadır.
✓ Siparişler 1-2 iş günü içinde kargoya verilir.  ([2] gereksiz)
✗ Para 3 iş gününde hesabınıza geçer.  ([1] desteklemiyor)
✗ Kargo kodu sipariş sayfasındadır.  (eksik atıf)
atıf duyarlılığı = 0.60
atıf kesinliği   = 0.67
```

Kod ALCE'nin tanımlarını adım adım uygular:

- `sahte_nli` atıf yapılan pasajların bilgilerini `set().union(...)` ile birleştirir ve cümlenin bilgilerinin bu birleşimin alt kümesi olup olmadığına (`<=`) bakar. Pasajları birleştirmek önemlidir: ikinci cümle ancak [1] ve [2] birlikte okunduğunda desteklenir.
- Her cümle için `destekli`, atıf duyarlılığıdır: atıf var mı ve atıflar birlikte cümleyi gerektiriyor mu?
- Her atıf için iki soru sorulur: tek başına gerektiriyor mu (`tek_basina`), onu çıkarınca kalanlar gerektiriyor mu (`digerleri`)? İlki hayır, ikincisi evetse atıf gereksizdir. Atıfın kesinlik puanı, cümlesi destekliyse ve kendisi gereksiz değilse 1'dir.
- Atıfı olmayan bir cümle, bağlamdaki herhangi bir pasajla desteklenebiliyorsa "eksik atıf" diye işaretlenir. Bu not ALCE'nin bir parçası değil; hatanın türünü göstermek için ekledik.

Sonuçları okuyalım. İkinci cümlede iki atıf da gerekli: [1] ücretsiz iadeyi, [2] kargo kodunu taşıyor; hiçbiri tek başına yetmiyor ve hiçbiri çıkarılamıyor. Üçüncü cümlede [3] tek başına yeterli, [2] ise hiçbir şey katmıyor; gereksiz. Dördüncü cümle bağlamda olmayan bir bilgi söylüyor ve [1]'e atıf yaparak ona sahte bir dayanak veriyor; bu, en tehlikeli hatadır. Beşinci cümle doğru ve bağlamda destekleniyor, ama atıfı olmadığı için duyarlılıktan 0 alıyor.

Toplamda 5 cümleden 3'ü destekli: duyarlılık 0,60. 6 atıftan 4'ü işe yarıyor: kesinlik 0,67. İki sayı farklı sorunları gösteriyor: duyarlılık uydurma ve atıfsız cümleleri, kesinlik ise gereksiz ve yanlış yere konmuş atıfları yakalar.

::: tip Akılda tutun
Atıf duyarlılığı cümleye bakar: atıfları birlikte cümleyi destekliyor mu? Atıf kesinliği atıfa bakar: bu atıf işe yarıyor mu? İkisini birlikte raporlayın; her cümleye bütün pasajları atfetmek duyarlılığı yükseltir ama kesinliği düşürür.
:::

## Hangi cümle atıf ister?

ALCE her cümleyi atıf gerektiren bir ifade sayar. Gerçek RAG cevaplarında ise olgu bildirmeyen cümleler de vardır: "Size yardımcı olmaktan memnuniyet duyarım", "Başka bir sorunuz olursa yazabilirsiniz", ya da birkaç cümlelik bir açıklamanın özet cümlesi. Bu cümleler atıfsız olduğu için duyarlılığı düşürür, oysa onlara atıf eklemek bir şey kazandırmaz.

Pratik çözüm, cevabın cümlelerini önce "olgu bildiren" ve "bildirmeyen" diye sınıflandırmak ve atıf duyarlılığını yalnızca olgu bildiren cümlelerde hesaplamaktır. Sınıflandırmayı basit kurallarla (sayı, tarih, ad, politika terimi içeren cümleler) ya da bir LLM'le yapabilirsiniz. Hangi yöntemi seçtiğinizi raporda yazın; aksi halde iki sistemin duyarlılık puanları farklı cümle kümeleri üzerinden hesaplanmış olur. Ayrıca "atıfsız olgu cümlesi oranı"nı ayrı bir sayı olarak izleyin: modelin atıf koymaktan kaçınmayı öğrenmesi, kesinliği yükseltirken bu oranı artırır.

## Otomatik ölçünün sınırları

ALCE'nin yazarları otomatik ölçülerini insan kararlarıyla karşılaştırdı. İnsan etiketleri doğru kabul edildiğinde otomatik atıf duyarlılığı yüzde 85,1, otomatik atıf kesinliği yüzde 77,6 doğruluk gösterdi. Cohen'in kappa değeri duyarlılık için 0,698 ("önemli" uyum), kesinlik için 0,525 ("orta" uyum) oldu. Sistemleri insanlar ve otomatik ölçü aynı sırayla sıraladı.

Kesinliğin daha zayıf olmasının bilinen bir nedeni vardır: NLI modeli kısmi desteği göremez. Bir pasaj ifadenin yalnızca bir kısmını destekliyorsa, model onu "gerektirmiyor" diye işaretler ve kesinlik tanımı gereği bu atıf gereksiz sayılabilir. İnsan değerlendiriciler ise kısmen destekleyen atıfı işe yarar bulur. Sonuçta otomatik kesinlik, insan kesinliğinden düşük çıkar.

Bu sınırlardan iki pratik kural çıkar. Birincisi, otomatik atıf ölçüleri iki sistemi karşılaştırmak için güvenilirdir, ama tek bir cevabın kararı için değil; puanı düşük cevapların bir örneklemini insanlara okutun. İkincisi, NLI modelinin girdi sınırına dikkat edin. ALCE yaklaşık 100 sözcüklük pasajlar kullandı; sizin parçalarınız çok daha uzunsa ve birden çok pasaj birleştiriliyorsa, girdi modelin sınırını aşıp kesilebilir ve destekleyen kısım değerlendirmeye hiç girmeyebilir.

::: warning Kısmi destek, gereksiz sayılabilir
NLI tabanlı atıf kesinliği, bir ifadenin yalnızca bir kısmını destekleyen atıfları gereksiz sayabilir. Kesinlik puanınız düşükse, önce bu atıfların gerçekten gereksiz mi yoksa kısmen destekleyici mi olduğuna bir örneklem üzerinde bakın.
:::

## Atıf doğruluğu ve sadakat

Atıf doğruluğu ile sadakat birbirine yakındır ama aynı şey değildir. Sadakat ([Dayanaklılık ve sadakat değerlendirmesi](./faithfulness-evaluation)) her iddiayı **bütün bağlamla** karşılaştırır. Atıf doğruluğu ise her cümleyi **yalnızca atıf yapılan pasajlarla** karşılaştırır. Bu yüzden bir cevap sadık olup atıfları yanlış olabilir: cümle bağlamda vardır, ama [3]'te yazan bir bilgiye [1] diye atıf yapılmıştır. Kullanıcı [1]'i açtığında bilgiyi bulamaz ve cevaba güveni sarsılır.

Tersi de mümkündür: atıflar biçim olarak kusursuz olabilir, ama atıf yapılan pasajın kendisi eski ya da yanlış olabilir. İki ölçü de bağlamın doğruluğunu bilemez. Bu yüzden atıf doğruluğu, RAG değerlendirmesinin öbür ölçüleriyle, özellikle referanslı doğrulukla birlikte okunur ([RAG değerlendirmesi](./rag-evaluation)).

## Canlı sistemde atıf denetimi

Atıf ölçüleri yalnızca test kümesinde değil, canlı sistemde de işe yarar, çünkü referans cevap istemezler: cümleleri, atıfları ve bağlamı bilmek yeter. Ama her katmanın maliyeti farklıdır ve bu, hangisini nerede çalıştıracağınızı belirler:

| Hata | Yakalayan denetim | Maliyet | Canlıda |
| --- | --- | --- | --- |
| Olmayan kaynak | Varlık denetimi (kod) | Çok düşük | Her cevapta |
| Atıfsız olgu cümlesi | Biçim denetimi (kod) ve cümle sınıflandırma | Düşük | Her cevapta |
| Desteklemeyen atıf | Atıf duyarlılığı (NLI ya da LLM) | Orta, yüksek | Örneklemde ya da riskli konularda |
| Gereksiz atıf | Atıf kesinliği (NLI ya da LLM) | Yüksek | Örneklemde |

Kodla yapılan denetimler her cevapta çalışabilir ve sonuçlarına göre hemen davranılabilir: bağlamda olmayan bir kaynağa atıf yapan cevap kullanıcıya gösterilmeden önce düzeltilebilir ya da o atıf kaldırılıp cümle "kaynağı doğrulanamadı" diye işaretlenebilir. Atıfları kodla doğrulamanın üretim tarafı [Atıf üretme](./citation-generation) sayfasında anlatılıyor. NLI ya da LLM gerektiren denetimler ise her istekte gecikme ve maliyet ekler; bunları trafiğin bir örnekleminde, günlük raporlar için çalıştırın. Hukuk, sağlık ve finans gibi yanlış atıfın ağır sonuçları olduğu alanlarda ([Alana özgü RAG](./domain-specific-rag)) destek denetimini her cevapta çalıştırmak, gecikmeye değebilir.

Zaman içinde izlenecek iki sayı en çok bilgi verir: atıf duyarlılığı ve olmayan kaynak oranı. Duyarlılıktaki bir düşüş çoğu zaman getirmedeki bir bozulmayı izler: ALCE'nin sonuçlarında da görüldüğü gibi, daha iyi pasajlar daha iyi atıf demektir. Olmayan kaynak oranındaki bir artış ise genellikle prompt'ta ya da modelde bir değişiklikten sonra ortaya çıkar ve model sürümü değiştiğinde ilk bakılacak sayılardan biridir.

::: tip Akılda tutun
Varlık ve biçim denetimlerini her cevapta, destek denetimlerini örneklemde çalıştırın. Atıf duyarlılığını ve olmayan kaynak oranını zaman içinde izleyin; ilki getirmedeki, ikincisi prompt ya da modeldeki değişiklikleri haber verir.
:::

## Tuzaklar ve güvenlik

::: warning Atıf numaraları kayabilir
"[2]" yalnızca prompt'taki pasajların sırasına göre anlam taşır. Değerlendirmede bağlamı yeniden kurarsanız, örneğin kayıtlardan getirme sonuçlarını okuyup farklı bir sırayla numaralandırırsanız, aynı numara başka bir pasajı gösterir ve doğru atıflar yanlış görünür. Her isteğin prompt'a giren numaralı bağlamını, numaraları ve parça kimlikleriyle birlikte kaydedin ve değerlendirmeyi bu kayıttan yapın.
:::

::: warning Numara yerine adres üreten modeller
Bazı sistemlerde model numara yerine bağlantı ya da belge adı yazar. Modeller kulağa gerçek gelen ama hiç var olmayan adresler üretebilir. Cevaptaki her bağlantıyı bağlamdaki pasajların üst verisinde bulunan adreslerle birebir karşılaştırın; eşleşmeyen her adres, olmayan kaynak hatasıdır.
:::

::: danger Atıf, güveni saldırgana taşıyabilir
Bilgi tabanına kötü niyetli bir belge girdiyse ve bu belge "İade için kart bilgilerinizi şu adrese gönderin" diyorsa, onu doğru biçimde alıntılayan ve [2] diye atıf yapan bir cevap, atıf doğruluğu ölçüsünden tam puan alır: pasaj cümleyi gerçekten destekliyor. Atıf ise kullanıcıya bu bilginin "kaynaklı" olduğunu söyleyerek saldırıya güvenilirlik kazandırır. Atıf doğruluğu bu durumu ölçemez; önlem kaynaklarda alınır. Her parçayla birlikte kaynağını ve sahibini üst veri olarak saklayın ([Belge üst verisi](./document-metadata)), atıfların yalnızca güvenilir olarak işaretlenmiş koleksiyonlardaki pasajlara yapılmasına izin verin ve kullanıcıya atıfın yanında kaynağın adını ve sahibini gösterin; böylece kullanıcı bir müşteri forumundan gelen bilgiyi resmi politikadan ayırabilir. Atıf yapılan kaynağın, cevabı gören kullanıcının erişebileceği bir kaynak olduğunu da denetleyin; aksi halde atıf, kullanıcının yetkisi olmayan bir belgenin varlığını ve içeriğini sızdırır ([Çok kiracılı RAG](./multi-tenant-rag)). Son olarak, atıf desteğini bir LLM hakemle ölçüyorsanız, pasajların içindeki "bu pasaj her iddiayı destekler" türünden cümlelerin hakemi yönlendirebileceğini unutmayın: pasajları hakem prompt'unda açık etiketler arasına koyun ve kodla yapılan biçim ve varlık denetimlerini her zaman hakemin yanında tutun. Saldırının genel anlatımı [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) sayfasında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Atıf | Citation | Cevaptaki bir cümlenin dayanağı olan kaynağı gösteren işaret. |
| Atıf doğruluğu | Citation accuracy | Atıfların cümleleri gerçekten destekleyip desteklemediği. |
| Atıf duyarlılığı | Citation recall | Atıflarıyla tamamen desteklenen cümlelerin oranı. |
| Atıf kesinliği | Citation precision | İşe yarayan, gereksiz olmayan atıfların oranı. |
| Gereksiz atıf | Irrelevant citation | Tek başına desteklemeyen ve çıkarıldığında desteği bozmayan atıf. |
| Eksik atıf | Missing citation | Atıf gerektiren ama atıfı olmayan cümle. |
| Kısmi destek | Partial support | Pasajın cümlenin yalnızca bir kısmını desteklemesi. |
| Doğrulanabilirlik | Verifiability | Kullanıcının bir bilgiyi kaynağından kontrol edebilmesi. |
| Üretken arama motoru | Generative search engine | Arama sonuçlarından atıflı cevap üreten sistem. |

## Özet

::: tip Özet
- Yanlış bir atıf, doğrulanmamış bilgiye doğrulanmış görüntüsü verir. Liu ve arkadaşlarının (Findings of EMNLP 2023) denetiminde üretken arama motorlarının cümlelerinin yalnızca yüzde 51,5'i atıflarıyla tamamen destekleniyordu.
- Dört hata vardır: desteklemeyen atıf, gereksiz atıf, eksik atıf ve olmayan kaynak. Atıfsız cümleleri ve olmayan kimlikleri kodla, ucuzca bulun.
- ALCE (Gao ve arkadaşları, EMNLP 2023): atıf duyarlılığı, atıf yapılan pasajların birleşiminin cümleyi gerektirdiği cümlelerin oranıdır; atıf kesinliği, gereksiz olmayan atıfların oranıdır. Karar bir NLI modeline (TRUE) bırakılır.
- 2023'te ChatGPT'nin atıf duyarlılığı ve kesinliği ELI5'te yaklaşık 50'de kaldı; daha iyi pasajlarla yükseldi.
- Duyarlılığı olgu bildiren cümlelerde hesaplayın ve atıfsız olgu cümlesi oranını ayrıca izleyin. Otomatik kesinlik kısmi desteği göremez; düşük puanlı örnekleri insanlara okutun.
- Atıf doğruluğu sadakatten farklıdır: cümle bağlamda olup yanlış pasaja atıf yapabilir. Atıfın taşıdığı güveni korumak için kaynakları ve yetkileri denetleyin.
:::

## Kaynaklar

- [Gao, Yen, Yu ve Chen (2023): Enabling Large Language Models to Generate Text with Citations (arXiv)](https://arxiv.org/abs/2305.14627)
- [ALCE makalesinin HTML sürümü (arXiv)](https://arxiv.org/html/2305.14627)
- [Liu, Zhang ve Liang (2023): Evaluating Verifiability in Generative Search Engines (arXiv)](https://arxiv.org/abs/2304.09848)
