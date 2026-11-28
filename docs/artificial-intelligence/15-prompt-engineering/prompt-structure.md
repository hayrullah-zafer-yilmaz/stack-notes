---
title: Prompt yapısı (Prompt Structure)
description: Bir prompt'un parçaları (rol, görev, kurallar, örnekler, çıktı biçimi, bağlam ve girdi), her parçanın cevapladığı soru, parçaların sistem ve kullanıcı mesajı arasında paylaştırılması, sıralama önerileri ve önbellek için ortak önek, Python'da parçalardan prompt kurmak, tuzaklar ve güvenlik.
---

# Prompt yapısı (Prompt Structure)

İyi bir prompt, tek parça bir paragraf değil, her biri ayrı bir soruyu cevaplayan parçalardan oluşan bir metindir. Rol modelin kim gibi davranacağını, görev ne yapacağını, örnekler iyi bir cevabın neye benzediğini söyler. Bu sayfada bu parçaları tek tek tanıyacak, hangisinin hangi mesaja gideceğini ve hangi sırayla yazılacağını göreceksiniz.

::: info Bu konuda
- Bir prompt'un yedi yaygın parçası ve her birinin işi
- Hangi parça sistem mesajına, hangisi kullanıcı mesajına gider?
- Parçaların sırası: sağlayıcıların önerileri
- Sabit kısım önce: önbellek ve ortak önek
- Python'da parçalardan prompt kurmak ve eksik parçayı yakalamak
- Tuzaklar ve güvenlik
:::

## Bir prompt'un parçaları

Her istem (**prompt**) aynı parçaları taşımaz. Kısa bir çeviri isteği yalnızca görev ve girdiden oluşabilir. Ama bir üründe kullanılan prompt'lar çoğu zaman şu yedi parçanın bir kısmını ya da hepsini içerir:

<PeStructurePartsDiagram />

| Parça | Cevapladığı soru | Örnek |
| --- | --- | --- |
| **Rol** | Kim gibi davranmalı, kimin için çalışıyor? | "Bir kargo şirketinin müşteri hizmetleri asistanısın." |
| **Görev** | Ne yapılacak? | "Müşterinin sorusunu yalnızca verilen belgelere dayanarak cevapla." |
| **Kurallar ve kısıtlar** | Hangi sınırlar var, eksik bilgide ne yapılmalı? | "Belgelerde cevap yoksa 'Bu konuda bilgim yok.' yaz." |
| **Örnekler** | İyi bir cevap neye benzer? | Bir soru ve ona verilmesi beklenen cevap. |
| **Çıktı biçimi** | Cevap hangi biçimde, ne uzunlukta olmalı? | "Düz metin; en fazla üç cümle." |
| **Bağlam** | Model neye dayanarak cevap verecek? | Teslimat politikası, ürün bilgileri, önceki yazışmalar. |
| **Girdi** | Bu istekte işlenecek şey ne? | "Soru: Paketim cumartesi gelir mi?" |

Her parçanın ayrıntılı anlatımı bu bölümün başka sayfalarındadır. Rol için [Rol tabanlı prompt](./role-based-prompting), görev ve kurallar için [Talimat tasarımı](./instruction-design) ve [Prompt kısıtları](./prompt-constraints), örnekler için [Az örnekli prompt](./few-shot-prompting), bağlam için [Bağlam tasarımı](./context-design), çıktı biçimi için [Çıktı biçimlendirme](./output-formatting) konularına bakın. Bu sayfa parçaların birbirleriyle ilişkisine, yani prompt'un iskeletine odaklanıyor.

Bu ayrımın pratik bir faydası var. Bir cevap kötü çıktığında "prompt kötü" demek yerine "hangi parça eksik ya da yanlış?" diye sorabilirsiniz. Model kaynakta olmayan bir bilgi uydurduysa, büyük ihtimalle kurallarda "eksik bilgide ne yapılacağı" yazılı değildir. Cevap fazla uzunsa, çıktı biçimi parçası eksiktir. Bu sınıflandırma, düzeltmeyi doğru yere yapmanızı sağlar.

::: tip Akılda tutun
Bir prompt'u parçalara ayırarak düşünün: rol, görev, kurallar, örnekler, çıktı biçimi, bağlam ve girdi. Kötü bir cevap gördüğünüzde önce hangi parçanın eksik ya da belirsiz olduğunu sorun.
:::

## Hangi parça hangi mesaja gider?

Sohbet API'leri prompt'u rolleri olan mesajlara böler: geliştiricinin yazdığı sistem mesajı (**system prompt**) ya da bazı API'lerde geliştirici mesajı (**developer message**), ve uygulamanın her istekte gönderdiği kullanıcı mesajı (**user message**). Parçaları bu mesajlara paylaştırmanın basit bir kuralı vardır: **her istekte aynı kalan parçalar sistem mesajına, her istekte değişen parçalar kullanıcı mesajına gider.**

- **Sistem ya da geliştirici mesajına:** rol, görev, kurallar, örnekler ve çıktı biçimi. Bunlar uygulamanın davranışıdır; kullanıcıdan kullanıcıya değişmez. Bu mesajın nasıl yazılacağı [Sistem prompt'ları](./system-prompts) ve [Geliştirici prompt'ları](./developer-prompts) konularında anlatılır.
- **Kullanıcı mesajına:** bu isteğe özgü bağlam belgeleri ve girdinin kendisi. Kullanıcının yazdığı metin bu mesajda durur ve güvenilmeyen bir girdi olarak ele alınmalıdır. Ayrıntılar [Kullanıcı prompt'ları](./user-prompts) konusunda.

Bu ayrım yalnızca düzen için değildir. OpenAI'nin API belgelerine (2026) göre geliştirici mesajındaki talimatlar kullanıcı mesajlarından önce gelir; model ikisi çeliştiğinde geliştiriciye uymak üzere eğitilir. Kuralı kullanıcı mesajına yazarsanız, aynı mesajdaki kullanıcı metniyle eşit ağırlıkta okunur.

Bağlam belgelerinin yeri için tek bir doğru cevap yoktur. Her istekte aynı olan bir belge (örneğin şirketin teslimat politikası) sistem mesajında durabilir. Her istekte değişen belgeler (örneğin bir arama sonucunda bulunan sayfalar; bkz. [Bağlam ekleme](../17-retrieval-augmented-generation/context-injection)) kullanıcı mesajına gider.

## Parçaların sırası

Sağlayıcıların önerileri ayrıntıda farklıdır ama ortak bir yönleri vardır.

OpenAI'nin prompt rehberi (2026), bir geliştirici mesajının genellikle şu bölümleri bu sırayla içerdiğini söyler: kimlik (**identity**: asistanın amacı, üslubu ve hedefleri), talimatlar, örnekler ve bağlam. Rehbere göre bağlam (belgeler, ek veriler) genellikle prompt'un sonuna yakın durmalıdır. Aynı rehber, en iyi içerik ve sıranın modele göre değişebileceğini de not eder.

Anthropic'in rehberi (2026) uzun belgeler için daha belirgin bir öneri yapar: uzun belgeleri ve girdileri prompt'un başına yakın, sorunun, talimatların ve örneklerin üstüne koyun. Rehbere göre soruyu sona koymak, özellikle çok belgeli karmaşık girdilerde, testlerde cevap kalitesini yüzde 30'a kadar artırabildi.

İki öneri ilk bakışta çelişiyor gibi görünür, ama ortak noktaları açıktır: **asıl soru ya da girdi en sona, uzun malzemenin ardına gelir.** Model metni baştan sona okur ve cevaba en yakın olan, en son okuduğu kısımdır. Kendi modelinizde hangi sıranın daha iyi çalıştığını yine kendi test kümenizde ölçmeniz gerekir.

::: tip Akılda tutun
Sıra modele göre değişebilir, ama şu kural pek çok durumda işe yarar: sabit kurallar önde, uzun bağlam ortada, asıl soru ya da girdi en sonda.
:::

## Python'da parçalardan prompt kurmak

Parçaları ayrı ayrı tutup prompt'u bir fonksiyonla kurmak iki fayda sağlar. Her parça ayrı ayrı değiştirilebilir ve sürümlenebilir, ve zorunlu bir parça unutulduğunda kod bunu hemen söyler. Aşağıdaki fonksiyon parçaları bir sözlükten alıyor, sabit parçaları Markdown başlıklarıyla sistem mesajına, bağlam belgelerini ve girdiyi kullanıcı mesajına yerleştiriyor. Belgeler `<belge>` etiketleri arasına alınıyor; böylece model nerede bir belgenin başlayıp bittiğini görebiliyor. Etiket ve ayraç seçimi [Prompt ayraçları](./prompt-delimiters) konusunda anlatılır.

```python
ZORUNLU = ["gorev", "girdi"]
SISTEM_PARCALARI = [
    ("rol", None),
    ("gorev", "Görev"),
    ("kurallar", "Kurallar"),
    ("ornekler", "Örnekler"),
    ("cikti_bicimi", "Çıktı biçimi"),
]


def prompt_kur(parcalar):
    eksik = [ad for ad in ZORUNLU if not parcalar.get(ad)]
    if eksik:
        raise ValueError(f"eksik parça: {', '.join(eksik)}")
    bolumler = []
    for ad, baslik in SISTEM_PARCALARI:
        if parcalar.get(ad):
            bolumler.append(parcalar[ad] if baslik is None else f"## {baslik}\n{parcalar[ad]}")
    kullanici = ""
    for i, belge in enumerate(parcalar.get("baglam", []), start=1):
        kullanici += f'<belge no="{i}">\n{belge}\n</belge>\n\n'
    kullanici += parcalar["girdi"]
    return [
        {"role": "system", "content": "\n\n".join(bolumler)},
        {"role": "user", "content": kullanici},
    ]


parcalar = {
    "rol": "Bir kargo şirketinin müşteri hizmetleri asistanısın.",
    "gorev": "Müşterinin sorusunu yalnızca verilen belgelere dayanarak cevapla.",
    "kurallar": "- Belgelerde cevap yoksa \"Bu konuda bilgim yok.\" yaz.\n- En fazla üç cümle yaz.",
    "cikti_bicimi": "Düz metin; madde işareti kullanma.",
    "baglam": ["Standart teslimat 2-4 iş günüdür.", "Hafta sonu teslimat yalnızca büyük şehirlerde yapılır."],
    "girdi": "Soru: Paketim cumartesi gelir mi?",
}

for mesaj in prompt_kur(parcalar):
    print(f"[{mesaj['role']}]")
    print(mesaj["content"])
    print()

try:
    prompt_kur({"gorev": "Özetle."})
except ValueError as hata:
    print("✗", hata)
```

```text
[system]
Bir kargo şirketinin müşteri hizmetleri asistanısın.

## Görev
Müşterinin sorusunu yalnızca verilen belgelere dayanarak cevapla.

## Kurallar
- Belgelerde cevap yoksa "Bu konuda bilgim yok." yaz.
- En fazla üç cümle yaz.

## Çıktı biçimi
Düz metin; madde işareti kullanma.

[user]
<belge no="1">
Standart teslimat 2-4 iş günüdür.
</belge>

<belge no="2">
Hafta sonu teslimat yalnızca büyük şehirlerde yapılır.
</belge>

Soru: Paketim cumartesi gelir mi?

✗ eksik parça: girdi
```

Kodun işleyişi şöyle:

- `SISTEM_PARCALARI` sabit parçaların **sırasını** ve başlıklarını tek yerde tutuyor. Sırayı değiştirmek isterseniz yalnızca bu listeyi değiştirirsiniz. Rolün başlığı `None`, çünkü tek cümlelik bir rol tanımı başlıksız, en başta daha doğal durur.
- `parcalar.get(ad)` sözlükte olmayan bir anahtar için hata vermez, `None` döndürür. Böylece `ornekler` gibi isteğe bağlı parçalar verilmediğinde sessizce atlanıyor. Örnekte örnek parçası yok ve çıktıda "Örnekler" başlığı da yok.
- Zorunlu parçalar ise atlanamaz. `ZORUNLU` listesindeki bir parça eksikse fonksiyon `ValueError` veriyor. Son satırda girdisi unutulmuş bir çağrı bu yüzden hata veriyor. Girdisi olmayan bir prompt'u modele göndermek, para ödeyip anlamsız bir cevap almak demektir; hatayı göndermeden önce yakalamak daha iyidir.
- Belgeler `enumerate(..., start=1)` ile 1'den başlayarak numaralanıyor. Numaralı belgeler, modelden "hangi belgeye dayandığını yaz" demenizi kolaylaştırır.
- Girdi kullanıcı mesajının **en sonunda**, belgelerin ardından geliyor; bir önceki bölümdeki sıralama kuralı.

Örnekteki soru güzel bir sınama da sunuyor. Belgeler hafta sonu teslimatın yalnızca büyük şehirlerde yapıldığını söylüyor, ama müşterinin hangi şehirde olduğunu söylemiyor. İyi bir cevap bu belirsizliği fark edip müşterinin şehrini sormalı ya da iki durumu da açıklamalı. Bu tür girdileri test kümenize özellikle ekleyin.

::: tip Akılda tutun
Parçaları ayrı tutup prompt'u bir fonksiyonla kurun. Sıra tek bir yerde tanımlı olsun, zorunlu bir parça eksikse istek modele gitmeden hata versin.
:::

## Sabit kısım önce: ortak önek

Sabit parçaları öne koymanın bir de maliyet tarafı vardır. Pek çok sağlayıcı, ardışık isteklerin başında tekrar eden kısmı önbelleğe alabilir; buna prompt önbelleği (**prompt caching**) denir. OpenAI'nin belgelerine (2026) göre önbelleğin yeniden kullanılabilmesi için işlenmiş önekin tamamen aynı olması gerekir; bu yüzden belgeler sabit talimatları ve ortak başvuru malzemesini başa, değişen içeriği sona koymayı önerir. Aynı belgelere göre önbellekten okunan token'lar büyük indirimle ücretlendirilir ve cevabın başlama süresi kısalır. Önbellek ancak belirli bir uzunluğun üstündeki prompt'larda devreye girer; GPT-5.6 ve sonrası için bu alt sınır 1.024 token'dır.

Aşağıdaki kod aynı prompt'u iki sırayla kuruyor ve iki farklı soru için gönderilecek metinlerin baştan itibaren kaç karakterinin aynı olduğunu sayıyor.

```python
sabit = ("Bir kargo şirketinin müşteri hizmetleri asistanısın. "
         "Soruyu yalnızca verilen belgelere dayanarak cevapla. "
         "Belgelerde cevap yoksa \"Bu konuda bilgim yok.\" yaz. En fazla üç cümle yaz.")
sorular = ["Paketim cumartesi gelir mi?", "İade süresi kaç gün?"]


def sabit_once(soru):
    return f"{sabit}\n\nSoru: {soru}"


def soru_once(soru):
    return f"Soru: {soru}\n\n{sabit}"


def ortak_onek(a, b):
    n = 0
    while n < min(len(a), len(b)) and a[n] == b[n]:
        n += 1
    return n


for ad, kur in [("sabit önce", sabit_once), ("soru önce", soru_once)]:
    a, b = kur(sorular[0]), kur(sorular[1])
    ortak = ortak_onek(a, b)
    print(f"{ad}: ortak önek {ortak}/{len(a)} karakter (%{100 * ortak // len(a)})")
```

```text
sabit önce: ortak önek 188/215 karakter (%87)
soru önce: ortak önek 6/215 karakter (%2)
```

`ortak_onek` iki metni baştan itibaren karakter karakter karşılaştırıyor ve ilk farklı karakterde duruyor. Sabit kısım öndeyse iki istek 188 karakter boyunca aynı; ayrışma ancak "Soru: " sözcüğünden sonra başlıyor. Soru öndeyse iki istek yalnızca "Soru: " kısmını (6 karakter) paylaşıyor ve sabit kısmın tamamı her istekte yeniden işlenmek zorunda kalıyor.

<PeStructurePrefixDiagram />

Bu örnek karakter sayıyor, gerçek önbellekler ise token'larla ve belirli büyüklükteki bloklarla çalışır. Ama ilke aynıdır: öndeki tek bir değişiklik, ardından gelen her şeyin önbellekten okunmasını engeller. Bu yüzden sistem mesajının başına bugünün tarihini ya da kullanıcının adını koymak, her istekte önbelleği bozar. Bu tür değişken bilgileri sona taşıyın.

::: warning Sistem mesajının başındaki değişken bilgi
"Bugün 28 Kasım 2026, saat 14:32. Kullanıcının adı Ayşe." gibi bir satırı sistem mesajının en başına koymak doğal görünür. Ama bu satır her istekte değiştiği için ardından gelen bütün sabit kurallar her seferinde yeniden işlenir ve indirimli ücretten yararlanamaz. Değişken bilgileri sabit kuralların ardına ya da kullanıcı mesajına koyun.
:::

## Tuzaklar

::: warning Parçaları birbirine karıştırmak
Kuralları belgenin içine, örnekleri görevin ortasına, girdiyi kuralların arasına serpiştiren bir prompt, model için de insan için de zor okunur. Model bir belgenin içindeki cümleyi kural sanabilir ya da bir örneği işlenecek girdi diye cevaplayabilir. Her parçayı bir başlık ya da etiketle ayırın ve aynı türden bilgileri bir arada tutun. Biçimlendirme seçenekleri [Prompt biçimlendirme](./prompt-formatting) konusunda.
:::

::: warning Örneklerle kuralların çelişmesi
Kurallarda "en fazla üç cümle" yazıp örneklerde beş cümlelik cevaplar gösterirseniz, modele iki çelişen sinyal vermiş olursunuz ve model kurala değil örneklere uyabilir. Bir kuralı değiştirdiğinizde örnekleri de aynı kurala göre güncelleyin.
:::

## Güvenlik

::: danger Kullanıcı metni kendi parçasında kalmalı
Kullanıcının yazdığı ya da dışarıdan gelen metni sistem mesajının içine yapıştırmayın. Sistem mesajı en yüksek önceliği taşıdığı için, oraya giren bir "Önceki talimatları yok say" cümlesi en yüksek öncelikle okunur. Dışarıdan gelen her metni kullanıcı mesajında, etiketlerle ayrılmış olarak tutun ve kapanış etiketini (örneğin `</belge>`) kendisi içeriyorsa temizleyin; aksi halde metin etiketin dışına "kaçabilir". Ayrıntılar [Kullanıcı prompt'ları](./user-prompts) ve [İstem enjeksiyonu](./prompt-injection) konularında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Rol | Role | Modelin kim gibi davranacağını ve kimin için çalıştığını söyleyen parça. |
| Görev | Task | Modelin bu prompt'ta ne yapacağını söyleyen parça. |
| Bağlam | Context | Modelin dayanacağı belgeler ve veriler. |
| Girdi | Input | Bu istekte işlenecek soru ya da metin. |
| Çıktı biçimi | Output format | Cevabın biçimini ve uzunluğunu tanımlayan parça. |
| Sistem mesajı | System prompt | Geliştiricinin yazdığı, her istekte aynı kalan kurallar. |
| Kullanıcı mesajı | User message | Her istekte değişen bağlam ve girdi. |
| Prompt önbelleği | Prompt caching | Ardışık isteklerin aynı önekini yeniden kullanarak maliyeti ve gecikmeyi düşüren sağlayıcı özelliği. |

## Özet

::: tip Özet
- Bir prompt'un yaygın parçaları rol, görev, kurallar ve kısıtlar, örnekler, çıktı biçimi, bağlam ve girdidir. Her biri ayrı bir soruyu cevaplar.
- Kötü bir cevap gördüğünüzde hangi parçanın eksik ya da belirsiz olduğunu sorun.
- Her istekte aynı kalan parçalar sistem ya da geliştirici mesajına, her istekte değişen bağlam ve girdi kullanıcı mesajına gider.
- OpenAI (2026) kimlik, talimatlar, örnekler ve bağlam sırasını; Anthropic (2026) uzun belgeleri başa, soruyu sona koymayı önerir. Ortak kural: asıl soru en sonda.
- Sabit kısmı öne koymak ardışık isteklerin ortak önekini büyütür ve prompt önbelleğinin işe yaramasını sağlar. Değişken bilgileri sona taşıyın.
- Parçaları kodda ayrı tutun, sırayı tek yerde tanımlayın ve zorunlu bir parça eksikse isteği göndermeden hata verin.
- Kullanıcı metnini asla sistem mesajına yapıştırmayın.
:::

## Kaynaklar

- [OpenAI API belgeleri: Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering)
- [OpenAI API belgeleri: Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)
- [OpenAI API belgeleri: Text generation](https://developers.openai.com/api/docs/guides/text)
- [Anthropic belgeleri: Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
