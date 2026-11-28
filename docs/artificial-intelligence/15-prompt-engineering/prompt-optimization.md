---
title: Prompt iyileştirme (Prompt Optimization)
description: Prompt'u ölçerek iyileştirmenin döngüsü (taban, değerlendirme kümesi, her seferinde tek değişiklik, ölçüm, tut ya da geri al), Python'da sürümleri karşılaştırmak ve hangi örneklerin değiştiğini görmek, geliştirme kümesine aşırı uyum, maliyet ve gecikmenin de bir hedef olması, tuzaklar.
---

# Prompt iyileştirme (Prompt Optimization)

Bir prompt'u "daha iyi" yapmak için çoğu kişi metni okur, bir şeyi beğenmez, birkaç cümle değiştirir ve modelden gelen bir iki cevaba bakıp karar verir. Bu yol hızlı görünür, ama bir değişikliğin işe yarayıp yaramadığını size söylemez. Bu sayfada prompt'u bir yazılım gibi, ölçerek ve her adımda tek bir şeyi değiştirerek iyileştirmeyi göreceksiniz.

::: info Bu konuda
- Neden "denedim, iyi görünüyor" yetmez?
- İyileştirme döngüsü: taban, değerlendirme kümesi, tek değişiklik, ölçüm, karar
- Python ile dört prompt sürümünü ölçmek
- Hangi örnek düzeldi, hangisi bozuldu?
- Geliştirme kümesine aşırı uyum
- Doğruluk tek hedef değildir: maliyet ve gecikme
- Tuzaklar
:::

## Neden "denedim, iyi görünüyor" yetmez?

Bir istem (**prompt**), modelin davranışını belirleyen bir programdır. Ama sıradan bir programdan iki farkı vardır. Birincisi, aynı girdiye her seferinde aynı cevabı vermeyebilir: [Sıcaklık](../10-large-language-models/temperature) sıfırdan büyükse cevaplar örneklenerek üretilir. İkincisi, küçük bir değişiklik beklenmedik yerleri etkileyebilir. Bir cümle eklemek, düzeltmek istediğiniz örneği düzeltirken başka iki örneği bozabilir.

Bu yüzden bir değişikliğin iyi olup olmadığını iki üç cevaba bakarak anlayamazsınız. Gördüğünüz cevaplar şans eseri iyi ya da kötü olabilir, ya da yalnızca baktığınız örneklerde iyi olabilir. Güvenilir bir karar için aynı soruları her sürüme sormanız ve sonuçları sayıyla karşılaştırmanız gerekir.

Bu sayfadaki yöntem, [Prompt tasarımı](./prompt-design) sayfasında kurduğunuz başarı ölçütlerinin ve test kümesinin üzerine kurulur. Tasarım "neyi istiyorum?" sorusunu cevaplar. İyileştirme ise "bu değişiklik beni hedefe yaklaştırdı mı?" sorusunu.

::: tip Akılda tutun
Bir prompt değişikliğini beğeninize göre değil, aynı sorular üzerinde ölçülen bir sayıya göre değerlendirin.
:::

## İyileştirme döngüsü

İyileştirme, aynı dört adımı tekrar eden bir döngüdür:

<PeOptimizationLoopDiagram />

**1. Taban.** Elinizdeki prompt'u olduğu gibi alın ve bir değerlendirme kümesi (**evaluation set**, kısaca "eval kümesi") hazırlayın. Bu küme, girdileri ve her girdi için beklenen cevabı ya da cevabın uyması gereken ölçütü içerir. Prompt'u bu kümede çalıştırın ve ilk puanı kaydedin. Taban puanı olmadan hiçbir şeyin iyileşip iyileşmediğini söyleyemezsiniz.

**2. Tek değişiklik.** Prompt'ta yalnızca bir şeyi değiştirin: bir cümle ekleyin, bir örneği değiştirin ya da bir biçim kuralı yazın. Aynı anda üç şeyi değiştirirseniz ve puan yükselirse, hangisinin işe yaradığını bilemezsiniz. Belki biri yararlı, biri etkisiz, biri zararlıdır ve zararlı olan yararlı olanın kazancını gizlemektedir.

**3. Ölç.** Yeni sürümü aynı eval kümesinde, aynı ayarlarla çalıştırın. Ayarlar (model, sıcaklık, en fazla token sayısı) değişirse karşılaştırma bozulur; puan farkının prompt'tan mı ayardan mı geldiğini ayıramazsınız.

**4. Karşılaştır ve karar ver.** Yeni puan eskisinden belirgin biçimde iyiyse değişikliği tutun; bu sürüm yeni taban olur. Değilse geri alın. "Belirgin" sözcüğü önemlidir: küçük bir eval kümesinde birkaç puanlık fark rastlantı olabilir. Bunu [Model değerlendirme](../10-large-language-models/model-evaluation) sayfasındaki "Sonuçların belirsizliği" bölümü anlatır.

Döngü, hedef puana ulaşıldığında ya da son birkaç deneme bir fark yaratmadığında durur. Her prompt'u sonsuza kadar iyileştiremezsiniz; bir noktadan sonra prompt'ta değil, görevin tanımında, verilen bağlamda ya da kullanılan modelde değişiklik gerekir.

::: tip Akılda tutun
Her turda tek bir şeyi değiştirin, aynı kümede ve aynı ayarlarla ölçün. İyileşmeyen değişikliği geri alın, ne kadar mantıklı görünse de.
:::

## Python ile dört prompt sürümünü ölçmek

Bir destek ekibi, gelen müşteri mesajlarını üç kategoriye ayırmak istiyor: `fatura`, `teknik` ve `iade`. Elimizde dört prompt sürümü var ve her biri bir öncekine tek bir şey ekliyor. Aşağıdaki kod bu dört sürümü iki ayrı kümede ölçer.

Kod gerçek bir model çağırmıyor. `sahte_model` fonksiyonu, bir modelin bu tür prompt'lara verdiği tipik tepkileri taklit etmek için elle yazılmış kurallardan oluşur: prompt'ta "Yalnızca kategori adını yaz" yoksa cevabı bir cümleyle verir, kategori tanımları yoksa "para çekildi" gibi dolaylı ifadeleri yanlış kategoriye koyar. Gerçek bir modelde bu davranışlar elbette kurallarla değil, modelin kendisinden gelir; ama ölçüm kodu aynı kalır.

```python
def token_tahmini(metin):
    return max(1, round(len(metin) / 3))


def sahte_model(prompt, mesaj):
    m = mesaj.lower()
    if "'para' geçen her mesaj fatura" in prompt and "para" in m:
        etiket = "fatura"
    elif "iade" in m or "geri gönder" in m:
        etiket = "iade"
    elif "fatura" in m or "ücret" in m:
        etiket = "fatura"
    elif "tanımlar:" in prompt.lower() and "çekildi" in m:
        etiket = "fatura"
    else:
        etiket = "teknik"
    if "Yalnızca kategori adını yaz" in prompt:
        return etiket
    return f"Bu mesajın kategorisi: {etiket}."


gelistirme_kumesi = [
    ("Faturamda iki kez ücret var.", "fatura"),
    ("Uygulama açılışta donuyor.", "teknik"),
    ("Ürünü iade etmek istiyorum.", "iade"),
    ("Kartımdan para çekildi ama sipariş yok.", "fatura"),
    ("Şifre sıfırlama e-postası gelmiyor.", "teknik"),
    ("Kutuyu geri gönderdim, ne zaman döner?", "iade"),
    ("Para yatırdım ama bakiyede görünmüyor.", "fatura"),
]

test_kumesi = [
    ("Bu ayki fatura neden yüksek?", "fatura"),
    ("Giriş yapınca hata kodu çıkıyor.", "teknik"),
    ("Paramı iade edin lütfen.", "iade"),
    ("Hesabımdan iki kez tutar çekildi.", "fatura"),
]


def dogruluk(prompt, kume):
    dogru = 0
    for mesaj, beklenen in kume:
        cevap = sahte_model(prompt, mesaj).strip().lower()
        if cevap == beklenen:
            dogru += 1
    return dogru / len(kume)


surumler = {
    "v0": "Müşteri mesajını fatura, teknik ya da iade olarak sınıflandır.",
    "v1": "Müşteri mesajını fatura, teknik ya da iade olarak sınıflandır. "
          "Yalnızca kategori adını yaz.",
    "v2": "Müşteri mesajını fatura, teknik ya da iade olarak sınıflandır. "
          "Yalnızca kategori adını yaz. Tanımlar: fatura = ödeme, ücret ya da "
          "hesaptan çekilen tutar; iade = ürünü geri verme; teknik = uygulama sorunları.",
    "v3": "Müşteri mesajını fatura, teknik ya da iade olarak sınıflandır. "
          "Yalnızca kategori adını yaz. Tanımlar: fatura = ödeme, ücret ya da "
          "hesaptan çekilen tutar; iade = ürünü geri verme; teknik = uygulama sorunları. "
          "'para' geçen her mesaj fatura sayılır.",
}

for ad, prompt in surumler.items():
    print(f"{ad}  gelistirme={dogruluk(prompt, gelistirme_kumesi):.2f}"
          f"  test={dogruluk(prompt, test_kumesi):.2f}  token={token_tahmini(prompt)}")
```

```text
v0  gelistirme=0.00  test=0.00  token=21
v1  gelistirme=0.71  test=0.75  token=30
v2  gelistirme=0.86  test=1.00  token=69
v3  gelistirme=1.00  test=0.75  token=82
```

Kodda üç parça var. `token_tahmini`, prompt'un uzunluğunu "her 3 karakter yaklaşık bir token" diye kabaca tahmin eder; gerçek sayı modelin token'laştırıcısına göre değişir, ama sürümleri birbiriyle karşılaştırmak için bu kaba tahmin yeterlidir. `dogruluk`, bir kümedeki her mesajı modele gönderir, cevabın başındaki ve sonundaki boşlukları atıp küçük harfe çevirir ve beklenen etiketle birebir karşılaştırır. Son döngü dört sürümü iki kümede ölçer.

Sonuçları sırayla okuyalım:

- **v0** hiçbir soruyu doğru cevaplamadı. Model aslında çoğu kategoriyi doğru buldu, ama cevabı "Bu mesajın kategorisi: fatura." gibi bir cümleyle verdi ve bu cümle `fatura` ile birebir eşleşmedi. Burada sorun modelin bilgisinde değil, cevabın biçimindedir.
- **v1** yalnızca "Yalnızca kategori adını yaz." cümlesini ekledi. Puan 0'dan 0,71'e çıktı. Tek bir biçim kuralı, ölçümün kendisini mümkün kıldı.
- **v2** kategori tanımlarını ekledi. "Kartımdan para çekildi" gibi mesajlar artık doğru kategoriye gitti ve geliştirme puanı 0,86'ya çıktı.
- **v3** geliştirme kümesinde kalan tek hatayı düzeltmek için "'para' geçen her mesaj fatura sayılır." kuralını ekledi. Geliştirme puanı 1,00 oldu. Ama test puanı 1,00'den 0,75'e düştü.

v3'te ne olduğuna aşağıda ayrıca bakacağız. Önce şunu fark edin: v0'dan v1'e geçiş, bir prompt'u iyileştirirken ilk bakmanız gereken yeri gösterir. Puan çok düşükse, önce cevapları gözle okuyun; sorun çoğu zaman modelin yanlış bilmesi değil, cevabın beklediğiniz biçimde gelmemesidir.

::: warning Ölçüm kodunuz da hatalı olabilir
v0'ın 0,00 puanı, ölçüm kodunun ne kadar katı olduğunu da gösterir. Modelin cevabını gerçekten yanlış mı buldunuz, yoksa doğru cevabı farklı bir biçimde mi yazdı? İkisini ayırmak için düşük puanlı her sürümde birkaç cevabı elle okuyun. Gerekirse ölçümü düzeltin (örneğin cevaptan etiketi ayıklayın), ama bunu bütün sürümler için aynı anda yapın; yoksa karşılaştırma bozulur.
:::

### Hangi örnek düzeldi, hangisi bozuldu?

Toplam puan, iki sürüm arasında neyin değiştiğini gizleyebilir. Puan aynı kalsa bile, bir sürüm iki örneği düzeltip iki başka örneği bozmuş olabilir. Bu yüzden sürümleri örnek örnek karşılaştırmak yararlıdır. Aşağıdaki kod önceki kodun devamıdır:

```python
def karsilastir(eski, yeni, kume):
    for mesaj, beklenen in kume:
        a = sahte_model(eski, mesaj).strip().lower() == beklenen
        b = sahte_model(yeni, mesaj).strip().lower() == beklenen
        if a != b:
            durum = "düzeldi" if b else "BOZULDU"
            print(f"{durum:8} {mesaj}")


print("v1 → v2")
karsilastir(surumler["v1"], surumler["v2"], gelistirme_kumesi + test_kumesi)
print("v2 → v3")
karsilastir(surumler["v2"], surumler["v3"], gelistirme_kumesi + test_kumesi)
```

```text
v1 → v2
düzeldi  Kartımdan para çekildi ama sipariş yok.
düzeldi  Hesabımdan iki kez tutar çekildi.
v2 → v3
düzeldi  Para yatırdım ama bakiyede görünmüyor.
BOZULDU  Paramı iade edin lütfen.
```

`karsilastir`, her örnek için eski ve yeni sürümün doğru olup olmadığını hesaplar ve yalnızca sonucu değişen örnekleri yazar. v1'den v2'ye geçişte iki örnek düzeldi, hiçbiri bozulmadı: temiz bir iyileştirme. v2'den v3'e geçişte ise bir örnek düzeldi, bir örnek bozuldu. "Paramı iade edin" mesajı "para" sözcüğünü içerdiği için yeni kural onu `fatura` yaptı, oysa müşteri açıkça iade istiyor.

::: tip Akılda tutun
Toplam puana ek olarak, hangi örneklerin düzelip hangilerinin bozulduğuna bakın. Bozulan her örnek, değişikliğin yan etkisini gösterir.
:::

## Geliştirme kümesine aşırı uyum

v3'ün durumu, prompt iyileştirmenin en yaygın tuzağıdır. Bir eval kümesine bakarak prompt'u ne kadar çok düzeltirseniz, prompt o kümenin rastlantısal özelliklerine o kadar çok uyar. Sonunda kümedeki her örneği doğru cevaplayan, ama yeni örneklerde daha kötü çalışan bir prompt elde edersiniz. Buna aşırı uyum (**overfitting**) denir.

<PeOptimizationOverfitDiagram />

Makine öğrenmesindeki çözüm burada da geçerlidir: veriyi ikiye ayırın. Döngü boyunca bakıp karar verdiğiniz kümeye geliştirme kümesi (**development set**) denir. Ayrılmış test kümesi (**held-out test set**) ise döngüye hiç girmez; yalnızca sürümü yayına almadan önce, son bir kontrol olarak kullanılır. Geliştirme puanı yükselirken test puanı düşüyorsa, prompt'u geliştirme kümesine uydurmaya başlamışsınız demektir. Bu ayrımın genel anlatımı [Model değerlendirme](../10-large-language-models/model-evaluation) sayfasının "Eğitim, doğrulama ve test kümeleri" bölümündedir.

Prompt'larda aşırı uyumun tipik belirtileri şunlardır:

- **Örneğe özel kurallar.** "'para' geçen her mesaj fatura sayılır" gibi bir kural, tek bir örneği düzeltmek için yazılmıştır. Gerçek dünyadaki mesajlar bu kurala uymaz. Kural yazacaksanız, görevin genel tanımını düzeltin ("hesaptan çekilen ya da yatırılan tutarlarla ilgili mesajlar fatura kategorisindedir"), tek bir sözcüğe bağlanmayın.
- **Eval örneklerini prompt'a kopyalamak.** Geliştirme kümesindeki bir mesajı az örnekli bir örnek olarak prompt'a koyarsanız, o örnek kesinlikle doğru cevaplanır. Puan yükselir ama hiçbir şey öğrenmemişsinizdir. Prompt'taki örnekleri eval kümesinden ayrı bir havuzdan seçin.
- **Uzayan istisna listeleri.** Prompt "ama şu durumda böyle, şu durumda şöyle" diye büyüyorsa, büyük olasılıkla tek tek hataları yamıyorsunuzdur. Bir adım geri çekilip kategori tanımlarının kendisinin belirsiz olup olmadığına bakın.

::: warning Test kümesine bakarak düzeltme yapmayın
Test puanı düşük çıktı diye prompt'u test kümesindeki hatalara bakarak düzeltirseniz, test kümesi artık bir geliştirme kümesi olur ve gerçek başarıyı ölçmez. Test kümesine yalnızca bir sürüme karar verdikten sonra bakın. Gerçekten bakmanız gerektiyse, yeni ve hiç görülmemiş bir test kümesi hazırlayın.
:::

::: warning Küçük kümelerde her fark anlamlı değildir
Bu sayfadaki kümeler, okunabilsin diye çok küçük. 7 örnekli bir kümede tek bir örneğin değişmesi puanı 0,14 oynatır. Gerçek bir projede her kategoriden onlarca örnek, sınır durumlar ve zor örnekler bulunmalıdır. Kümeniz küçükse, küçük puan farklarını gürültü kabul edin ve kararı örnek örnek karşılaştırmaya bakarak verin.
:::

::: tip Akılda tutun
Döngü boyunca yalnızca geliştirme kümesine bakın. Ayrılmış test kümesini en sonda, bir kez kullanın. Tek bir örneği düzelten kurallar yerine görevin genel tanımını düzeltin.
:::

## Doğruluk tek hedef değildir

Örnekteki tabloda doğruluğun yanında bir sütun daha vardı: token sayısı. v2'nin prompt'u v1'inkinin iki katından uzun. Her istekte bu prompt baştan okunduğu için, uzun bir prompt her istekte daha fazla girdi token'ı, yani daha yüksek maliyet ve biraz daha uzun bekleme süresi demektir.

Bir prompt'u iyileştirirken genellikle birkaç hedefi birlikte izlersiniz:

| Hedef | Nasıl ölçülür? | Neden önemli? |
| --- | --- | --- |
| Doğruluk ya da kalite | Eval kümesinde puan | Asıl iş bu |
| Biçime uyum | Cevabın kodla ayrıştırılabilme oranı | Cevabı bir program okuyorsa, biçim bozuksa doğru cevap da işe yaramaz |
| Girdi maliyeti | Prompt'un token sayısı × istek sayısı | Uzun prompt, her istekte yeniden ödenir |
| Çıktı maliyeti ve gecikme | Cevabın ortalama token sayısı, cevap süresi | Model cevabı token token ürettiği için uzun cevap daha geç biter |

Bu hedefler bazen çatışır. v2 doğruluğu artırdı ama prompt'u uzattı. Burada 0,15'lik doğruluk kazancı birkaç düzine token'a kesinlikle değer. Ama bir değişiklik prompt'u bin token uzatıp doğruluğu yalnızca 0,01 artırıyorsa, karar o kadar kolay değildir. Önceden bir kural koymak işinizi kolaylaştırır: "Doğruluk en az 0,02 artmıyorsa, prompt'u 50 token'dan fazla uzatan değişiklikleri kabul etme" gibi.

Uzun prompt'ları kısaltmanın yolları [Prompt sıkıştırma](./prompt-compression) konusunda, cevabın uzunluğunu sınırlamak [Prompt kısıtları](./prompt-constraints) konusunda anlatılır. Bu döngüyü elle değil de bir algoritmayla çalıştırmak ise [Otomatik prompt iyileştirme](./automatic-prompt-optimization) konusudur.

::: tip Akılda tutun
Her sürüm için doğruluğun yanında prompt'un token sayısını ve cevabın uzunluğunu da kaydedin. Hangi kazancın hangi maliyete değdiğini önceden kararlaştırın.
:::

## Tuzaklar

::: warning Bir model için iyileştirilen prompt, başka modelde aynı çalışmayabilir
Bir prompt'u belirli bir modelle ölçerek iyileştirdiniz. Model değiştiğinde (yeni bir sürüme geçtiğinizde ya da daha ucuz bir modele indiğinizde) aynı prompt farklı davranabilir. Model değişikliğini de bir prompt değişikliği gibi ele alın: aynı eval kümesinde yeniden ölçün. Prompt'u ve model kimliğini birlikte kaydetmenin yolu [Prompt sürümleme](./prompt-versioning) konusundadır.
:::

::: warning Sıcaklık sıfırdan büyükse tek çalıştırma yetmez
Cevaplar örneklenerek üretiliyorsa, aynı prompt aynı kümede iki çalıştırmada farklı puan alabilir. Bu durumda her sürümü birkaç kez çalıştırıp puanların ortalamasına ve yayılımına bakın. Tekrarlı çalıştırma ve geçme oranları [Prompt testi](./prompt-testing) konusunda anlatılır.
:::

::: warning Ezberlenmiş "sihirli cümleler" ölçülmeden eklenmemeli
İnternette "bu cümleyi eklerseniz model daha iyi cevap verir" türünden çok öneri dolaşır. Bunların bazıları belirli bir modelde, belirli bir görevde gerçekten işe yaramıştır. Örneğin OPRO çalışmasında (Yang ve arkadaşları, 2023) bir model tarafından bulunan "Take a deep breath and work on this problem step-by-step." (Derin bir nefes al ve bu problem üzerinde adım adım çalış) cümlesi, PaLM 2-L modeliyle GSM8K matematik testinde %80,2 doğruluk verdi; "Let's think step by step." cümlesiyle bu oran %71,8'di. Ama bu sonuç o modele ve o teste aittir. Sizin modelinizde ve görevinizde işe yarayıp yaramadığını yalnızca kendi eval kümeniz söyler. Her öneriyi bir değişiklik olarak döngüye sokun ve ölçün.
:::

::: danger Eval kümesine gerçek kullanıcı verisi koyarken dikkat
Eval kümesi gerçek müşteri mesajlarından oluşuyorsa, içinde ad, telefon, adres ya da kart bilgisi gibi kişisel veriler olabilir. Bu küme bir depoda saklanacak, ekipte paylaşılacak ve belki dış bir modele gönderilecektir. Kişisel verileri kümeye koymadan önce silin ya da maskeleyin; kümeye kimlerin erişebileceğini sınırlayın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Prompt iyileştirme | Prompt optimization | Prompt'u ölçerek, adım adım ve kontrollü biçimde daha iyi hale getirmek. |
| Değerlendirme kümesi | Evaluation set | Girdiler ve beklenen cevaplardan oluşan, prompt'u ölçmek için kullanılan küme. |
| Taban | Baseline | Değişikliklerin karşılaştırıldığı başlangıç sürümü ve puanı. |
| Geliştirme kümesi | Development set | İyileştirme döngüsü boyunca bakılıp karar verilen küme. |
| Ayrılmış test kümesi | Held-out test set | Döngüye hiç girmeyen, en sonda bir kez kullanılan küme. |
| Aşırı uyum | Overfitting | Prompt'un geliştirme kümesinin rastlantısal özelliklerine uyup yeni örneklerde kötüleşmesi. |
| Gecikme | Latency | İstek gönderildikten sonra cevabın gelmesine kadar geçen süre. |

## Özet

::: tip Özet
- Prompt değişikliklerini beğeniye göre değil, aynı eval kümesinde ölçülen sayılara göre değerlendirin.
- Döngü: taban puanı kaydet, tek bir şeyi değiştir, aynı küme ve ayarlarla ölç, iyileştiyse tut, iyileşmediyse geri al.
- Puan çok düşükse önce cevapları okuyun; sorun çoğu zaman biçimdedir. Örnekte tek bir biçim kuralı puanı 0'dan 0,71'e çıkardı.
- Toplam puanla birlikte örnek örnek karşılaştırma yapın; bir değişiklik bir örneği düzeltip başka birini bozabilir.
- Geliştirme kümesine bakarak yazılan örneğe özel kurallar aşırı uyuma yol açar. Örnekte v3 geliştirmede 1,00'e çıktı, testte 0,75'e düştü.
- Doğruluğun yanında token sayısını, maliyeti ve gecikmeyi de izleyin; hangi kazancın neye değdiğini önceden kararlaştırın.
:::

## Kaynaklar

- [Anthropic belgeleri (2026): değerlendirme testleri geliştirmek](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Yang ve arkadaşları (2023): Large Language Models as Optimizers (arXiv)](https://arxiv.org/abs/2309.03409)
