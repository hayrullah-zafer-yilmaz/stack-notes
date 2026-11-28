---
title: Kaynak gösterme (Source Attribution)
description: RAG cevabında kaynak göstermenin amacı ve üretken arama motorlarında ölçülen doğrulanabilirlik sorunu; cevap cümlesinden parça, belge, sürüm, konum ve adrese uzanan zincir; kararlı parça kimlikleri ve karakter aralıkları; kullanıcıya gösterilecek alanlar ve kaynak listesinin kurulması; PDF sayfa bağlantıları ve metin parçacığı adresleri; Anthropic ve OpenAI API'lerinde kaynak bilgisi (Aralık 2026); tuzaklar ve güvenlik.
---

# Kaynak gösterme (Source Attribution)

Bir RAG cevabı ne kadar doğru olursa olsun, kullanıcı onun nereden geldiğini göremiyorsa ona körü körüne güvenmek zorundadır. Kaynak gösterme, cevaptaki her bilginin hangi belgeden, hangi sürümden ve belgenin neresinden geldiğini kullanıcıya göstermektir. Bu sayfada kullanıcıya neyin gösterileceğini ve daha önemlisi, cevaptan belgenin ilgili satırına uzanan bağın veri alımından ekrana kadar nasıl korunacağını göreceksiniz.

::: info Bu konuda
- Kaynak neden gösterilir?
- Zincir: cevaptan belgeye
- Kararlı parça kimlikleri ve konumlar
- Kullanıcıya ne gösterilir?
- Belgenin doğru yerine bağlantı
- API'lerde kaynak bilgisi: tarihli örnekler
- Tuzaklar ve güvenlik
:::

## Kaynak neden gösterilir?

Kaynak göstermenin dört faydası vardır:

- **Doğrulama:** Kullanıcı önemli bir bilgiyi (bir tutar, bir süre, bir yasal hüküm) kaynağında kontrol edebilir.
- **Güven ayarı:** Kullanıcı cevabın resmi bir politikadan mı, eski bir forum yazısından mı geldiğini görür ve ona göre güvenir.
- **Denetim:** Kurumlarda "bu cevap neden verildi?" sorusuna sonradan cevap vermek gerekir ([Kurumsal RAG](./enterprise-rag)).
- **Hata ayıklama:** Yanlış bir cevapta, hatanın kaynağın kendisinde mi, getirmede mi, üretimde mi olduğunu kaynağa bakarak anlarsınız.

Kaynak göstermenin neden ciddiye alınması gerektiğini bir ölçüm iyi gösterir. Liu, Zhang ve Liang (2023, Findings of EMNLP 2023), dört üretken arama motorunun (Bing Chat, NeevaAI, Perplexity.ai ve YouChat) cevaplarını insan değerlendiricilerle inceledi. Cevaplar akıcı ve bilgilendirici görünüyordu, ama üretilen cümlelerin yalnızca %51,5'i atıflarla tam olarak destekleniyordu ve atıfların yalnızca %74,5'i bağlı oldukları cümleyi destekliyordu. Kaynak gösterilen bir sistemde bile bilginin yarısı doğrulanamıyordu. Kaynağı göstermek bu sorunu tek başına çözmez, ama kullanıcıya sorunu yakalama imkanı verir.

Bu sayfa iki komşu konudan ayrılır. Modelin cevap metnine `[1]` gibi atıflar yazması ve bu atıfların kodla doğrulanması [Atıf üretme](./citation-generation) sayfasının konusu. Atıfların iddiayı gerçekten destekleyip desteklemediğinin ölçülmesi [Atıf doğruluğu](./citation-accuracy) sayfasında. Burada iki soruya cevap arıyoruz: bir parçanın kaynağı nasıl kaybolmadan taşınır ve kullanıcıya ne gösterilir?

::: tip Akılda tutun
Kaynak göstermek cevabı doğru yapmaz, doğrulanabilir yapar. Kullanıcıya her bilginin nereden geldiğini, açabileceği bir biçimde gösterin.
:::

## Zincir: cevaptan belgeye

Kullanıcı bir cevaptaki `[1]` işaretine tıkladığında, ekranda belgenin ilgili sayfası açılmalıdır. Bunun için beş halkalı bir zincir gerekir:

<RagSourceAttributionChainDiagram />

1. **Cevap cümlesi → parça kimliği:** Model ya da sağlayıcının atıf özelliği, cümlenin hangi parçaya dayandığını söyler.
2. **Parça kimliği → belge kimliği ve sürüm:** Her parçanın üst verisinde ait olduğu belge ve sürüm yazar.
3. **Belge → konum:** Parçanın belgede nerede durduğu: sayfa numarası, bölüm başlığı, karakter aralığı.
4. **Konum → açılabilir adres:** Belgenin adresi ve ilgili yere götüren bir ek (sayfa numarası ya da metin parçacığı).
5. **Gösterim:** Arayüz bu bilgileri bir kaynak kartına çevirir.

Zincirin en önemli özelliği şudur: ortadaki üç halka **veri alımı sırasında** kurulur. Parçalama yapılırken sayfa numarası ya da karakter aralığı kaydedilmediyse, sorgu anında parçanın metnine bakarak bunu güvenilir biçimde geri bulamazsınız. Bu yüzden kaynak gösterme bir arayüz özelliği değil, bir veri alımı gereksinimidir. Her parçayla saklanacak alanlar [Belge üst verisi](./document-metadata) sayfasında ayrıntılı anlatılıyor.

## Kararlı parça kimlikleri ve konumlar

Parça kimliği iki şartı sağlamalıdır. Birincisi **kararlı** olmalıdır: aynı belgenin aynı sürümü yeniden işlendiğinde aynı kimlik çıkmalıdır, yoksa önbellekteki eski cevapların ve kaydedilmiş sohbetlerin atıfları boşa düşer. İkincisi **tekil** olmalıdır: iki farklı parça aynı kimliği almamalıdır.

Aşağıdaki kod, iki sayfalık küçük bir belgeyi paragraflara bölüyor ve her parçaya kimlik, sayfa numarası ve karakter aralığı veriyor. Sayfalar, PDF'ten çıkarılan metinlerde sık görüldüğü gibi bir sayfa sonu karakteriyle (`\f`, form feed) birleştirildi.

```python
import hashlib

belge = {
    "belge_id": "iade-politikasi",
    "surum": "2026-09-01",
    "baslik": "İade ve Değişim Politikası",
    "url": "https://destek.example.com/iade-politikasi.pdf",
}
sayfalar = [
    "Ürünler teslimattan sonra 14 gün içinde ücretsiz iade edilebilir.\n\n"
    "İade kargosu anlaşmalı firmayla ücretsizdir.",
    "Hasarlı ürün için 48 saat içinde fotoğrafla bildirim yapılmalıdır.",
]
metin = "\f".join(sayfalar)  # sayfa sınırı: form feed karakteri


def parcala(belge, metin):
    parcalar = []
    konum = 0
    for sayfa_no, sayfa in enumerate(metin.split("\f"), start=1):
        for paragraf in sayfa.split("\n\n"):
            bas = metin.index(paragraf, konum)
            son = bas + len(paragraf)
            konum = son
            anahtar = f'{belge["belge_id"]}|{belge["surum"]}|{bas}|{son}'
            parcalar.append({
                "parca_id": hashlib.sha256(anahtar.encode()).hexdigest()[:12],
                "belge_id": belge["belge_id"],
                "surum": belge["surum"],
                "sayfa": sayfa_no,
                "bas": bas,
                "son": son,
                "metin": paragraf,
            })
    return parcalar


for p in parcala(belge, metin):
    dogru = metin[p["bas"]:p["son"]] == p["metin"]
    print(p["parca_id"], f's.{p["sayfa"]}', (p["bas"], p["son"]), dogru, p["metin"][:30])
```

```text
8a888356e96c s.1 (0, 65) True Ürünler teslimattan sonra 14 g
dd3bde43f963 s.1 (67, 111) True İade kargosu anlaşmalı firmayl
85962b1eb666 s.2 (112, 178) True Hasarlı ürün için 48 saat için
```

Kod, her paragrafın tam metindeki başlangıç ve bitiş konumunu `metin.index` ile buluyor; `konum` değişkeni aramayı bir önceki parçanın bittiği yerden başlatıyor, böylece aynı cümle belgede iki kez geçse bile doğru yer bulunuyor. Kimlik, belge kimliği, sürüm ve karakter aralığının SHA-256 özetinin ilk 12 karakteri. Kodu tekrar çalıştırdığınızda aynı kimlikler çıkar, çünkü kimlik rastgele değil, içeriği tanımlayan alanlardan hesaplanıyor. Son sütundaki `True`, `metin[bas:son]` diliminin parçanın kendisine eşit olduğunu gösteriyor. Bu küçük denetimi indeksleme hattınıza koyun: aralıklar bir gün kayarsa (örneğin metin bir yerde [normalleştirilip](./document-normalization) öbür yerde normalleştirilmezse) ilk burada fark edersiniz.

Kimliğe sürümün girmesi bilinçli bir seçimdir. Belge değişince parçaların kimlikleri de değişir ve eski cevaplardaki atıflar eski sürümü göstermeye devam eder. Eski sürümü saklamak ya da atıfı "bu kaynak güncellendi" diye işaretlemek bir politika kararıdır; [Belge sürümleme](./document-versioning) ve [Belge güncelleme](./document-updates) sayfaları bu kararı ele alıyor.

::: tip Akılda tutun
Parça kimliğini rastgele değil, belge kimliği, sürüm ve konumdan türetin. Her parçayla sayfa numarasını ve karakter aralığını saklayın ve `metin[bas:son] == parca` denetimini hatta tutun.
:::

## Kullanıcıya ne gösterilir?

Kullanıcı parça kimliğiyle ilgilenmez; belgeyi tanımak ve açmak ister. İyi bir kaynak kartında şunlar bulunur:

- **Başlık:** Belgenin insanın tanıyacağı adı. Dosya adı (`iade_v3_SON.pdf`) başlık değildir.
- **Sürüm ya da tarih:** Kullanıcı bilginin güncel olup olmadığını buradan anlar.
- **Konum:** Sayfa numarası ya da bölüm başlığı.
- **Kısa alıntı:** Cevabın dayandığı bir iki cümle. Kullanıcı çoğu zaman belgeyi açmadan buna bakarak ikna olur.
- **Bağlantı:** Belgeyi mümkünse ilgili yerinde açan adres.

<RagSourceAttributionPanelDiagram />

İki kural daha vardır. **Aynı belgenin birden çok parçası tek kartta toplanır**; kullanıcıya aynı belgeyi üç ayrı kaynak gibi göstermek, cevabın daha çok kaynağa dayandığı izlenimini verir. **Numaralar cevapta ilk görünme sırasına göre verilir**; `[1]` her zaman ilk geçen kaynaktır.

Aşağıdaki kod bu iki kuralı uyguluyor. Girdi, atıf adımından gelen bilgi: cevabın her cümlesi ve o cümlenin dayandığı parça kimlikleri. Çıktı, numaralı cümleler ve tekilleştirilmiş kaynak listesi.

```python
belgeler = {
    "iade-politikasi": {"baslik": "İade ve Değişim Politikası", "surum": "2026-09-01",
                        "url": "https://destek.example.com/iade-politikasi.pdf"},
    "kargo-sss": {"baslik": "Kargo SSS", "surum": "2026-05-12",
                  "url": "https://destek.example.com/kargo-sss"},
}
parcalar = {
    "8a888356e96c": {"belge_id": "iade-politikasi", "sayfa": 1},
    "dd3bde43f963": {"belge_id": "iade-politikasi", "sayfa": 1},
    "85962b1eb666": {"belge_id": "iade-politikasi", "sayfa": 2},
    "4c1f0e2a9b77": {"belge_id": "kargo-sss", "sayfa": None},
}
# Cevabın cümleleri ve her cümlenin dayandığı parça kimlikleri (atıf adımından gelir)
cevap = [
    ("Ürünü 14 gün içinde ücretsiz iade edebilirsiniz.", ["8a888356e96c"]),
    ("Kargo ücreti 500 TL üzerinde alınmaz.", ["4c1f0e2a9b77"]),
    ("İade kargosu ücretsizdir; hasarlı ürünü 48 saat içinde bildirin.", ["dd3bde43f963", "85962b1eb666"]),
]


def kaynak_listesi(cevap):
    numara = {}   # belge_id -> gösterilen numara
    sayfalar = {}  # belge_id -> kullanılan sayfalar
    satirlar = []
    for cumle, kimlikler in cevap:
        isaretler = []
        for pid in kimlikler:
            bid = parcalar[pid]["belge_id"]
            if bid not in numara:
                numara[bid] = len(numara) + 1
                sayfalar[bid] = set()
            if parcalar[pid]["sayfa"] is not None:
                sayfalar[bid].add(parcalar[pid]["sayfa"])
            if numara[bid] not in isaretler:
                isaretler.append(numara[bid])
        satirlar.append(cumle + "".join(f" [{n}]" for n in isaretler))
    liste = []
    for bid, n in numara.items():
        b = belgeler[bid]
        s = sorted(sayfalar[bid])
        sayfa_metni = ", s. " + ", ".join(map(str, s)) if s else ""
        adres = b["url"] + (f"#page={s[0]}" if s else "")
        liste.append(f"[{n}] {b['baslik']} ({b['surum']}){sayfa_metni} → {adres}")
    return satirlar, liste


satirlar, liste = kaynak_listesi(cevap)
print("\n".join(satirlar))
print()
print("\n".join(liste))
```

```text
Ürünü 14 gün içinde ücretsiz iade edebilirsiniz. [1]
Kargo ücreti 500 TL üzerinde alınmaz. [2]
İade kargosu ücretsizdir; hasarlı ürünü 48 saat içinde bildirin. [1]

[1] İade ve Değişim Politikası (2026-09-01), s. 1, 2 → https://destek.example.com/iade-politikasi.pdf#page=1
[2] Kargo SSS (2026-05-12) → https://destek.example.com/kargo-sss
```

`numara` sözlüğü her belgeye ilk görüldüğü anda bir numara veriyor; Python sözlükleri ekleme sırasını koruduğu için liste de bu sırayla yazılıyor. Üçüncü cümle iki ayrı parçaya dayanıyor ama ikisi de aynı belgeden; `isaretler` listesindeki denetim sayesinde cümlenin sonunda `[1] [1]` değil, tek bir `[1]` var. Kaynak listesinde belge bir kez geçiyor ve kullanılan iki sayfası birlikte yazılıyor. Kargo SSS bir web sayfası olduğu için sayfa numarası yok.

Bu listeye yalnızca cevapta **gerçekten kullanılan** parçaların belgeleri girer. Bağlama giren ama cevapta kullanılmayan parçaları kaynak diye listelemek yaygın bir hatadır; aşağıdaki uyarı kutusuna bakın.

## Belgenin doğru yerine bağlantı

Belgenin ana sayfasına götüren bir bağlantı, kullanıcıyı 40 sayfalık bir PDF'in içinde aramaya bırakır. Daha iyisi, bağlantının doğrudan ilgili yeri açmasıdır. İki standart yol vardır.

**PDF'te sayfa numarası.** `application/pdf` ortam türünü tanımlayan RFC 8118 (2017), adresin sonuna eklenen `#page=<sayfa>` parçasını tanımlar ve ilk sayfanın numarasının 1 olduğunu belirtir. Yukarıdaki örnekteki `iade-politikasi.pdf#page=1` adresi buna dayanır. Bu numara belgenin **fiziksel** sayfa sırasıdır; belgenin üzerinde basılı olan sayfa numarasıyla (örneğin kapak ve içindekilerden sonra "1" diye başlayan numaralar) aynı olmayabilir. Ayrıştırma sırasında hangisini kaydettiğinizi bilin ve kullanıcıya gösterdiğiniz numarayla bağlantıdaki numaranın aynı sayıyı kastettiğinden emin olun.

**Web sayfasında metin parçacığı.** MDN'nin anlattığı metin parçacıkları (**text fragments**), adrese `#:~:text=` ile başlayan bir yönerge ekleyerek tarayıcının sayfadaki belirli bir metni bulup vurgulamasını sağlar. Biçim şöyledir: `#:~:text=[önek-,]başlangıç[,bitiş][,-sonek]`. Metin yüzde kodlamasıyla (**percent-encoding**) yazılmalıdır ve MDN'ye göre standart, metnin içindeki `-` işaretinin de kodlanmasını ister, çünkü kodlanmamış `-` önek ve sonek ayracı olarak okunur.

Aşağıdaki kod bir alıntıdan metin parçacığı adresi kuruyor. Kısa alıntılar olduğu gibi, uzun alıntılar ilk ve son dört sözcükleriyle (`başlangıç,bitiş` biçiminde) yazılıyor; bu adresleri kısa tutar.

```python
from urllib.parse import quote


def kodla(parca):
    # quote() "-" işaretini kodlamaz; metin parçacığında "-" ayraç olduğu için elle kodluyoruz.
    return quote(parca, safe="").replace("-", "%2D")


def metin_parcacigi_adresi(url, alinti, uc_sozcuk=4):
    sozcukler = alinti.split()
    if len(sozcukler) <= 2 * uc_sozcuk:
        yonerge = "text=" + kodla(alinti)
    else:
        bas = " ".join(sozcukler[:uc_sozcuk])
        son = " ".join(sozcukler[-uc_sozcuk:])
        yonerge = "text=" + kodla(bas) + "," + kodla(son)
    return f"{url}#:~:{yonerge}"


url = "https://destek.example.com/kargo-sss"
print(metin_parcacigi_adresi(url, "Kargo ücreti 500 TL üzeri siparişlerde alınmaz."))
print(metin_parcacigi_adresi(url, "Değişim talebi e-posta ile değil, sipariş sayfasındaki "
                                  "Değişim Talebi düğmesiyle en geç 14 gün içinde açılmalıdır."))
print(quote("e-posta", safe=""), "→", kodla("e-posta"))
```

```text
https://destek.example.com/kargo-sss#:~:text=Kargo%20%C3%BCcreti%20500%20TL%20%C3%BCzeri%20sipari%C5%9Flerde%20al%C4%B1nmaz.
https://destek.example.com/kargo-sss#:~:text=De%C4%9Fi%C5%9Fim%20talebi%20e%2Dposta%20ile,14%20g%C3%BCn%20i%C3%A7inde%20a%C3%A7%C4%B1lmal%C4%B1d%C4%B1r.
e-posta → e%2Dposta
```

`quote(..., safe="")` boşlukları `%20`, Türkçe harfleri UTF-8 baytlarıyla (`ü` → `%C3%BC`) ve virgülü `%2C` olarak kodluyor. Ama son satırın gösterdiği gibi `-` işaretine dokunmuyor, çünkü URL standardında `-` ayrılmamış (**unreserved**) bir karakterdir. Metin parçacığında ise anlamı vardır; bu yüzden `kodla` onu ayrıca `%2D` yapıyor. İkinci adreste "e-posta" sözcüğü bu sayede bozulmadan kaldı. Bitiş kısmındaki virgül ise kodlanmadan bırakıldı, çünkü başlangıç ile bitişi ayıran ayraç odur.

Metin parçacıklarının sınırlarını bilin. MDN'ye göre sayfadaki metin değişirse eşleşme bulunamaz ve tarayıcı sayfanın başını gösterir; desteklemeyen tarayıcılar yönergeyi yok sayar; önek ya da sonek verilmezse sayfadaki **ilk** eşleşme vurgulanır. Yani bağlantı "en iyi çaba" ile çalışır. Alıntıyı kaynak kartında metin olarak da gösterin; bağlantı çalışmasa bile kullanıcı neyi araması gerektiğini bilir.

::: tip Akılda tutun
Bağlantıyı belgenin ilgili yerine götürün: PDF'te `#page=`, web sayfasında `#:~:text=`. İkisi de her zaman çalışmayabilir; alıntıyı kartta ayrıca gösterin.
:::

## API'lerde kaynak bilgisi: tarihli örnekler

Bazı LLM sağlayıcıları, getirdiğiniz parçaları kaynak bilgisiyle birlikte almayı ve cevaptaki atıflarda bu bilgiyi geri döndürmeyi destekler. Aşağıdaki bilgiler Aralık 2026'da sağlayıcıların belgelerinden alındı; alan adları değişebilir.

**Anthropic, `search_result` blokları.** Belgeler, RAG uygulamaları için kendi içeriğinizi bir arama sonucu bloğu olarak vermenizi önerir. Blokta zorunlu üç alan vardır: `source` (kaynak), `title` (başlık) ve `content` (metin blokları listesi). Belgelere göre `source` için "herhangi bir kararlı metin" kullanılabilir: bir URL ya da `kb://article-1234` gibi bir iç kimlik. Atıflar varsayılan olarak kapalıdır ve `citations` alanıyla açılır.

```json
{
  "type": "search_result",
  "source": "kb://iade-politikasi@2026-09-01#8a888356e96c",
  "title": "İade ve Değişim Politikası",
  "content": [
    {"type": "text", "text": "Ürünler teslimattan sonra 14 gün içinde ücretsiz iade edilebilir."}
  ],
  "citations": {"enabled": true}
}
```

Model bu içeriği kullandığında cevabın metin bloklarına `search_result_location` türünde atıflar eklenir. Her atıfta verdiğiniz `source` ve `title`, alıntılanan metin (`cited_text`), sonucun istekteki sırası (`search_result_index`) ve alıntılanan blok aralığı (`start_block_index`, `end_block_index`) bulunur. Belgelere göre en küçük alıntı birimi bir metin bloğudur; daha ince atıf istiyorsanız içeriği daha küçük bloklara bölersiniz.

Burada önemli olan, `source` alanına ne yazdığınızdır. Yukarıdaki örnekte belge kimliği, sürüm ve parça kimliği tek bir metinde birleşti. Atıf geri geldiğinde kodunuz bu metni ayrıştırıp kendi üst veri deponuzdan başlığı, sayfayı ve adresi bulur. Sağlayıcı yalnızca işaretçiyi taşır; zincirin geri kalanı sizin veri alımınızda kurulur.

**OpenAI, dosya araması.** OpenAI'nin barındırılan dosya araması aracında (Aralık 2026), cevap metnine `file_citation` türünde açıklamalar (**annotations**) eklenir. Her açıklamada `file_id`, `filename` ve `index` alanları bulunur. Bu durumda getirme sağlayıcının vektör deposunda yapılır; kaynak bilgisinin ayrıntısı, dosyaları yüklerken eklediğiniz üst veriyle sınırlıdır.

## Tuzaklar ve güvenlik

::: warning Bağlamdaki bütün parçaları kaynak diye listelemek
En kolay uygulama, bağlama giren beş parçanın belgelerini cevabın altına "Kaynaklar" diye yazmaktır. Ama model bunların belki yalnızca birini kullandı. Kullanıcı listedeki ikinci belgeyi açıp ilgili bilgiyi bulamadığında, bütün sisteme güvenini kaybeder. Yalnızca cevapta atıf yapılan parçaların belgelerini listeleyin; atıfı olmayan cümleler için [Atıf üretme](./citation-generation) sayfasındaki denetimleri uygulayın.
:::

::: warning Yeniden indekslemeden sonra kırılan bağlar
Parçalama ayarlarını değiştirip indeksi yeniden kurduğunuzda karakter aralıkları ve parça kimlikleri değişir. Kaydedilmiş sohbetlerdeki, önbellekteki cevaplardaki ve geri bildirim kayıtlarındaki eski kimlikler artık hiçbir parçayı göstermez. Eski kimliklerden yenilerine bir eşleme saklayın ya da kaynak kartını cevap anında (kimlikle değil) başlık, sürüm, sayfa ve alıntı metniyle birlikte kaydedin. [Yeniden indeksleme](./re-indexing) sayfası bu geçişi anlatıyor.
:::

::: warning Silinmiş ya da taşınmış belgeye bağlantı
Bir belge kaynak sistemde silinir ya da adresi değişirse, kaynak kartındaki bağlantı 404 verir; daha kötüsü, indeksten silinmediyse cevaplarda kullanılmaya devam eder. Silmeleri indekse yansıtın ([Belge silme](./document-deletion)) ve adresleri kalıcı tutmaya çalışın (belge kimliğiyle çözülen bir yönlendirme adresi gibi).
:::

::: danger Kaynak kartından bilgi sızması
Kaynak kartı, cevabın kendisinden daha fazla bilgi taşıyabilir: belgenin başlığı ("2027 Yeniden Yapılanma Planı – Gizli"), alıntısı ve adresi. Kullanıcının açma yetkisi olmayan bir belge bir şekilde bağlama girdiyse, cevap dikkatli yazılmış olsa bile kart bu bilgiyi gösterir. Yetki denetimini iki yerde yapın: getirme sırasında parçaları kullanıcının yetkisine göre filtreleyin ([RAG'de üst veri filtreleme](./metadata-filtering)), kartı çizmeden önce de kullanıcının belgeyi açma yetkisini kaynak sistemde bir kez daha kontrol edin. İkinci denetim, indeksteki yetki bilgisinin eskimiş olabileceği durumları yakalar.
:::

::: danger Modelin ürettiği bağlantıları göstermek
Kaynak bağlantılarını modelin cevap metninden almayın. Bir belgeye yerleştirilmiş talimatlar, modelin cevaba saldırganın adresini "kaynak" diye yazmasına yol açabilir; adres sorgu metnini ya da sohbetteki bilgileri parametre olarak taşıyorsa, kullanıcı tıkladığında ya da arayüz önizleme yüklediğinde bu bilgiler dışarı gider. Model yalnızca parça kimliği üretsin; adresi, başlığı ve alıntıyı kodunuz kendi üst veri deposundan bulsun. Böylece arayüzde görünen her bağlantı, sizin indekslediğiniz bir belgeye aittir. Markdown görselleriyle veri sızdırma örnekleri [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) sayfasında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Kaynak gösterme | source attribution | Cevaptaki bilginin hangi belgeden geldiğini göstermek. |
| Doğrulanabilirlik | verifiability | Cevaptaki iddiaların kaynaklarda kontrol edilebilir olması. |
| Parça kimliği | chunk ID | Bir parçayı tekil ve kararlı biçimde tanımlayan değer. |
| Karakter aralığı | character offsets | Parçanın belge metnindeki başlangıç ve bitiş konumu. |
| Kaynak kartı | source card | Arayüzde bir kaynağın başlık, tarih, konum, alıntı ve bağlantısı. |
| Metin parçacığı | text fragment | Adrese eklenen ve sayfadaki bir metni vurgulatan `#:~:text=` yönergesi. |
| Yüzde kodlaması | percent-encoding | Adreste özel karakterleri `%` ve iki onaltılık rakamla yazmak. |
| Açıklama | annotation | API cevabında metnin bir kısmına eklenen kaynak bilgisi. |

## Özet

::: tip Özet
- Kaynak gösterme cevabı doğrulanabilir yapar. Liu, Zhang ve Liang (2023) dört üretken arama motorunda cümlelerin yalnızca %51,5'inin atıflarla tam desteklendiğini ölçtü.
- Cevaptan belgeye beş halkalı bir zincir vardır: cümle, parça kimliği, belge ve sürüm, konum, adres. Ortadaki halkalar veri alımında kurulur; sonradan geri kazanılamaz.
- Parça kimliğini belge kimliği, sürüm ve konumdan türetin; sayfa numarasını ve karakter aralığını saklayın, `metin[bas:son]` denetimini hatta tutun.
- Kaynak kartında başlık, sürüm, konum, kısa alıntı ve bağlantı gösterin. Aynı belgenin parçalarını tek kartta toplayın, numaraları ilk görünme sırasına göre verin, yalnızca kullanılan kaynakları listeleyin.
- PDF'te `#page=` (RFC 8118), web sayfasında `#:~:text=` ile ilgili yere bağlantı verin; metin parçacığında `-` işaretini de kodlayın.
- Anthropic'in `search_result` blokları ve OpenAI'nin `file_citation` açıklamaları (Aralık 2026) kaynak işaretçisini taşır; başlığı ve adresi kendi üst verinizden bulursunuz.
- Kartları çizmeden önce yetkiyi tekrar kontrol edin ve bağlantıları modelin metninden değil, kendi üst verinizden alın.
:::

## Kaynaklar

- [Liu, Zhang ve Liang (2023): Evaluating Verifiability in Generative Search Engines (arXiv)](https://arxiv.org/abs/2304.09848)
- [RFC 8118: The application/pdf Media Type](https://www.rfc-editor.org/rfc/rfc8118.html)
- [MDN: Text fragments](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment/Text_fragments)
- [Anthropic: Search results](https://platform.claude.com/docs/en/build-with-claude/search-results)
- [OpenAI: File search](https://developers.openai.com/api/docs/guides/tools-file-search)
