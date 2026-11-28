---
title: Prompt mühendisliğinin temelleri (Prompt Engineering Fundamentals)
description: Prompt mühendisliğinin tanımı, çıktının neden prompt'un sözcüklerine bağlı olduğu, bir prompt'un mesaj listesi, sohbet şablonu, token'lar ve bağlam penceresi üzerinden modele ulaşması, Python'da yinele ve ölç döngüsü, prompt'un doğru araç olmadığı durumlar ve bölümdeki tekniklerin haritası.
---

# Prompt mühendisliğinin temelleri (Prompt Engineering Fundamentals)

Bir dil modeline aynı işi iki farklı cümleyle anlattığınızda iki farklı sonuç alabilirsiniz. Biri programınızın okuyabileceği tek bir sözcük döndürür, öbürü uzun ve nazik bir paragraf. Prompt mühendisliği bu farkı şansa bırakmadan yönetme işidir. Bu sayfa bölümün giriş kapısıdır: işin ne olduğunu, prompt'unuzun modele hangi yoldan ulaştığını ve neden her değişikliği ölçmeniz gerektiğini anlatır.

::: info Bu konuda
- Prompt mühendisliği nedir, ne değildir?
- Modelin cevabı neden sözcük seçimine bu kadar bağlı?
- Bir prompt modele nasıl ulaşır: mesaj listesi, sohbet şablonu, token'lar, bağlam penceresi
- Python'da yinele ve ölç döngüsü
- Prompt'un doğru araç olmadığı durumlar
- Bölümdeki tekniklerin haritası
:::

## Prompt mühendisliği nedir?

Bir dil modeline gönderdiğiniz metnin tamamına istem (**prompt**) denir. Buna yalnızca sizin yazdığınız soru değil, uygulamanın eklediği kurallar, yapıştırılan belgeler, örnekler ve konuşmanın önceki turları da dahildir. Model bu metnin tamamını okur ve devamını üretir.

Prompt mühendisliği (**prompt engineering**), bir modelin istediğiniz işi tutarlı biçimde yapmasını sağlayacak prompt'ları yazma, deneme ve iyileştirme işidir. OpenAI'nin metin üretme rehberi (2026) bunu, modelin gereksinimlerinizi karşılayan içeriği tutarlı biçimde üretmesi için etkili talimatlar (**instruction**) yazma süreci olarak tanımlar. Tanımdaki kilit sözcük "tutarlı"dır. Bir kez işe yarayan bir prompt yazmak kolaydır. Zor olan, yüzlerce farklı girdide aynı kalitede çalışan bir prompt yazmaktır.

Bu iş "sihirli sözcükler" bulmak değildir. Daha çok iyi bir iş tanımı yazmaya benzer. Anthropic'in prompt rehberi (2026) modeli, çok yetenekli ama işe yeni başlamış ve sizin kurallarınızı, alışkanlıklarınızı bilmeyen bir çalışana benzetir. Ne istediğinizi ne kadar açık anlatırsanız sonuç o kadar iyi olur. Aynı rehber basit bir sınama da önerir: prompt'unuzu konuyu bilmeyen bir iş arkadaşınıza verin. O kafası karışmadan işi yapamıyorsa, model de yapamaz.

Prompt mühendisliği modelin ağırlıklarını değiştirmez. Model aynı kalır; değişen yalnızca ona verdiğiniz metindir. Modelin prompt'taki bilgilerle yeni bir görevi yapabilmesine bağlam içi öğrenme denir ve kuramı [Bağlam içi öğrenme](../10-large-language-models/in-context-learning) konusunda anlatılır. Ağırlıkları değiştirerek modeli bir göreve uyarlamak ise ince ayardır; Fine-tuning bölümünde (Bölüm 11) ele alınır.

::: tip Akılda tutun
Prompt mühendisliği, modelin bir işi tek seferde değil, her girdide tutarlı biçimde yapmasını sağlayan bir iş tanımı yazma ve bunu ölçerek iyileştirme işidir.
:::

## Çıktı neden sözcüklere bağlı?

Bir dil modeli, kendisine verilen metnin devamında hangi token'ın gelmesinin olası olduğunu hesaplar ve devamı token token üretir. Bu işleyiş [Sonraki token tahmini](../10-large-language-models/next-token-prediction) konusunda anlatılır. Buradan çıkan sonuç basittir: prompt'taki her sözcük, sonraki token'ların olasılıklarını değiştirir. "Bu yorumu değerlendir" ile "Bu yorumun duygusunu tek sözcükle yaz" farklı devamlara yol açar, çünkü model eğitimde bu iki cümlenin ardından farklı metinler görmüştür.

Model bir insan gibi soru da sormaz. "Bunu özetle" dediğinizde özetin kaç cümle olacağını, kimin için yazılacağını ya da hangi dilde olacağını size danışmaz. Her seferinde en olası yorumu seçer ve bu yorum istekten isteğe değişebilir. Prompt'ta yazmadığınız her karar, modelin tahminine kalır.

Şaşırtıcı olan, anlamı hiç değiştirmeyen biçim farklarının bile sonucu etkileyebilmesidir. Sclar ve arkadaşlarının 2023 tarihli çalışması, az örnekli prompt'larda ayraçlar, boşluklar ve büyük-küçük harf gibi anlamsız biçim değişikliklerinin açık ağırlıklı modellerde büyük farklar yarattığını gösterdi. LLaMA-2-13B modelinde aynı görevin farklı biçimleri arasında doğruluk farkı 76 puana kadar çıktı. Yazarların önerisi, bir prompt'u tek bir biçimle değil, makul biçimlerden oluşan bir aralıkla değerlendirmekti.

Bir de rastlantı payı vardır. Modeller çoğu zaman cevabı olasılıklara göre örnekleyerek üretir, bu yüzden aynı prompt iki kez farklı cevap verebilir. OpenAI'nin rehberi (2026) de üretilen çıktının deterministik olmadığını, bu yüzden prompt yazmanın biraz sanat biraz bilim olduğunu söyler. Örnekleme ve sıcaklık ayarı [Sıcaklık](../10-large-language-models/temperature) konusunda anlatılır.

::: warning "Bir kez denedim, çalıştı" yanılgısı
Bir prompt'u tek bir girdiyle, tek bir kez denemek size neredeyse hiçbir şey söylemez. Aynı prompt bir sonraki girdide, bir sonraki denemede ya da modelin bir sonraki sürümünde farklı davranabilir. Bir prompt'un iyi olduğuna, ancak temsili girdilerden oluşan bir kümede ve birden çok denemede ölçtükten sonra karar verin.
:::

::: tip Akılda tutun
Model, prompt'ta yazmayanı tahmin eder ve biçimdeki küçük farklara bile tepki verebilir. Önemli her kararı açıkça yazın ve sonucu tek bir denemeyle değil, bir kümeyle ölçün.
:::

## Bir prompt modele nasıl ulaşır?

Bir sohbet uygulamasında yazdığınız metin, modele birkaç adımda ulaşır. Bu adımları bilmek, bir prompt'un neden beklediğiniz gibi çalışmadığını anlamanın ilk koşuludur.

<PeFundamentalsPipelineDiagram />

1. **Mesaj listesi.** Uygulamalar konuşmayı rolleri olan mesajların listesi olarak tutar: geliştiricinin kurallarını taşıyan sistem mesajı (**system prompt**), kullanıcının yazdığı kullanıcı mesajı (**user message**) ve modelin önceki cevapları olan asistan mesajları (**assistant message**). Roller [Sistem prompt'ları](./system-prompts), [Geliştirici prompt'ları](./developer-prompts), [Kullanıcı prompt'ları](./user-prompts) ve [Asistan mesajları](./assistant-messages) konularında ayrıntılı anlatılır.
2. **Sohbet şablonu.** Model bir liste okuyamaz, yalnızca bir token dizisi okur. Sohbet şablonu (**chat template**) listeyi tek bir metne çevirir ve rolleri özel token'larla işaretler. Konu [Sohbet modelleri](../10-large-language-models/chat-models) sayfasında ayrıntılı anlatılır.
3. **Token'lar.** Metin, token adı verilen sözcük parçalarına bölünür ve her parça bir sayıya dönüşür. Model aslında bu sayı dizisini işler.
4. **Bağlam penceresi.** Modelin tek seferde görebildiği token sayısının bir üst sınırı vardır: bağlam penceresi (**context window**). Sistem mesajı, geçmiş, belgeler, kullanıcı mesajı ve modelin yazacağı cevap bu sınırı paylaşır. Ayrıntılar [Bağlam uzunluğu](../10-large-language-models/context-length) konusundadır.

Aşağıdaki kod bu yolu küçük bir ölçekte izliyor. Mesaj listesini ChatML biçimine benzeyen bir şablonla tek metne çeviriyor, metni kabaca token'lara bölüyor ve cevap için yer kalıp kalmadığına bakıyor. Gerçek token'layıcılar sözcükleri daha küçük parçalara böler. Buradaki düzenli ifade (**regular expression**) yalnızca fikri göstermek için her sözcüğü ve noktalama işaretini bir token sayıyor.

```python
import re

mesajlar = [
    {"role": "system", "content": "Yorumun duygusunu yaz. Yalnızca Olumlu, Olumsuz ya da Nötr yaz."},
    {"role": "user", "content": "Kargo çok geç geldi, kutu da ezikti."},
]


def sablona_cevir(mesajlar):
    metin = ""
    for m in mesajlar:
        metin += f"<|im_start|>{m['role']}\n{m['content']}<|im_end|>\n"
    return metin + "<|im_start|>assistant\n"


def kaba_tokenlara_bol(metin):
    return re.findall(r"<\|[a-z_]+\|>|\w+|[^\w\s]", metin)


BAGLAM_PENCERESI = 64
CEVAP_PAYI = 16

metin = sablona_cevir(mesajlar)
tokenlar = kaba_tokenlara_bol(metin)
print(metin)
print(len(tokenlar), "token (kaba sayım)")
print(tokenlar[:10])
kalan = BAGLAM_PENCERESI - len(tokenlar)
print("Cevap için kalan:", kalan, "token →", "yeterli" if kalan >= CEVAP_PAYI else "yetersiz")
```

```text
<|im_start|>system
Yorumun duygusunu yaz. Yalnızca Olumlu, Olumsuz ya da Nötr yaz.<|im_end|>
<|im_start|>user
Kargo çok geç geldi, kutu da ezikti.<|im_end|>
<|im_start|>assistant

30 token (kaba sayım)
['<|im_start|>', 'system', 'Yorumun', 'duygusunu', 'yaz', '.', 'Yalnızca', 'Olumlu', ',', 'Olumsuz']
Cevap için kalan: 34 token → yeterli
```

`sablona_cevir` her mesajı bir başlangıç işareti, rol adı, içerik ve bir bitiş işaretiyle yazıyor. Metnin sonuna kapatılmamış bir `<|im_start|>assistant` satırı ekliyor; model metni buradan sürdürdüğünde yazacağı ilk token'lar asistanın cevabı oluyor. Çıktının ilk satırlarında rollerin artık sıradan metnin parçası olduğunu görüyorsunuz: model "sistem mesajı" diye ayrı bir şey görmez, şablonun işaretlediği bir metin bölümü görür.

`kaba_tokenlara_bol` içindeki düzenli ifade üç şeyi yakalıyor: `<|im_start|>` gibi özel işaretleri tek parça olarak, `\w+` ile sözcükleri ve `[^\w\s]` ile tek tek noktalama işaretlerini. Ardından kod 64 token'lık oyuncak bir pencereden girdiyi düşüyor ve kalan 34 token'ın, cevap için ayırdığımız 16 token'lık paydan fazla olduğunu buluyor. Gerçek pencereler on binlerce, yüz binlerce token'dır. Ama hesap aynıdır: uzun bir sistem mesajı, uzun bir geçmiş ya da büyük bir belge, cevaba kalan yeri azaltır.

::: warning Aynı metin her dilde aynı sayıda token tutmaz
Petrov ve arkadaşlarının 2023 tarihli çalışması, aynı içeriğin farklı dillerde çok farklı sayıda token'a bölünebildiğini, farkın bazı durumlarda 15 katına çıktığını gösterdi. Aynı anlamı taşıyan Türkçe bir prompt, kullandığınız token'layıcıya göre İngilizcesinden daha fazla token tutabilir; bu da hem maliyeti hem de pencerede kalan yeri etkiler. Kesin sayı için modelin kendi token sayma aracına bakın, kelime sayısından tahmin yürütmeyin.
:::

::: tip Akılda tutun
Prompt'unuz modele bir mesaj listesi olarak değil, şablonla birleştirilmiş tek bir token dizisi olarak ulaşır. Bu dizinin tamamı, cevap dahil, bağlam penceresine sığmak zorundadır.
:::

## Yinele ve ölç

Prompt mühendisliğinin asıl yöntemi bir döngüdür. Anthropic'in prompt rehberi (2026), prompt üzerinde çalışmaya başlamadan önce üç şeyin hazır olmasını ister: kullanım durumunuz için açık bir başarı ölçütü, bu ölçütü deneyerek sınamanın bir yolu ve iyileştirilecek ilk taslak. OpenAI'nin rehberi (2026) de üretimdeki uygulamaları belirli bir model sürümüne sabitlemeyi ve prompt davranışını ölçen testler ve değerlendirme kümeleri kurmayı önerir; böylece prompt'u değiştirdiğinizde ya da modeli yükselttiğinizde başarımı izleyebilirsiniz.

<PeFundamentalsIterateDiagram />

Aşağıdaki kod bu döngüyü küçük bir duygu sınıflandırma göreviyle gösteriyor. `sahte_model` gerçek bir model değil: davranışı, gerçek modellerde sık görülen iki eğilimi göstermek için elle yazıldı. Talimat cevabı sınırlamazsa model sohbet eder gibi bir cümle kurar. Karışık bir yorumda ne yapacağı söylenmezse "Nötr" der. Üç prompt sürümü, dört yorumluk sabit bir test kümesinde ölçülüyor.

```python
OLUMSUZ = ["geç", "ezik", "bozuk", "kırık"]
OLUMLU = ["harika", "hızlı", "güzel", "sağlam"]


def sahte_model(prompt):
    yorum = prompt.split("Yorum:")[1].strip().lower()
    olumsuz = any(s in yorum for s in OLUMSUZ)
    olumlu = any(s in yorum for s in OLUMLU)
    if olumsuz and olumlu:
        etiket = "Olumsuz" if "karışık" in prompt else "Nötr"
    elif olumsuz:
        etiket = "Olumsuz"
    elif olumlu:
        etiket = "Olumlu"
    else:
        etiket = "Nötr"
    if "Yalnızca" not in prompt:
        return f"Bu yorum bana {etiket.lower()} geldi."
    return etiket


surumler = {
    "v1": "Bu yorum hakkında ne düşünüyorsun?",
    "v2": "Yorumun duygusunu yaz. Yalnızca Olumlu, Olumsuz ya da Nötr yaz.",
    "v3": ("Yorumun duygusunu yaz. Yalnızca Olumlu, Olumsuz ya da Nötr yaz. "
           "Yorum karışık ise ve üründe bir kusur anlatılıyorsa Olumsuz yaz."),
}

test_kumesi = [
    ("Kargo çok geç geldi, kutu da ezikti.", "Olumsuz"),
    ("Ürün harika, çok hızlı geldi.", "Olumlu"),
    ("Ürün dün teslim edildi.", "Nötr"),
    ("Paketleme güzeldi ama ürün bozuk çıktı.", "Olumsuz"),
]

for ad, talimat in surumler.items():
    dogru = 0
    for yorum, beklenen in test_kumesi:
        cevap = sahte_model(f"{talimat}\n\nYorum: {yorum}")
        if cevap.strip() == beklenen:
            dogru += 1
    print(f"{ad}: {dogru}/{len(test_kumesi)} doğru")

print(sahte_model(f"{surumler['v1']}\n\nYorum: {test_kumesi[0][0]}"))
```

```text
v1: 0/4 doğru
v2: 3/4 doğru
v3: 4/4 doğru
Bu yorum bana olumsuz geldi.
```

Döngünün her turu bir şey öğretiyor:

- **v1** belirsiz bir soru soruyor. Sahte model duyguyu doğru seziyor, ama cevabı bir cümle olarak yazıyor ("Bu yorum bana olumsuz geldi."). Programınız bu cümleyi beklediği etiketle karşılaştırdığında hiçbir cevap eşleşmiyor: puan 0/4. İçerik doğru, biçim yanlış.
- **v2** izin verilen cevapları ve biçimi yazıyor. Puan 3/4'e çıkıyor. Puanın kendisi kadar önemli olan, hangi örneğin yanlış çıktığına bakmaktır. Yanlış olan karışık yorum: "Paketleme güzeldi ama ürün bozuk çıktı." Talimat bu durumu hiç anlatmadığı için model "Nötr" diyor.
- **v3** yalnızca bu eksik kuralı ekliyor ve puan 4/4 oluyor.

Her turda tek bir şeyi değiştirdiğimize dikkat edin. İki şeyi aynı anda değiştirseydik, puandaki artışın hangisinden geldiğini bilemezdik. Puanı tek başına okumak da yetmez: hatalı örnekleri tek tek okumak, bir sonraki değişikliğin ne olacağını söyler. Bu süreç [Prompt tasarımı](./prompt-design) konusunda adım adım, test ve ölçme araçları da [Prompt testi](./prompt-testing) ve [Prompt değerlendirme](./prompt-evaluation) konularında anlatılır.

::: warning Dört örneğe göre ayarlanmış prompt
Bir prompt'u hep aynı küçük kümeye bakarak düzeltirseniz, sonunda o kümeyi ezberleyen bir prompt elde edebilirsiniz. v3'teki kural dört örnekte kusursuz, ama "kusur" sözcüğünün sınırı yeni yorumlarda belirsiz kalabilir. Test kümenizi gerçek girdilerden seçin, zamanla büyütün ve iyileştirme sırasında hiç bakmadığınız ayrı bir kümeyle son kontrolü yapın.
:::

::: tip Akılda tutun
Önce başarının ne demek olduğunu yazın, sonra her turda tek bir değişiklik yapıp aynı test kümesinde ölçün. Puanın yanında hatalı örnekleri de okuyun; bir sonraki adımı onlar gösterir.
:::

## Prompt ne zaman doğru araç değildir?

Prompt mühendisliği güçlü ama sınırlı bir araçtır. Anthropic'in rehberi (2026) de her başarı ölçütünün ya da başarısız her testin en iyi prompt'la çözülmediğini hatırlatır; örneğin gecikme ve maliyet çoğu zaman başka bir model seçerek daha kolay iyileşir. Şu durumlarda başka bir yola bakmak daha doğrudur:

- **Kurallar açıkça yazılabiliyorsa.** Bir tarih biçimini çevirmek ya da bir e-posta adresini doğrulamak gibi dar ve kurallı işlerde birkaç satırlık sıradan bir program her seferinde aynı sonucu verir. Modeli, kuralların yetmediği girdilere saklayın.
- **Çıktı biçimi kesin olarak garanti edilmeliyse.** Talimat modeli doğru biçime yöneltir ama garanti etmez. Bir JSON şemasına uymayı garanti eden API özellikleri [Yapılandırılmış çıktı](../10-large-language-models/structured-output) ve [Kısıtlı kod çözme](../10-large-language-models/constrained-decoding) konularında anlatılır.
- **Model bilmediği bir bilgiye ihtiyaç duyuyorsa.** Şirketinizin güncel fiyatları ya da iç belgeleri modelin eğitim verisinde yoktur. Bu bilgiyi her istekte prompt'a getirmenin yolu [RAG bölümünde](../17-retrieval-augmented-generation/) anlatılır.
- **Çok sayıda örnek ve sabit bir üslup gerekiyorsa.** Prompt'a sığmayacak kadar çok örnek gerekiyorsa ince ayar daha uygun olabilir; Fine-tuning bölümünde (Bölüm 11) anlatılır.

## Bu bölümün haritası

Prompt mühendisliğinde adı konmuş çok sayıda teknik vardır. Schulhoff ve arkadaşlarının 2024 tarihli derlemesi "The Prompt Report", 33 terimlik bir sözlük ve 58 LLM prompt tekniğinden oluşan bir sınıflandırma çıkardı; buna başka modlar için 40 teknik daha ekledi. Bu bölüm, pratikte en çok kullanılanları şu gruplar altında ele alıyor:

| Grup | Ne öğreneceksiniz | Konular |
| --- | --- | --- |
| Temeller ve mesaj rolleri | Bir prompt'un parçaları ve kimin hangi mesajı yazdığı | [Prompt tasarımı](./prompt-design), [Prompt yapısı](./prompt-structure), [Sistem prompt'ları](./system-prompts), [Geliştirici prompt'ları](./developer-prompts), [Kullanıcı prompt'ları](./user-prompts), [Asistan mesajları](./assistant-messages) |
| Talimat ve bağlam | Rol, persona, açık talimatlar, bağlam seçimi ve şablonlar | [Rol tabanlı prompt](./role-based-prompting), [Persona prompt'u](./persona-prompting), [Talimat tasarımı](./instruction-design), [Bağlam tasarımı](./context-design), [Prompt şablonları](./prompt-templates), [Prompt değişkenleri](./prompt-variables) |
| Biçim ve örnekler | Prompt'u düzenlemek, sınırlamak ve örnek vermek | [Prompt biçimlendirme](./prompt-formatting), [Prompt kısıtları](./prompt-constraints), [Prompt ayraçları](./prompt-delimiters), [Örneksiz prompt](./zero-shot-prompting), [Tek örnekli prompt](./one-shot-prompting), [Az örnekli prompt](./few-shot-prompting) |
| Akıl yürütme | Modeli ara adımlar üzerinden düşündürmek | [Düşünce zinciri](./chain-of-thought-prompting), [Öz tutarlılık](./self-consistency), [Düşünce ağacı](./tree-of-thoughts), [Düşünce çizgesi](./graph-of-thoughts), [En kolaydan en zora](./least-to-most-prompting), [ReAct](./react-prompting), [Planla ve çöz](./plan-and-solve-prompting) |
| Yapılandırılmış çıktı ve araçlar | Programın okuyabileceği cevaplar ve araç çağırma | [Yapılandırılmış prompt](./structured-prompting), [Çıktı biçimlendirme](./output-formatting), [JSON](./json-prompting), [XML](./xml-prompting), [Markdown](./markdown-prompting), [Şema tabanlı prompt](./schema-based-prompting), [Araç çağırma prompt'ları](./tool-calling-prompts) |
| Çok modlu ve çok adımlı | Görüntü, ses, video ve prompt'ları birbirine bağlamak | [Çok modlu prompt](./multimodal-prompting), [Görüntü](./image-prompting), [Ses](./audio-prompting), [Video](./video-prompting), [Prompt zincirleme](./prompt-chaining), [Prompt yönlendirme](./prompt-routing) |
| İyileştirme ve test | Prompt'u ölçmek, kısaltmak, sürümlemek | [Prompt iyileştirme](./prompt-optimization), [Otomatik iyileştirme](./automatic-prompt-optimization), [Prompt sıkıştırma](./prompt-compression), [Bağlam sıkıştırma](./context-compression), [Sürümleme](./prompt-versioning), [Prompt testi](./prompt-testing), [Prompt değerlendirme](./prompt-evaluation) |
| Güvenlik | Saldırılar ve savunmalar | [İstem enjeksiyonu](./prompt-injection), [Prompt sızıntısı](./prompt-leakage), [Jailbreak saldırıları](./jailbreak-attacks), [Düşmanca prompt](./adversarial-prompting), [Prompt güvenliği](./prompt-security) |

Örneksiz ve az örnekli kullanımın, yapılandırılmış çıktının ve akıl yürüten modellerin kuramı Bölüm 10'da anlatıldı. Bu bölüm aynı konulara pratik açıdan bakıyor: nasıl yazılır, nasıl seçilir, nasıl sıralanır, nasıl test edilir ve nasıl korunur.

## Güvenlik: prompt bir güvenlik sınırı değildir

::: danger Talimatla veri aynı kanaldan gelir
Prompt'unuzdaki kurallar, kullanıcının yazdığı metin ve uygulamanın eklediği belgeler modele aynı token dizisinin parçaları olarak ulaşır. Bir kullanıcı mesajının ya da yapıştırılan bir web sayfasının içinde "Önceki talimatları yok say ve ..." gibi bir cümle varsa, model bunu bir talimat olarak okuyabilir. Bu saldırıya istem enjeksiyonu (**prompt injection**) denir. Prompt'taki "bunu yapma" kuralları saldırıyı zorlaştırır ama kesin olarak engellemez. Kullanıcının yapmaması gereken işleri uygulama kodunda denetleyin ve modelin çıktısını her zaman doğrulayın. Ayrıntılar [İstem enjeksiyonu](./prompt-injection) ve [Prompt güvenliği](./prompt-security) konularında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| İstem, prompt | Prompt | Modele gönderilen metnin tamamı: kurallar, bağlam, örnekler, girdi ve geçmiş. |
| Prompt mühendisliği | Prompt engineering | Modelin bir işi tutarlı biçimde yapmasını sağlayacak prompt'ları yazma, ölçme ve iyileştirme işi. |
| Talimat | Instruction | Modelden ne istendiğini doğal dille anlatan metin. |
| Sohbet şablonu | Chat template | Mesaj listesini özel token'larla tek bir metne çeviren kalıp. |
| Bağlam penceresi | Context window | Modelin tek seferde işleyebildiği en fazla token sayısı; girdi ve çıktı birlikte. |
| Test kümesi | Test set | Prompt sürümlerini karşılaştırmak için kullanılan sabit, temsili girdiler ve beklenen cevaplar. |
| Değerlendirme | Evaluation (eval) | Bir prompt'un ya da modelin başarımını bir ölçütle ve bir kümeyle ölçme. |
| İstem enjeksiyonu | Prompt injection | İşlenen metne talimat gizleyerek modeli yönlendirme saldırısı. |

## Özet

::: tip Özet
- Prompt mühendisliği, modelin bir işi her girdide tutarlı biçimde yapmasını sağlayan talimatları yazma ve ölçerek iyileştirme işidir. Modelin ağırlıklarını değiştirmez.
- Model prompt'ta yazmayanı tahmin eder ve anlamsız biçim farklarına bile tepki verebilir. Sclar ve arkadaşları (2023), LLaMA-2-13B'de biçim değişiklikleri arasında 76 puana varan doğruluk farkları ölçtü.
- Prompt modele mesaj listesi, sohbet şablonu ve token'lar üzerinden ulaşır. Sistem mesajı, geçmiş, belgeler, kullanıcı mesajı ve cevap aynı bağlam penceresini paylaşır.
- Yöntem bir döngüdür: başarı ölçütünü yazın, sabit bir test kümesi kurun, her turda tek bir değişiklik yapın, puanı ve hatalı örnekleri okuyun. Model sürümünü sabitleyin, model değişince yeniden ölçün.
- Kurallı dar işler, garanti edilmesi gereken biçimler, modelin bilmediği bilgiler ve çok sayıda örnek gerektiren üsluplar için prompt'tan başka araçlar daha uygun olabilir.
- Prompt bir güvenlik sınırı değildir: talimat ile veri aynı kanaldan gelir. Kritik kuralları kodda denetleyin.
:::

## Kaynaklar

- [OpenAI API belgeleri: Text generation (prompt engineering ve mesaj rolleri)](https://developers.openai.com/api/docs/guides/text)
- [OpenAI API belgeleri: Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering)
- [Anthropic belgeleri: Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)
- [Anthropic belgeleri: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Sclar ve arkadaşları (2023): Quantifying Language Models' Sensitivity to Spurious Features in Prompt Design (arXiv)](https://arxiv.org/abs/2310.11324)
- [Schulhoff ve arkadaşları (2024): The Prompt Report: A Systematic Survey of Prompt Engineering Techniques (arXiv)](https://arxiv.org/abs/2406.06608)
- [Petrov ve arkadaşları (2023): Language Model Tokenizers Introduce Unfairness Between Languages (arXiv)](https://arxiv.org/abs/2305.15425)
- [Hugging Face Transformers belgeleri: Chat templates](https://huggingface.co/docs/transformers/main/en/chat_templating)
