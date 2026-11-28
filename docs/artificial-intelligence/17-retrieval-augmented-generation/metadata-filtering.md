---
title: "RAG'de üst veri filtreleme (Metadata Filtering)"
description: Üst veri filtrelemenin RAG hattındaki yeri; filtrelerin kaynakları (oturum, sistem varsayılanları, arayüz, sorgudan çıkarım), yetki filtresini getirme anında uygulamak ve cevaptan sonra uygulamanın neden sızıntı olduğu, güncel cevap için tarih, sürüm ve geçerlilik filtreleri, sonucu boşaltan filtreler karşısında cevap adımı, benzerlik eşiği, ölçmek, tuzaklar ve güvenlik.
---

# RAG'de üst veri filtreleme (Metadata Filtering)

Bir arama motorunda yanlış filtre, kullanıcının listede gördüğü yanlış bir sonuçtur; kullanıcı onu görür ve geçer. Bir RAG sisteminde ise filtrenin sonucu doğrudan bir dil modeline gider ve model onu akıcı bir cevaba dönüştürür. Eski bir politika sürümü bağlama girerse model eski kuralı güncelmiş gibi anlatır. Kullanıcının görmemesi gereken bir belge bağlama girerse model onun içeriğini, belgenin kendisini hiç göstermeden cevaba taşır. Bu sayfada üst veri filtrelemenin RAG hattına özgü yanlarını göreceksiniz: filtrelerin nereden geldiği, yetkinin neden getirme anında uygulanması gerektiği, güncel cevap için tarih ve sürüm filtreleri ve bir filtre hiç sonuç bırakmadığında cevap adımının ne yapacağı.

::: info Bu konuda
- Kısa hatırlatma: filtreli vektör araması
- RAG hattında filtreler nereden gelir?
- Yetki filtresi getirme anında uygulanır
- Güncel cevap için tarih ve sürüm filtreleri
- Filtre sonucu boşaltırsa
- Filtrenin cevap kalitesine etkisini ölçmek
- Tuzaklar ve güvenlik
:::

## Kısa hatırlatma: filtreli vektör araması

Üst veri (**metadata**), bir parçanın içeriği dışındaki bilgileridir: kaynağı, tarihi, birimi, dili, kimlerin görebileceği. Filtre bu alanlar üzerine yazılan bir koşuldur ve filtreli vektör aramasının doğru cevabı "filtreye uyanlar arasında sorguya en benzer k parça"dır. Bölüm 16'daki [Üst veri filtreleme](../16-embeddings-and-vector-databases/metadata-filtering) konusu bunun üç yolunu (önce filtreleme, sonra filtreleme, arama sırasında filtreleme), sonradan filtrelemede sonuçların neden eksik kaldığını, filtrenin seçiciliğini ve kiracı filtresinin oturumdan eklenmesini anlattı. Oradaki en önemli sayı şuydu: kayıtların %10'una uyan bir filtreyle önce 40 aday alıp sonra filtrelemek ortalama yalnızca 4 sonuç bırakır.

RAG'de bu bilgilerin hepsi geçerlidir, ama üç şey değişir:

1. **Filtre hatası cevap hatasıdır.** Getirilen parçalar bir listede gösterilmez, bir modelin cevabına dönüşür. Yanlış sürüm, yanlış tarih ya da yanlış birim, kendinden emin ama yanlış bir cevap üretir.
2. **Sızıntı görünmez olabilir.** Yetkisiz bir parça bağlama girerse, model onun içeriğini kendi cümleleriyle yazar. Kullanıcı belgeyi görmez ama bilgiyi alır.
3. **k bir bağlam bütçesidir.** Filtre aday havuzunu daraltır. Sonradan filtreleme kullanan bir hatta bağlama girecek parça sayısı sessizce düşer; daraltılmış havuzda ise ilk k'yı doldurmak için ilgisiz parçalar girebilir.

::: tip Akılda tutun
RAG'de filtre yalnızca hangi sonuçların listeleneceğini değil, modelin neyi okuyup cevaba taşıyacağını belirler. Filtre hatası, cevap hatasına ya da görünmez bir sızıntıya dönüşür.
:::

## RAG hattında filtreler nereden gelir?

Bir RAG isteğinde filtre koşulları dört farklı kaynaktan gelir ve bu kaynakların güvenilirliği aynı değildir:

| Kaynak | Örnek | Kim belirler? | Gevşetilebilir mi? |
| --- | --- | --- | --- |
| Oturum | Kiracı, kullanıcının yetki grupları | Sunucu, kimlik doğrulamadan sonra | Hayır, hiçbir zaman |
| Sistem varsayılanı | Yalnızca yürürlükteki sürümler, yalnızca yayımlanmış belgeler | Hattın yapılandırması | Kullanıcı açıkça isterse |
| Arayüz | Kullanıcının seçtiği birim ya da tarih aralığı | Kullanıcı | Evet, kullanıcıya bildirerek |
| Sorgudan çıkarım | "2024'ten beri", "İK'nın" | Model ([Kendi sorgusunu kuran getirme](./self-query-retrieval)) | Evet, kullanıcıya bildirerek |

<RagMetadataFilteringSourcesDiagram />

Bu ayrım, filtrenin nasıl birleştirileceğini belirler. Oturumdan gelen koşullar **zorunludur**: her sorguya eklenir, diğer kaynaklardan gelen hiçbir koşul onları değiştiremez ya da kaldıramaz. Diğer koşullar **isteğe bağlıdır**: aramayı daraltmak için kullanılır ve aşağıda göreceğiniz gibi sonuç kalmazsa belirli bir sırayla gevşetilebilir. Kodda bu iki grubu ayrı tutun; tek bir sözlükte karıştırırsanız, gevşetme kodu bir gün zorunlu bir koşulu da silebilir.

Hangi üst veri alanlarının parçalarla birlikte saklanacağı [Belge üst verisi](./document-metadata), bu alanların belgeden nasıl çıkarılacağı [Üst veri çıkarma](./metadata-extraction) konusunda anlatılıyor. Filtreleyebilmeniz için alanın indeksleme sırasında yazılmış olması gerekir; sonradan eklemek bütün parçaları yeniden işlemek demektir.

## Yetki filtresi getirme anında uygulanır

Bir RAG hattında yetki kontrolünü yapabileceğiniz birkaç yer vardır: getirmeden önce (filtre olarak), getirmeden sonra ama modelden önce, ya da cevaptan sonra (örneğin yalnızca gösterilen atıfları filtreleyerek). Son seçenek sezgisel olarak doğru görünebilir: "kullanıcı yetkisiz belgenin bağlantısını görmüyor". Aşağıdaki kod bunun neden yanlış olduğunu gösteriyor.

Koleksiyonda üç belge var; d2 yalnızca İK yönetimine açık. Ayşe sıradan bir çalışan ve zam oranını soruyor. `sahte_llm` gerçek bir model değil: bağlamındaki metinleri olduğu gibi birleştiren, **kurala dayalı sahte** bir fonksiyon. Gerçek bir model bu metinleri özetler ya da yeniden yazar; sonuç aynıdır, çünkü model bağlamında ne varsa onu kullanır. `getir`, sorguyla ortak dört harflik kök taşıyan belgeleri döndüren çok basit bir getiricidir.

```python
import re

belgeler = [
    {"kimlik": "d1", "erisim": "herkes", "metin": "Uzaktan çalışma haftada iki gündür."},
    {"kimlik": "d2", "erisim": "ik_yonetim", "metin": "2026 zam oranı yöneticiler için yüzde 12, çalışanlar için yüzde 9 olarak belirlendi."},
    {"kimlik": "d3", "erisim": "herkes", "metin": "Zam takvimi: zamlar ocak ayında maaşa yansır."},
]


def kokler(metin):
    return {s[:4] for s in re.findall(r"\w+", metin.lower())}


def getir(soru, belge_listesi):
    return [b for b in belge_listesi if kokler(soru) & kokler(b["metin"])]


def sahte_llm(soru, baglam):
    # SAHTE model: bağlamdaki metinleri olduğu gibi birleştirir.
    cumleler = [b["metin"] for b in baglam]
    return " ".join(cumleler) if cumleler else "Bu bilgi verilen belgelerde yok."


oturum = {"kullanici": "ayse", "gruplar": {"herkes"}}
soru = "Bu yıl zam oranı ne kadar?"

# ✗ Yanlış: filtresiz getir, cevap üret, sonra yalnızca atıfları filtrele
baglam = getir(soru, belgeler)
cevap = sahte_llm(soru, baglam)
atiflar = [b["kimlik"] for b in baglam if b["erisim"] in oturum["gruplar"]]
print("✗ cevap :", cevap)
print("  atıf  :", atiflar)

# ✓ Doğru: yetki filtresini getirmeden önce uygula
izinli = [b for b in belgeler if b["erisim"] in oturum["gruplar"]]
baglam = getir(soru, izinli)
print("✓ cevap :", sahte_llm(soru, baglam))
print("  atıf  :", [b["kimlik"] for b in baglam])
```

```text
✗ cevap : 2026 zam oranı yöneticiler için yüzde 12, çalışanlar için yüzde 9 olarak belirlendi. Zam takvimi: zamlar ocak ayında maaşa yansır.
  atıf  : ['d3']
✓ cevap : Zam takvimi: zamlar ocak ayında maaşa yansır.
  atıf  : ['d3']
```

`kokler`, metindeki her sözcüğün ilk dört harfinden bir küme kurar; `&` iki kümenin kesişimini verir. "zam" ve "oranı" kökleri d2 ve d3'te geçtiği için ikisi de getiriliyor.

Yanlış hatta Ayşe'nin gördüğü atıf listesi temiz: yalnızca d3. Ama cevap metni d2'nin içeriğini, yani yöneticilerin ve çalışanların zam oranlarını içeriyor. Atıfı gizlemek, bilgiyi gizlemedi. Doğru hatta d2 hiç getirilmedi, model onu hiç okumadı ve cevap yalnızca zam takvimini içeriyor. Model oranı bilmediği için söyleyemez.

Kural basittir: **model, kullanıcının göremeyeceği hiçbir metni okumamalıdır.** Bu yüzden yetki filtresi, getirmenin kendisine, mümkünse vektör deposunun filtresi olarak uygulanır. Getirme hattında birden çok yol varsa (vektör araması, anahtar sözcük araması, [Çoklu sorguyla getirme](./multi-query-retrieval) ile üretilmiş ek sorgular, [Ebeveyn belge getirme](./parent-document-retrieval) ile okunan ebeveynler) filtre bu yolların **her birine** uygulanmalıdır. Tek bir filtresiz yol, bütün hattı sızdırır.

Bölüm 16'da gördüğünüz sonradan filtreleme sorunu burada da geçerlidir. Yetki filtresi seçiciyse (kullanıcı koleksiyonun küçük bir kısmını görebiliyorsa) ve depo filtreyi indeks taramasından sonra uyguluyorsa, bağlama giden parça sayısı sessizce düşer. Yetki filtrelerinde önce filtreleyen ya da arama sırasında filtreleyen bir yöntem kullanın ve filtreli sorgularda gerçekten kaç parça geldiğini izleyin.

::: danger Yetkiyi cevaptan sonra kontrol etmek bir sızıntıdır
Yetkisiz bir parça bir kez bağlama girerse, model onun içeriğini cevaba taşıyabilir; atıfları ya da kaynak bağlantılarını sonradan filtrelemek bunu önlemez. Yetki ve kiracı filtresini, kimliği doğrulanmış oturumdan alıp getirme anında, vektör deposunun sorgusuna ekleyin ve hattaki her getirme yoluna uygulayın. Bu yöntem işe yarar, çünkü model yalnızca bağlamındakini kullanabilir: bağlama hiç girmeyen bir bilgiyi cevaba koyamaz. "Kullanıcı A, kullanıcı B'nin belgesini getiremez" diye otomatik testler yazın ve her sürümde çalıştırın. OWASP'ın LLM uygulamaları için 2025 risk listesi (LLM08) de yetkiye duyarlı vektör depolarını ve veri kümelerinin kesin mantıksal ayrımını önerir. Çok kiracılı sistemlerin ayrıntıları [Çok kiracılı RAG](./multi-tenant-rag) konusunda.
:::

## Güncel cevap için tarih ve sürüm filtreleri

Kurum belgeleri değişir. Bir politikanın 2023 sürümü "haftada bir gün" der, 2026 sürümü "haftada iki gün" der, gelecek yıl için hazırlanan bir taslak "haftada üç gün" der. Üçü de indekste duruyorsa ve içerikleri birbirine çok benziyorsa, vektör araması hangisinin geçerli olduğunu bilemez. Aşağıdaki kod üç sürümü olan bir politikada aynı soruyu üç farklı filtreyle soruyor. Her parçanın üst verisinde bir durum (`yururlukte` ya da `taslak`) ve bir geçerlilik aralığı (başlangıç ve bitiş tarihi; bitiş yoksa hala geçerli) var.

```python
import math
import re
from collections import Counter
from datetime import date

parcalar = [
    {"kimlik": "v1", "durum": "yururlukte", "baslangic": date(2023, 1, 1), "bitis": date(2025, 12, 31),
     "metin": "Uzaktan çalışma haftada bir gündür."},
    {"kimlik": "v2", "durum": "yururlukte", "baslangic": date(2026, 1, 1), "bitis": None,
     "metin": "1 Ocak 2026'dan itibaren uzaktan çalışma haftada iki gündür."},
    {"kimlik": "v3", "durum": "taslak", "baslangic": date(2027, 1, 1), "bitis": None,
     "metin": "Taslak: uzaktan çalışma haftada üç gün olacaktır."},
]


def vektor(metin):
    return Counter(s[:5] for s in re.findall(r"\w+", metin.lower()))


def kosinus(a, b):
    ust = sum(a[t] * b[t] for t in a)
    return ust / math.sqrt(sum(v * v for v in a.values()) * sum(v * v for v in b.values()))


def gecerli_mi(parca, tarih):
    return (parca["durum"] == "yururlukte" and parca["baslangic"] <= tarih
            and (parca["bitis"] is None or tarih <= parca["bitis"]))


def getir(soru, tarih=None):
    adaylar = [p for p in parcalar if tarih is None or gecerli_mi(p, tarih)]
    puanli = sorted(((kosinus(vektor(soru), vektor(p["metin"])), p["kimlik"]) for p in adaylar), reverse=True)
    return [(kimlik, round(puan, 2)) for puan, kimlik in puanli]


soru = "Uzaktan çalışma haftada kaç gün?"
print("filtresiz       :", getir(soru))
print("bugün geçerli   :", getir(soru, date(2026, 12, 4)))
print("2024'te geçerli :", getir(soru, date(2024, 6, 1)))
```

```text
filtresiz       : [('v3', 0.68), ('v1', 0.6), ('v2', 0.42)]
bugün geçerli   : [('v2', 0.42)]
2024'te geçerli : [('v1', 0.6)]
```

`datetime.date` nesneleri birbirleriyle `<=` ile karşılaştırılabilir. `gecerli_mi`, bir parçanın verilen tarihte yürürlükte olup olmadığını üç koşulla kontrol ediyor: durumu yürürlükte mi, başlangıcı o tarihten önce mi, bitişi yoksa ya da o tarihten sonraysa.

**Filtresiz** aramada sıralama tamamen ters: en üstte henüz yürürlüğe girmemiş taslak (v3), ikinci sırada artık geçerli olmayan eski sürüm (v1), en sonda bugün geçerli olan v2. v2'nin puanı en düşük, çünkü metni "1 Ocak 2026'dan itibaren" gibi soruyla ilgisiz sözcükler taşıyor. Benzerlik puanı "hangisi doğru" sorusunu cevaplamaz; yalnızca "hangisi soruya daha çok benziyor" sorusunu cevaplar. Bu bağlamla model büyük olasılıkla "haftada üç gün" diyecekti.

**Bugün geçerli** filtresi yalnızca v2'yi bıraktı. **2024'te geçerli** filtresi ise yalnızca v1'i bıraktı. İkinci kullanım da önemlidir: "2024'te uzaktan çalışma kuralı neydi?" gibi bir soru, güncel sürümle değil o tarihte geçerli sürümle cevaplanmalıdır. Sorudaki tarih, [Kendi sorgusunu kuran getirme](./self-query-retrieval) ile ya da [Sorguyu anlama](./query-understanding) adımıyla çıkarılabilir; soruda tarih yoksa varsayılan, bugünün tarihidir.

<RagMetadataFilteringVersionsDiagram />

Bu filtrelerin çalışması için iki şey gerekir. Birincisi, sürüm ve geçerlilik bilgisinin veri alımı sırasında her parçaya yazılması. Bir belgenin yeni sürümü geldiğinde eski sürümün bitiş tarihinin güncellenmesi [Belge sürümleme](./document-versioning) ve [Belge güncelleme](./document-updates) konularında anlatılıyor. İkincisi, cevap prompt'unda her parçanın tarihini ya da sürümünü göstermek. Model "2026 sürümüne göre" diyebilirse, kullanıcı hangi kuralın uygulandığını bilir. Zamanın getirmede ve cevapta daha genel ele alınışı (yeniliğe göre ağırlık vermek, zamana bağlı sorular) [Zamana duyarlı RAG](./temporal-rag) konusunda.

::: tip Akılda tutun
Benzerlik puanı hangi sürümün geçerli olduğunu bilmez. Durumu ve geçerlilik tarihlerini üst veride tutun; varsayılan olarak bugün geçerli olan sürümü, soruda bir tarih varsa o tarihte geçerli olanı filtreleyin.
:::

## Filtre sonucu boşaltırsa

Filtreler çoğaldıkça hiç sonuç bırakmama olasılıkları artar. Kullanıcı "2026 finans formları" diye sorar, ama finansın 2026'da yayımladığı tek form yalnızca yöneticilere açıktır. Bu durumda cevap adımının ne yapacağına önceden karar vermek gerekir. Kötü seçenekler şunlardır: boş bağlamla modeli çağırmak (model kendi bilgisinden uydurabilir), sessizce bütün filtreleri kaldırmak (yetki filtresi de gidebilir) ya da "bu belge var ama göremezsiniz" demek (belgenin varlığı da bir bilgidir).

Aşağıdaki kod daha güvenli bir yolu gösteriyor. `filtreli_getir`, yetki koşulunu her turda uyguluyor ve hiçbir zaman kaldırmıyor. İsteğe bağlı koşulları ise sonuç kalmazsa `gevseme_sirasi` listesindeki sırayla birer birer kaldırıyor ve hangilerini kaldırdığını kaydediyor. Ayrıca bir benzerlik eşiği uyguluyor: eşiğin altındaki parçalar, filtreden geçse bile sonuç sayılmıyor. `cevapla`, hiç sonuç kalmazsa modeli hiç çağırmıyor ve sabit bir mesaj döndürüyor; filtre gevşetildiyse bunu kullanıcıya bildirilecek bir not olarak ekliyor.

```python
import math
import re
from collections import Counter

belgeler = [
    {"kimlik": "f1", "birim": "finans", "yil": 2025, "erisim": "herkes", "metin": "Masraf formu: yol ve yemek masrafları bu formla bildirilir."},
    {"kimlik": "f2", "birim": "finans", "yil": 2026, "erisim": "yonetici", "metin": "Bütçe onay formu: birim bütçeleri bu formla onaylanır."},
    {"kimlik": "i1", "birim": "ik", "yil": 2026, "erisim": "herkes", "metin": "İzin formu: yıllık izin talepleri bu formla açılır."},
]


def vektor(metin):
    return Counter(s[:5] for s in re.findall(r"\w+", metin.lower()))


def kosinus(a, b):
    ust = sum(a[t] * b[t] for t in a)
    return ust / math.sqrt(sum(v * v for v in a.values()) * sum(v * v for v in b.values()))


def filtreli_getir(soru, oturum, filtreler, gevseme_sirasi, esik=0.3):
    aktif, gevsetilen = dict(filtreler), []
    while True:
        sonuc = []
        for b in belgeler:
            if b["erisim"] not in oturum["gruplar"]:  # zorunlu: asla gevşetilmez
                continue
            if all(b[alan] == deger for alan, deger in aktif.items()):
                puan = kosinus(vektor(soru), vektor(b["metin"]))
                if puan >= esik:
                    sonuc.append((round(puan, 2), b["kimlik"]))
        kalan = [a for a in gevseme_sirasi if a in aktif]
        if sonuc or not kalan:
            return sorted(sonuc, reverse=True), gevsetilen
        del aktif[kalan[0]]
        gevsetilen.append(kalan[0])


def cevapla(soru, oturum, filtreler):
    sonuc, gevsetilen = filtreli_getir(soru, oturum, filtreler, gevseme_sirasi=["yil", "birim"])
    if not sonuc:
        return "LLM çağrılmadı -> 'Bu soruya uygun bir belge bulamadım.'"
    not_ = f" | kullanıcıya not: {gevsetilen} filtresi gevşetildi" if gevsetilen else ""
    return f"LLM'e giden parçalar: {sonuc}{not_}"


calisan = {"gruplar": {"herkes"}}
print(cevapla("masraf formu", calisan, {"birim": "finans", "yil": 2026}))
print(cevapla("bütçe onay formu", calisan, {"birim": "finans"}))
print(cevapla("izin formu", calisan, {"birim": "ik", "yil": 2026}))
```

```text
LLM'e giden parçalar: [(0.64, 'f1')] | kullanıcıya not: ['yil'] filtresi gevşetildi
LLM çağrılmadı -> 'Bu soruya uygun bir belge bulamadım.'
LLM'e giden parçalar: [(0.47, 'i1')]
```

`while True` döngüsünün her turu bir arama yapıyor. Sonuç varsa ya da gevşetilecek koşul kalmadıysa döngü bitiyor. Yoksa `gevseme_sirasi` içinde hala aktif olan ilk koşul siliniyor ve arama tekrarlanıyor. Yetki koşulu `aktif` sözlüğünde hiç yer almıyor; ayrı bir satırda, her turda uygulanıyor. Bu, onun yanlışlıkla gevşetilmesini yapısal olarak imkansız kılıyor.

**Birinci soru:** Finansın 2026 formu (f2) yalnızca yöneticilere açık, Ayşe'nin göreceği 2026 finans formu yok. Kod yıl koşulunu kaldırdı ve 2025 tarihli masraf formunu (f1) buldu. Cevapta kullanıcıya "yıl filtresi gevşetildi" notu gösterilmeli; yoksa kullanıcı 2025 formunu 2026 formu sanabilir.

**İkinci soru:** Bütçe onay formu da yalnızca yöneticilere açık. Kod önce yıl koşulunu (zaten yoktu), sonra birim koşulunu kaldırdı ama eşiği geçen hiçbir belge bulamadı ve modeli çağırmadı. Mesaj, belgenin var olduğunu ya da yetki yüzünden gizlendiğini söylemiyor; yalnızca uygun bir belge bulunamadığını söylüyor. Eşiğin önemi de burada ortaya çıkıyor. Aynı fonksiyonu `esik=0.0` ile çalıştırdığımızda `([(0.17, 'f1')], [])` döndü: masraf formu, bütçe onay formu sorusuna 0,17 gibi düşük bir benzerlikle tek sonuç olarak bağlama girecekti. Model de büyük olasılıkla masraf formunu bütçe onay formu gibi anlatacaktı. İlk k'yı doldurmak için ilgisiz parçaları bağlama koymak, filtrelerin daralttığı havuzlarda sık görülen bir RAG hatasıdır.

**Üçüncü soru:** Filtreler doğrudan bir sonuç verdi, gevşetmeye gerek kalmadı.

Eşiğin değeri (burada 0,3) gömme modeline ve veriye bağlıdır; puan dağılımları modelden modele çok farklıdır. Eşiği etiketli sorgularda ölçerek seçin. Modeli boş bağlamla hiç çağırmamak yerine çağırmayı seçerseniz, prompt'ta bağlamın boş olduğunu açıkça söyleyin ve modelden kendi bilgisiyle cevap vermemesini isteyin. Bilinmeyeni kabul eden bir cevap prompt'u [Cevap üretme](./answer-generation) konusunda.

<RagMetadataFilteringEmptyDiagram />

::: tip Akılda tutun
Filtre sonuç bırakmazsa modeli boş bağlamla çağırmayın. İsteğe bağlı koşulları sabit bir sırayla gevşetin ve bunu kullanıcıya söyleyin; yetki koşulunu hiçbir zaman gevşetmeyin. Düşük benzerlikli parçalarla ilk k'yı doldurmayın.
:::

## Filtrenin cevap kalitesine etkisini ölçmek

Filtreler ölçülmezse iki yönde sessizce hata yapar: ilgili belgeleri dışarıda bırakır ya da istenmeyen belgeleri içeri alır. Değerlendirme kümenize filtreli sorgular ekleyin ve şunları ayrı ayrı izleyin:

- **Filtreli duyarlılık.** Filtreli sorgularda ilgili parçaların bağlama girme oranı. Filtresiz sorgulardaki duyarlılık, filtreli sorgular hakkında bir şey söylemez ([Getirme değerlendirmesi](./retrieval-evaluation)).
- **Bağlamdaki parça sayısı.** Filtreli sorgularda bağlama ortalama kaç parça girdiği. Sonradan filtreleme kullanan bir depoda bu sayı beklenenden düşükse, parçalar indeks taramasında kayboluyordur.
- **Sürüm doğruluğu.** Cevabın, sorulan tarihte geçerli olan sürüme dayanma oranı. Sorulara bilerek eski ve taslak sürümlerin de benzediği örnekler koyun.
- **Sızıntı testleri.** Her yetki grubu için, o grubun göremeyeceği belgelere bilerek benzeyen sorular yazın ve bu belgelerin bağlama hiç girmediğini doğrulayın. Bu ölçünün hedefi bir oran değil, sıfırdır.
- **Doğru boş cevap.** Cevabı hiçbir izinli belgede olmayan sorularda sistemin "bulamadım" deme oranı. Bu sorularda uydurulmuş bir cevap, en tehlikeli hata türüdür.

Değerlendirme döngüsünün tamamı [RAG değerlendirmesi](./rag-evaluation) konusunda anlatılıyor.

::: warning Varsayılan filtreler gereken geçmişi gizleyebilir
"Yalnızca yürürlükteki sürümler" gibi bir varsayılan filtre, çoğu soru için doğrudur ama "eski kural neydi?" ya da "ne değişti?" sorularında cevabı imkansız kılar. Bu soruları tanıyan bir yol bırakın: sorudaki tarihi ya da "eski", "önceki" gibi ifadeleri yakalayıp varsayılanı o soru için değiştirin. Varsayılan bir filtrenin her zaman açık olduğunu da kullanıcıya söyleyin.
:::

::: warning Tarih alanlarının türü ve saat dilimi
Bir parçada tarih `"2026-01-01"` metni, başka bir parçada Unix zaman damgası olarak saklanmışsa, aralık filtresi bazı parçaları sessizce kaçırır. Saat dilimi de bir tuzaktır: gece yarısında yürürlüğe giren bir sürüm, UTC ile yerel saat arasındaki farkta birkaç saat boyunca yanlış sürümü getirebilir. Tarihleri veri alımında tek bir biçime ve tek bir saat dilimine çevirin ve filtreyi aynı biçimle kurun.
:::

::: danger Önbellek yetki sınırını aşmasın
RAG hatlarında getirme sonuçları ya da cevaplar sık sık önbelleğe alınır. Önbellek anahtarı yalnızca soru metninden oluşuyorsa, bir yöneticinin sorusu için üretilmiş ve yöneticiye özel belgelere dayanan cevap, aynı soruyu soran bir çalışana önbellekten verilebilir. Önbellek anahtarına kullanıcının yetki kapsamını (kiracı ve yetki grupları) ve uygulanan bütün filtreleri ekleyin, yetki değiştiğinde ilgili kayıtları geçersiz kılın. Böylece bir cevap yalnızca onu üreten bağlamı görmeye yetkili olanlara verilir. Ayrıntılar [RAG'de önbellekleme](./rag-caching) konusunda.
:::

::: danger "Bulunamadı" mesajı da bilgi sızdırabilir
Filtre sonucu boşaltınca "Bu belge var ama görmeye yetkiniz yok" demek, belgenin varlığını, bazen de adını ve konusunu kullanıcıya bildirir. "Şirket satın alma planı" gibi bir belgenin var olduğu bile gizli bir bilgi olabilir. Boş sonuç mesajı, yetki filtresi yüzünden mi yoksa hiç belge olmadığı için mi boş kaldığını ayırt etmemelidir. Kullanıcının bir belgeye erişim istemesi gerekiyorsa, bunu RAG cevabının dışında, ayrı bir erişim talebi süreciyle yapın.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Üst veri filtresi | Metadata filter | Parçaların üst veri alanları üzerine yazılan koşul. |
| Zorunlu filtre | Mandatory filter | Oturumdan gelen, hiçbir zaman gevşetilmeyen koşul (yetki, kiracı). |
| İsteğe bağlı filtre | Optional filter | Aramayı daraltan, sonuç kalmazsa gevşetilebilen koşul. |
| Filtre gevşetme | Filter relaxation | Sonuç kalmayınca isteğe bağlı koşulları sırayla kaldırmak. |
| Geçerlilik aralığı | Validity interval | Bir belge sürümünün yürürlükte olduğu başlangıç ve bitiş tarihleri. |
| Belirli bir tarihteki sürüm | As-of version | Verilen bir tarihte yürürlükte olan sürüm. |
| Benzerlik eşiği | Similarity threshold | Bu değerin altındaki parçaların sonuç sayılmadığı en düşük puan. |
| Sızıntı testi | Leakage test | Bir kullanıcının göremeyeceği belgelerin getirilmediğini doğrulayan test. |

## Özet

::: tip Özet
- Bölüm 16'daki filtreleme bilgisi RAG'de de geçerlidir; farkı, filtrenin sonucunun bir modele gitmesidir. Filtre hatası cevap hatasına, yetki hatası görünmez bir sızıntıya dönüşür.
- Filtreler dört kaynaktan gelir: oturum, sistem varsayılanları, arayüz ve sorgudan çıkarım. Oturumdan gelen yetki ve kiracı koşulları zorunludur ve ayrı tutulur.
- Yetki filtresini getirme anında, hattaki her getirme yoluna uygulayın. Atıfları cevaptan sonra filtrelemek, modelin okuduğu bilgiyi gizlemez.
- Benzerlik puanı hangi sürümün geçerli olduğunu bilmez. Durumu ve geçerlilik tarihlerini üst veride tutun; bugünkü ya da sorudaki tarihte geçerli sürümü filtreleyin.
- Filtre sonuç bırakmazsa modeli boş bağlamla çağırmayın; isteğe bağlı koşulları sabit bir sırayla gevşetip kullanıcıya bildirin, düşük benzerlikli parçalarla ilk k'yı doldurmayın.
- Filtreli duyarlılığı, bağlamdaki parça sayısını, sürüm doğruluğunu, sızıntı testlerini ve doğru boş cevap oranını ayrı ayrı ölçün. Önbellek anahtarına yetki kapsamını ekleyin.
:::

## Kaynaklar

- [OWASP (2025): LLM08 Vector and Embedding Weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/)
- [Python belgeleri: datetime.date](https://docs.python.org/3/library/datetime.html#date-objects)
