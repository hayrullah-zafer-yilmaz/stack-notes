---
title: Prompt sürümleme (Prompt Versioning)
description: Prompt'ları kod gibi sürümlemek; prompt'ları git'te dosya olarak tutmak, sürüm numaraları, değişiklik günlüğü, model kimliğini prompt'la birlikte sabitlemek, Python'da içerik özetli bir prompt kaydı, difflib ile fark, kullanıcı kimliğinin özetiyle A/B yayını, geri alma, tuzaklar ve gizli bilgilerin prompt'a girmesi.
---

# Prompt sürümleme (Prompt Versioning)

Bir sabah destek ekibi, sınıflandırıcının bir gecede iade mesajlarını yanlış kategoriye koymaya başladığını fark ediyor. Kodda hiçbir değişiklik yok. Biri dün akşam prompt'a "kısa ve öz ol" diye bir cümle eklemiş, ama nereye, ne zaman, neden eklediği belli değil; eski metin de kaybolmuş. Bu sayfada prompt'ları kod gibi sürümlemeyi, karşılaştırmayı, kademeli olarak yayına almayı ve bir şey ters gittiğinde dakikalar içinde geri almayı göreceksiniz.

::: info Bu konuda
- Prompt neden bir kod gibi sürümlenmeli?
- Prompt'ları git'te dosya olarak tutmak
- Sürüm numaraları ve değişiklik günlüğü
- Prompt ile modeli birlikte sabitlemek
- Python ile içerik özetli bir prompt kaydı ve fark
- A/B yayını: yeni sürümü kademeli açmak
- Geri alma
- Tuzaklar ve güvenlik
:::

## Prompt neden bir kod gibi sürümlenmeli?

Bir istem (**prompt**), uygulamanın davranışını kod kadar belirler. Bir cümle eklemek, bir örneği değiştirmek ya da biçim kuralını yeniden yazmak, binlerce kullanıcının gördüğü cevapları değiştirir. Yine de prompt'lar sık sık kodun dışında, bir yönetim panelinde ya da bir veri tabanı satırında, geçmişi tutulmadan düzenlenir.

Sürümleme dört soruyu her zaman cevaplanabilir kılar:

1. **Ne değişti?** İki sürüm arasındaki fark satır satır görülebilir.
2. **Neden ve kim değiştirdi?** Her değişikliğin bir açıklaması ve bir sahibi vardır.
3. **Bu cevabı hangi prompt üretti?** Geçen salı bir kullanıcıya verilen yanlış cevabın hangi prompt sürümüyle ve hangi modelle üretildiği bulunabilir.
4. **Nasıl geri dönülür?** Yeni sürüm sorun çıkarırsa eski sürüm hala oradadır ve yeniden etkinleştirilebilir.

::: tip Akılda tutun
Prompt'u, davranışı belirleyen bir kod parçası gibi ele alın: geçmişi tutulmalı, değişiklikleri incelenmeli ve her an geri alınabilmelidir.
:::

## Prompt'ları git'te dosya olarak tutmak

En basit ve en güçlü yol, prompt'ları kodun yanında, sürüm denetim sistemi git'te birer dosya olarak tutmaktır. Böylece kod için kullandığınız her araç prompt'lar için de çalışır: geçmiş, farklar, dallar, inceleme ve geri alma.

Tipik bir düzen şöyledir:

```text
prompts/
  destek-siniflandirici/
    prompt.md          prompt metni (şablon)
    meta.json          sürüm, model kimliği, parametreler
    CHANGELOG.md       değişiklik günlüğü
    evals/
      gelistirme.jsonl  geliştirme kümesi
      test.jsonl        ayrılmış test kümesi
```

Prompt metni kodun içine gömülü bir metin olarak değil, ayrı bir dosyada durur. Bu, prompt'u bir geliştirici olmayan ekip arkadaşınızın da okuyup değiştirebilmesini sağlar ve kod değişiklikleriyle prompt değişikliklerini ayrı ayrı izlemeyi kolaylaştırır. Değişken parçalar (müşteri mesajı, tarih) dosyada yer tutucu olarak kalır ve çalışma zamanında doldurulur; bu konu [Prompt şablonları](./prompt-templates) sayfasında anlatılır. Eval kümelerinin aynı klasörde durması, prompt'u değiştiren kişinin onu nasıl ölçeceğini de bilmesini sağlar.

`meta.json` dosyası, prompt'un hangi koşullarda kullanıldığını kaydeder:

```json
{
  "ad": "destek-siniflandirici",
  "surum": "1.1.0",
  "model": "ornek-model-2026-01-15",
  "parametreler": {"temperature": 0, "max_output_tokens": 50},
  "eval": {"gelistirme": 0.86, "test": 1.0}
}
```

Her prompt değişikliği, kod değişiklikleri gibi bir dalda yapılır ve bir inceleme isteğiyle (**pull request**) birleştirilir. İnceleyen kişi yalnızca metne değil, eval sonuçlarına da bakar. Eval'in nasıl kurulacağı [Prompt testi](./prompt-testing) ve [Prompt değerlendirme](./prompt-evaluation) konularındadır.

::: warning Panelden düzenlenen prompt'un geçmişi yoktur
Bazı ekipler hızlı olsun diye prompt'ları bir yönetim panelinden doğrudan canlı ortamda düzenler. Bu, girişteki senaryoya giden en kısa yoldur. Panel kullanmak zorundaysanız, panelin her kaydı yeni bir sürüm olarak sakladığından, kimin neyi değiştirdiğini kaydettiğinden ve eski sürüme tek tıkla dönülebildiğinden emin olun.
:::

## Sürüm numaraları ve değişiklik günlüğü

Yazılımda yaygın olan anlamsal sürümleme (**semantic versioning**), `BÜYÜK.KÜÇÜK.YAMA` biçiminde üç sayı kullanır. Prompt'lara birebir uymaz, ama benzer bir düzen işe yarar:

| Değişiklik | Örnek | Sürüm |
| --- | --- | --- |
| Çıktının sözleşmesi değişir; cevabı okuyan kod da değişmek zorunda | Kategori listesine `kargo` eklemek, JSON alanının adını değiştirmek | `1.1.0` → `2.0.0` |
| Davranış değişir ama sözleşme aynı kalır | Kategori tanımları eklemek, bir örneği değiştirmek | `1.0.0` → `1.1.0` |
| Davranışı değiştirmesi beklenmeyen düzeltme | Yazım hatası, biçim düzenlemesi | `1.1.0` → `1.1.1` |

Büyük sürüm, prompt'un çıktısını okuyan programları uyarır: "Bu sürümle birlikte sizin de değişmeniz gerekiyor." Küçük ve yama sürümleri ise çıktının biçimine güvenen kodu bozmamalıdır.

Değişiklik günlüğü (**changelog**), her sürümde neyin neden değiştiğini ve eval sonucunun ne olduğunu kısaca yazar:

```markdown
## 1.1.0 (2026-11-20)
- Kategori tanımları eklendi. "Kartımdan para çekildi" gibi dolaylı fatura
  mesajları teknik kategorisine gidiyordu.
- Eval: geliştirme 0,71 → 0,86, test 0,75 → 1,00.

## 1.0.0 (2026-11-02)
- İlk sürüm. Biçim kuralı: yalnızca kategori adı.
```

Bu günlük, aylar sonra "bu cümle neden burada?" diye soran birine cevap verir. O cümleyi kaldırmadan önce, hangi sorunu çözmek için eklendiğini görebilir.

::: warning Prompt'ta "yama" bile davranışı değiştirebilir
Kodda bir yazım hatasını düzeltmek davranışı değiştirmez. Prompt'ta ise bir virgül, bir büyük harf ya da bir satır sonu, modelin cevabını değiştirebilir. Yama sürümlerini de eval'den geçirin; numara yalnızca niyetinizi anlatır, sonucu garanti etmez.
:::

## Prompt ile modeli birlikte sabitlemek

Aynı prompt metni, başka bir modelde ya da aynı modelin başka bir sürümünde farklı davranır. Bu yüzden bir prompt sürümü, yalnızca metinden oluşmaz:

<PeVersionBundleDiagram />

Bu dörtlüden birini değiştirmek yeni bir sürüm demektir. Bunların en kolay gözden kaçanı model kimliğidir. Sağlayıcılar modellere iki tür ad verebilir: belirli bir anlık görüntüyü (**snapshot**) gösteren sabit bir kimlik ve zamanla daha yeni bir görüntüyü gösterecek biçimde güncellenebilen bir takma ad (**alias**). Takma ad kullanırsanız, siz hiçbir şeyi değiştirmeden altınızdaki model değişebilir.

Örneğin Anthropic'in 2026 belgelerine göre, 4.6 kuşağından önceki modellerde takma ad tarihli bir kimliğe çözülen bir kısayoldur; 4.6 kuşağından itibaren ise tarihsiz kimliklerin her biri kendi başına sabitlenmiş bir anlık görüntüdür. Aynı belgeler her modelin en erken emekliye ayrılma tarihini de listeler. Yani sabit bir kimlik kullansanız bile model bir gün kullanımdan kalkar; bu geçişi bir prompt değişikliği gibi planlamanız gerekir. Kullandığınız sağlayıcının model adlandırma kurallarını belgelerinden kontrol edin.

::: tip Akılda tutun
Bir prompt sürümü; metni, sabitlenmiş model kimliğini, üretim parametrelerini ve eval sonucunu birlikte kaydeder. Model değişikliğini de yeni bir prompt sürümü gibi ele alın.
:::

## Python ile bir prompt kaydı

Aşağıdaki kod, prompt sürümlerini bellekte tutan küçük bir kayıt (**registry**) yazar. Kayıt her sürüm için metni, model kimliğini, bir açıklamayı ve metnin bir özetini tutar. Hiçbir dosya yazmaz; gerçek bir uygulamada aynı bilgiler git'teki dosyalardan okunur.

Kod iki standart kütüphane modülü kullanır. `hashlib`, bir metinden sabit uzunlukta bir özet (**hash**) üretir. SHA-256 özeti, metindeki tek bir karakter bile değişse tamamen farklı çıkar; bu yüzden bir metnin "parmak izi" gibi kullanılır. `difflib` ise iki metni satır satır karşılaştırır ve git'in gösterdiğine benzer bir fark (**diff**) üretir.

```python
import difflib
import hashlib


def ozet(metin):
    return hashlib.sha256(metin.encode("utf-8")).hexdigest()[:12]


class PromptKaydi:
    def __init__(self):
        self.surumler = {}
        self.sira = []
        self.aktif = None

    def kaydet(self, surum, metin, model, not_):
        if surum in self.surumler:
            raise ValueError(f"{surum} zaten kayıtlı; sürümler değiştirilmez")
        self.surumler[surum] = {"metin": metin, "model": model,
                                "ozet": ozet(metin), "not": not_}
        self.sira.append(surum)

    def yayinla(self, surum):
        self.aktif = surum

    def geri_al(self):
        sira_no = self.sira.index(self.aktif)
        if sira_no == 0:
            raise ValueError("geri alınacak önceki sürüm yok")
        self.aktif = self.sira[sira_no - 1]
        return self.aktif

    def fark(self, eski, yeni):
        a = self.surumler[eski]["metin"].splitlines()
        b = self.surumler[yeni]["metin"].splitlines()
        return "\n".join(difflib.unified_diff(a, b, fromfile=eski, tofile=yeni,
                                              lineterm=""))


kayit = PromptKaydi()
kayit.kaydet("1.0.0",
             "Mesajı fatura, teknik ya da iade olarak sınıflandır.\n"
             "Yalnızca kategori adını yaz.",
             model="ornek-model-2026-01-15", not_="ilk sürüm")
kayit.kaydet("1.1.0",
             "Mesajı fatura, teknik ya da iade olarak sınıflandır.\n"
             "Tanımlar: fatura = ödeme ve ücret; iade = ürünü geri verme.\n"
             "Yalnızca kategori adını yaz.",
             model="ornek-model-2026-01-15", not_="kategori tanımları eklendi")

for surum in kayit.sira:
    bilgi = kayit.surumler[surum]
    print(surum, bilgi["ozet"], bilgi["model"], "-", bilgi["not"])
print()
print(kayit.fark("1.0.0", "1.1.0"))
print()

try:
    kayit.kaydet("1.1.0", "başka metin", model="ornek-model-2026-01-15", not_="")
except ValueError as hata:
    print("✗", hata)

kayit.yayinla("1.1.0")
print("aktif:", kayit.aktif)
print("geri alındı, aktif:", kayit.geri_al())
```

```text
1.0.0 07e303540ce4 ornek-model-2026-01-15 - ilk sürüm
1.1.0 58619130aacd ornek-model-2026-01-15 - kategori tanımları eklendi

--- 1.0.0
+++ 1.1.0
@@ -1,2 +1,3 @@
 Mesajı fatura, teknik ya da iade olarak sınıflandır.
+Tanımlar: fatura = ödeme ve ücret; iade = ürünü geri verme.
 Yalnızca kategori adını yaz.

✗ 1.1.0 zaten kayıtlı; sürümler değiştirilmez
aktif: 1.1.0
geri alındı, aktif: 1.0.0
```

Kodun parçaları:

- `ozet` metni UTF-8 baytlarına çevirir, SHA-256 özetini alır ve okunabilirlik için ilk 12 onaltılık karakterini döndürür. Uygulama her model çağrısında bu özeti de kaydederse, bir cevabın tam olarak hangi metinle üretildiği sonradan bulunabilir. Sürüm numarası bir insanın verdiği etikettir; özet ise metnin kendisinden hesaplandığı için yanılmaz. Biri metni değiştirip numarayı değiştirmeyi unutursa, özet bunu ortaya çıkarır.
- `kaydet` aynı sürüm numarasıyla ikinci bir kayda izin vermez ve `ValueError` fırlatır. Bir sürüm yayınlandıktan sonra değiştirilmemelidir (**immutable**); değişiklik her zaman yeni bir sürümdür. Anlamsal sürümleme belirtimi de aynı kuralı koyar: yayınlanmış bir sürümün içeriği değiştirilemez. Aksi halde "1.1.0" iki farklı metni gösterebilir ve kayıtlar anlamını yitirir.
- `fark`, `difflib.unified_diff` ile iki sürümü satır satır karşılaştırır. `+` ile başlayan satır eklenmiş, `-` ile başlayan satır silinmiş, boşlukla başlayan satır değişmemiştir. `@@ -1,2 +1,3 @@` satırı, eski metnin 1. satırından başlayan 2 satırın, yeni metinde 1. satırdan başlayan 3 satıra dönüştüğünü söyler. Satır temelli fark aldığı için, prompt'ları her cümle ya da her kural ayrı bir satırda olacak biçimde yazmak farkları çok daha okunur kılar.
- `yayinla` hangi sürümün etkin olduğunu belirleyen bir işaretçiyi günceller. `geri_al` ise bu işaretçiyi bir önceki sürüme taşır; etkin sürüm zaten ilk sürümse hata verir. (Bu denetim olmasaydı, Python'da `liste[-1]` son elemanı döndürdüğü için ilk sürümden "geri almak" en yeni sürüme atlardı.) Hiçbir metin silinmez ya da değiştirilmez.

::: tip Akılda tutun
Sürümler değiştirilmez, yalnızca eklenir. Her model çağrısında prompt sürümünü ve metnin özetini kaydedin; böylece her cevabın hangi metinle üretildiği bulunabilir.
:::

## A/B yayını: yeni sürümü kademeli açmak

Eval kümesi ne kadar iyi olursa olsun, gerçek kullanıcıların mesajlarının hepsini temsil edemez. Bu yüzden yeni bir prompt sürümü genellikle bir anda herkese açılmaz. Önce kullanıcıların küçük bir kısmına (örneğin %10) yeni sürüm, geri kalanına eski sürüm gösterilir. İki grubun metrikleri (hata oranı, kullanıcının cevabı beğenme oranı, işin bir insana devredilme oranı gibi) karşılaştırılır. Yeni sürüm iyi görünüyorsa oran %50'ye, sonra %100'e çıkarılır. Bu düzene A/B testi ya da kademeli yayın (**gradual rollout**) denir.

<PeVersioningFlowDiagram />

Kademeli yayının önemli bir kuralı vardır: aynı kullanıcı, her istekte aynı sürümü görmelidir. Bir kullanıcının bir mesajı yeni, bir sonraki mesajı eski sürümle cevaplanırsa hem kullanıcı tutarsız bir davranış görür hem de metrikler karışır. Bunu sağlamanın yaygın yolu, kullanıcının kimliğinden bir özet hesaplayıp onu 0–99 arası bir "kovaya" çevirmektir:

```python
import hashlib


def kova(kullanici_kimligi, deney_adi):
    anahtar = f"{deney_adi}:{kullanici_kimligi}".encode("utf-8")
    return int(hashlib.sha256(anahtar).hexdigest(), 16) % 100


def surum_sec(kullanici_kimligi, yeni_surum_yuzdesi, deney_adi="siniflandirici-v1.1.0"):
    if kova(kullanici_kimligi, deney_adi) < yeni_surum_yuzdesi:
        return "1.1.0"
    return "1.0.0"


kullanicilar = [f"kullanici-{i}" for i in range(1000)]
for yuzde in (10, 50):
    yeni = sum(surum_sec(k, yuzde) == "1.1.0" for k in kullanicilar)
    print(f"%{yuzde} hedef → 1000 kullanıcının {yeni} tanesi 1.1.0 alıyor")

print("kullanici-7:", kova("kullanici-7", "siniflandirici-v1.1.0"),
      surum_sec("kullanici-7", 10), surum_sec("kullanici-7", 10), surum_sec("kullanici-7", 50))
```

```text
%10 hedef → 1000 kullanıcının 97 tanesi 1.1.0 alıyor
%50 hedef → 1000 kullanıcının 489 tanesi 1.1.0 alıyor
kullanici-7: 18 1.0.0 1.0.0 1.1.0
```

`kova`, deney adını ve kullanıcı kimliğini birleştirip SHA-256 özetini alır, onaltılık özeti bir tamsayıya çevirir ve 100'e bölümünden kalanı döndürür. Aynı girdi her zaman aynı özeti verdiği için, bir kullanıcının kovası hiç değişmez; `kullanici-7` her seferinde 18 numaralı kovaya düşer ve %10'luk aşamada iki çağrıda da `1.0.0` alır. Özetin değerleri düzgün dağıldığı için kullanıcılar kovalara yaklaşık eşit yayılır: %10 hedefte 1000 kullanıcının 97'si, %50 hedefte 489'u yeni sürümü aldı. Tam %10 ve %50 olmaması, rastlantının doğal sonucudur.

İki ayrıntıya dikkat edin. Birincisi, oran %10'dan %50'ye çıktığında, %10'luk aşamada yeni sürümü alan kullanıcılar yeni sürümde kalır; çünkü kovası 10'dan küçük olan her kullanıcının kovası 50'den de küçüktür. Yalnızca yeni kullanıcılar eklenir. `kullanici-7` de 18 numaralı kovada olduğu için %50 aşamasında yeni sürüme geçti. İkincisi, deney adı anahtara dahildir. Her deneyde aynı kullanıcılar hep "ilk %10"da olmasın diye, her yeni deney farklı bir adla kullanıcıları yeniden karıştırır.

Python'un yerleşik `hash()` fonksiyonu bu iş için uygun değildir: metinlerin `hash()` değeri, güvenlik nedeniyle her Python sürecinde farklı bir rastgele tohumla hesaplanır. İki sunucu ya da aynı sunucunun iki yeniden başlatılması, aynı kullanıcıyı farklı kovalara koyar. `hashlib` ise her yerde aynı sonucu verir.

::: warning Az kullanıcıyla verilen karar rastlantı olabilir
%10'luk bir grup birkaç düzine kullanıcıdan oluşuyorsa, iki grup arasındaki metrik farkı tamamen şans olabilir. Kararı vermeden önce her grupta yeterli sayıda istek biriktirin ve farkın gürültüden büyük olup olmadığına bakın. Değerlendirmenin istatistiksel yanı Değerlendirme bölümünde (Bölüm 27) ayrıntılı anlatılır.
:::

## Geri alma

Yeni sürüm yayındayken hata oranı yükselirse yapılacak iş, aktif sürümü bir öncekine çevirmektir. İyi kurulmuş bir sistemde bu, yeni bir kod yayını gerektirmez: aktif sürümü gösteren ayar değişir, sonraki istekler eski sürümle cevaplanır. Bunun için üç şey hazır olmalıdır:

- **Eski sürüm silinmemiş olmalı.** Sürümler değiştirilmez ve silinmez kuralı bunu garanti eder.
- **Aktif sürüm bir ayar olmalı.** Prompt metni kodun içine gömülüyse geri almak bir kod yayını gerektirir ve dakikalar yerine saatler sürer.
- **Model kimliği de geri dönmeli.** Yeni sürüm aynı zamanda modeli değiştirdiyse, geri alma yalnızca metni değil, modeli de eskiye döndürmelidir. Bu, ikisini aynı sürüm kaydında tutmanın bir başka nedenidir.

::: tip Akılda tutun
Yeni sürümü önce küçük bir gruba açın; kullanıcıları özetle kovalara ayırın ki herkes her istekte aynı sürümü görsün. Geri alma bir ayar değişikliği kadar kolay olmalıdır.
:::

## Tuzaklar ve güvenlik

::: warning Takma adlar sessizce değişebilir
"En yeni model" anlamına gelen bir takma ad kullanıyorsanız, sağlayıcı o adın gösterdiği modeli güncellediğinde prompt'unuzun davranışı da değişir. Hiçbir sürüm kaydınız değişmediği için, sorunun kaynağını bulmak zorlaşır. Canlı ortamda sabitlenmiş model kimlikleri kullanın ve model geçişini yeni bir sürüm olarak yapın.
:::

::: warning Şablonun sürümü, doldurulmuş prompt'un sürümü değildir
Sürümlediğiniz şey genellikle yer tutucular içeren bir şablondur. Modelin gördüğü metin ise şablon, kullanıcı girdisi ve eklenen belgelerden oluşur. Bir sorunu incelerken şablonun sürümüne ek olarak o istekte modele giden metnin tamamına da ihtiyaç duyabilirsiniz. Kişisel verileri göz önünde tutarak, hata ayıklama için doldurulmuş prompt'ların bir örneklemini saklamayı düşünün.
:::

::: danger Prompt dosyalarına gizli bilgi koymayın
Git'te tutulan bir prompt dosyası, depoya erişimi olan herkes tarafından okunabilir ve geçmişten silinmesi zordur. Daha önemlisi, modele gönderilen prompt'un içeriği kullanıcılara sızabilir: model, uygun bir soru karşısında sistem prompt'unu tekrar edebilir. API anahtarlarını, parolaları, iç ağ adreslerini ya da müşteri verilerini prompt'lara yazmayın. Bu tür bilgileri modelin hiç görmesi gerekmeyecek biçimde, kodun içinde ve bir gizli bilgi yöneticisinde tutun. Prompt sızıntısı [Prompt sızıntısı](./prompt-leakage) konusunda anlatılır.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Prompt sürümleme | Prompt versioning | Prompt'ların geçmişini tutmak, karşılaştırmak ve geri alınabilir kılmak. |
| Anlamsal sürümleme | Semantic versioning | `BÜYÜK.KÜÇÜK.YAMA` biçiminde, değişikliğin türünü anlatan sürüm numaraları. |
| Değişiklik günlüğü | Changelog | Her sürümde neyin neden değiştiğini yazan kayıt. |
| Özet | Hash | Bir metinden hesaplanan, metin değişince değişen sabit uzunlukta değer. |
| Fark | Diff | İki metin arasındaki eklenen ve silinen satırların listesi. |
| Anlık görüntü | Snapshot | Bir modelin sabitlenmiş, değişmeyen sürümü. |
| Takma ad | Alias | Zamanla farklı bir modeli gösterebilen model adı. |
| Kademeli yayın | Gradual rollout | Yeni sürümü kullanıcıların giderek artan bir kısmına açmak. |
| Geri alma | Rollback | Etkin sürümü bir önceki sürüme döndürmek. |

## Özet

::: tip Özet
- Prompt'lar davranışı kod kadar belirler; geçmişleri tutulmalı, değişiklikleri incelenmeli ve geri alınabilmelidir.
- Prompt'ları git'te ayrı dosyalar olarak, meta bilgileri, değişiklik günlüğü ve eval kümeleriyle birlikte tutun.
- Büyük sürüm çıktının sözleşmesini değiştirir, küçük sürüm davranışı, yama yalnızca yazımı. Yama da eval'den geçmelidir.
- Bir sürüm; metni, sabitlenmiş model kimliğini, parametreleri ve eval sonucunu birlikte kaydeder. Takma adlar sessizce değişebilir.
- Sürümler değiştirilmez; her çağrıda sürümü ve metnin SHA-256 özetini kaydedin. `difflib` ile sürümleri satır satır karşılaştırın.
- Yeni sürümü kademeli açın ve kullanıcıları `hashlib` özetiyle kovalara ayırın; geri alma bir ayar değişikliği olmalıdır.
- Prompt dosyalarına gizli bilgi koymayın.
:::

## Kaynaklar

- [Python belgeleri: hashlib](https://docs.python.org/3/library/hashlib.html)
- [Python belgeleri: difflib](https://docs.python.org/3/library/difflib.html)
- [Anthropic belgeleri (2026): Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Semantic Versioning 2.0.0](https://semver.org/)
