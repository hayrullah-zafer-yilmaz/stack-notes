---
title: Zamana duyarlı RAG (Temporal RAG)
description: Zamana duyarlı RAG; yayın, geçerlilik, olay ve indekse alınma tarihleri, geçerlilik aralığıyla filtreleme, "geçen ay" gibi göreli ifadeleri soru tarihine göre çözmek, standart kütüphaneyle güncellik ağırlığı ve azalma eğrileri, zaman içinde çelişen sürümleri bağlama tarihleriyle koymak, tarih alanlarıyla zehirleme ve ölçme.
---

# Zamana duyarlı RAG (Temporal RAG)

"Uzaktan çalışma hakkım kaç gün?" sorusunun doğru cevabı, sorunun ne zaman sorulduğuna bağlıdır. Politika geçen yıl değiştiyse, indeksinizde hem eski hem yeni metin durur ve ikisi de soruya anlamca neredeyse aynı ölçüde benzer. Gömme vektörü tarihi görmez; zamanı hesaba katmak sizin işinizdir. Bu sayfada tarihlerin üst veride nasıl tutulacağını, soru tarihine göre doğru sürümün nasıl seçileceğini, "geçen ay" gibi ifadelerin nasıl çözüleceğini ve yeni belgelerin nasıl öne alınacağını göreceksiniz.

::: info Bu konuda
- Zaman neden ayrı bir sorun?
- Üst veride hangi tarihler tutulur?
- Geçerlilik aralığıyla filtreleme
- Göreli tarihleri soru tarihine göre çözmek
- Güncelliği ağırlıklandırmak (recency weighting)
- Zaman içinde çelişen sürümler
- Ölçmek, tuzaklar ve güvenlik
:::

## Zaman neden ayrı bir sorun?

Bir RAG hattında getirici (**retriever**), sorguya en çok benzeyen parçaları bulur. Benzerlik, metnin ne anlattığına bakar, ne zaman yazıldığına bakmaz. "Haftada 2 gün uzaktan çalışılabilir" ile "Haftada 3 gün uzaktan çalışılabilir" cümleleri, aynı soruya neredeyse aynı puanı alır. Hangisinin bağlama gireceği, çoğu zaman rastlantıya kalır. Model de iki parçayı birlikte görürse hangisinin güncel olduğunu tahmin etmek zorunda kalır.

Bu sorun sanıldığından yaygındır. Zhang ve Choi'nin "SituatedQA" çalışması (EMNLP 2021), NQ-Open veri kümesindeki bilgi arama sorularının yaklaşık %16,5'inin cevabının zamana ya da yere göre değiştiğini buldu. Aynı çalışmada geçmiş veriyle eğitilmiş modeller, güncel bir kanıt koleksiyonu verilse bile, bugüne dair sorularda yaklaşık 15 puan daha kötü sonuç aldı. Chen ve arkadaşlarının zamana duyarlı sorular için kurduğu veri kümesinde (NeurIPS 2021, veri kümeleri bölümü) test edilen en iyi model yaklaşık %46 doğruluğa ulaşırken insanlar %87'ye ulaştı.

Zamana duyarlı RAG (**temporal RAG**), zamanı hattın üç yerinde hesaba katar:

1. **Veri alımında:** Her parçaya güvenilir tarih alanları eklenir.
2. **Getirmede:** Soru tarihine göre geçerli olmayan parçalar elenir ya da yeni parçalar öne alınır.
3. **Üretimde:** Model bugünün tarihini ve her parçanın tarihini görür; çelişen sürümleri buna göre yorumlar.

::: tip Akılda tutun
Benzerlik puanı zamanı bilmez. Zamanı üst veriye yazmazsanız, getirici eski ve yeni metni aynı yarışa sokar.
:::

## Üst veride hangi tarihler tutulur?

"Belgenin tarihi" tek bir şey değildir. Bir parça için en az dört farklı tarih anlamlı olabilir ve her biri farklı bir soruya cevap verir:

| Alan | Anlamı | Örnek | Ne için kullanılır? |
| --- | --- | --- | --- |
| Yayın tarihi (published_at) | Belgenin yayımlandığı ya da son değiştirildiği gün | Duyuru 20 Ekim 2026'da yayımlandı | Güncellik ağırlığı |
| Geçerlilik başlangıcı ve bitişi (valid_from, valid_to) | Kuralın yürürlükte olduğu aralık | Politika 1 Eylül 2026'dan beri geçerli | Belirli bir tarihte geçerli sürümü seçmek |
| Olay tarihi (event_date) | Metnin anlattığı olayın tarihi | 2025 üçüncü çeyrek satış raporu | "2025'te ne oldu?" türü sorular |
| İndekse alınma tarihi (ingested_at) | Parçanın indekse yazıldığı an | 21 Ekim 2026, 03:00 | Hata ayıklama, tazelik ölçümü |

Bu alanlar karıştırılmamalıdır. Ekim 2026'da yayımlanan bir rapor 2023'ü anlatıyor olabilir: yayın tarihi yeni, olay tarihi eskidir. Eylül 2026'da yayımlanan bir yönetmelik 1 Ocak 2027'de yürürlüğe girecek olabilir: bugün yayımlanmıştır ama henüz geçerli değildir. Tarihlerin nereden çıkarılacağı [Belge üst verisi](./document-metadata) ve [Üst veri çıkarma](./metadata-extraction) konularında anlatılıyor. Bir belgenin sürümlerini veri alımı sırasında izlemek ise [Belge sürümleme](./document-versioning) konusunun işidir; bu sayfa, sürümler indekse girdikten sonra getirmede ve üretimde ne yapılacağına odaklanır.

## Geçerlilik aralığıyla filtreleme

Kurallar, fiyat listeleri ve politikalar için en güvenilir yol, her sürüme bir geçerlilik aralığı vermek ve soru tarihinde geçerli olmayan sürümleri getirmeden önce elemektir. Bu bir üst veri filtresidir; filtrelemenin yolları ve tuzakları [Üst veri filtreleme](../16-embeddings-and-vector-databases/metadata-filtering) konusunda, RAG'deki etkisi [RAG'de üst veri filtreleme](./metadata-filtering) konusunda anlatılıyor.

Aşağıdaki kod kurgusal bir şirketin uzaktan çalışma politikasının üç sürümünü tutuyor. Her sürümün bir başlangıcı ve bir bitişi var; son sürümün bitişi `None`, yani hala geçerli. Aralık yarı açıktır: başlangıç günü dahil, bitiş günü hariç. Böylece bir sürümün bittiği gün bir sonrakinin başladığı gündür ve iki sürüm hiçbir gün çakışmaz.

```python
from datetime import date

parcalar = [
    {"kimlik": "uzaktan-v1", "metin": "Haftada 1 gün uzaktan çalışılabilir.",
     "gecerli_bas": date(2024, 1, 1), "gecerli_son": date(2025, 7, 1)},
    {"kimlik": "uzaktan-v2", "metin": "Haftada 2 gün uzaktan çalışılabilir.",
     "gecerli_bas": date(2025, 7, 1), "gecerli_son": date(2026, 9, 1)},
    {"kimlik": "uzaktan-v3", "metin": "Haftada 3 gün uzaktan çalışılabilir.",
     "gecerli_bas": date(2026, 9, 1), "gecerli_son": None},
]


def gecerli_mi(parca, tarih):
    bas_tamam = parca["gecerli_bas"] <= tarih
    son_tamam = parca["gecerli_son"] is None or tarih < parca["gecerli_son"]
    return bas_tamam and son_tamam


for soru_tarihi in [date(2025, 3, 15), date(2025, 7, 1), date(2026, 12, 4)]:
    uyanlar = [p["kimlik"] for p in parcalar if gecerli_mi(p, soru_tarihi)]
    print(soru_tarihi, "->", uyanlar)
```

```text
2025-03-15 -> ['uzaktan-v1']
2025-07-01 -> ['uzaktan-v2']
2026-12-04 -> ['uzaktan-v3']
```

Her soru tarihi için tam olarak bir sürüm kaldı. 1 Temmuz 2025 sınır günüdür: v1'in bitişi ve v2'nin başlangıcı aynı gün. `tarih < gecerli_son` koşulu bitişi hariç tuttuğu için o gün yalnızca v2 seçildi. Bitişi de dahil eden `<=` yazsaydınız, o gün iki sürüm birden gelirdi.

<RagTemporalRagValidityTimelineDiagram />

Soru tarihi her zaman "şimdi" değildir. Kullanıcı "2025 Mart'ında uzaktan çalışma kuralı neydi?" diye sorabilir. O zaman filtreye bugünün tarihi değil, sorudaki tarih gider. Sorudan bu tarihi çıkarmak [Sorguyu anlama](./query-understanding) ve [Kendi sorgusunu kuran getirme](./self-query-retrieval) konularının işidir: bir LLM ya da kural tabanlı bir ayrıştırıcı, doğal dildeki ifadeyi bir tarih filtresine çevirir.

::: tip Akılda tutun
Sürümlere yarı açık geçerlilik aralıkları verin ve getirmeden önce soru tarihinde geçerli olanı filtreleyin. Sorudaki tarih belirtilmemişse filtreye bugünün tarihi gider.
:::

## Göreli tarihleri soru tarihine göre çözmek

Kullanıcılar tarihleri çoğu zaman göreli söyler: "geçen ay açılan talepler", "dün gelen e-postalar", "geçen yıl hangi tatiller vardı?" Bu ifadelerin anlamı sorunun sorulduğu güne bağlıdır. Bir LLM bugünün tarihini kendiliğinden bilmez; ağırlıklarındaki bilgi eğitim verisinin kesildiği tarihte kalmıştır. Bu yüzden iki şey yapılır: ifade kodla bir tarih aralığına çevrilir ve model prompt'unda bugünün tarihini açıkça görür.

Aşağıdaki kod dört ifadeyi, verilen soru tarihine göre yarı açık bir aralığa çeviriyor. `weekday()` pazartesi için 0, pazar için 6 döndürür; "geçen hafta" bu yüzden bu haftanın pazartesisinden yedi gün öncesiyle başlar.

```python
from datetime import date, timedelta

GUNLER = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]


def coz(ifade, soru_tarihi):
    y, a = soru_tarihi.year, soru_tarihi.month
    if ifade == "dün":
        return soru_tarihi - timedelta(days=1), soru_tarihi
    if ifade == "geçen hafta":
        bu_pazartesi = soru_tarihi - timedelta(days=soru_tarihi.weekday())
        return bu_pazartesi - timedelta(days=7), bu_pazartesi
    if ifade == "geçen ay":
        onceki_y, onceki_a = (y - 1, 12) if a == 1 else (y, a - 1)
        return date(onceki_y, onceki_a, 1), date(y, a, 1)
    if ifade == "geçen yıl":
        return date(y - 1, 1, 1), date(y, 1, 1)
    raise ValueError(f"tanınmayan ifade: {ifade}")


for soru_tarihi in [date(2026, 12, 4), date(2027, 1, 15)]:
    print("soru tarihi:", soru_tarihi, GUNLER[soru_tarihi.weekday()])
    for ifade in ["dün", "geçen hafta", "geçen ay", "geçen yıl"]:
        bas, son = coz(ifade, soru_tarihi)
        print(f"  {ifade:12} [{bas}, {son})")

coz("geçen çeyrek", date(2026, 12, 4))  # ✗ ValueError: tanınmayan ifade: geçen çeyrek
```

```text
soru tarihi: 2026-12-04 Cuma
  dün          [2026-12-03, 2026-12-04)
  geçen hafta  [2026-11-23, 2026-11-30)
  geçen ay     [2026-11-01, 2026-12-01)
  geçen yıl    [2025-01-01, 2026-01-01)
soru tarihi: 2027-01-15 Cuma
  dün          [2027-01-14, 2027-01-15)
  geçen hafta  [2027-01-04, 2027-01-11)
  geçen ay     [2026-12-01, 2027-01-01)
  geçen yıl    [2026-01-01, 2027-01-01)
```

4 Aralık 2026'da sorulan "geçen ay", Kasım 2026'nın tamamıdır. 15 Ocak 2027'de sorulan "geçen ay" ise bir önceki yılın Aralık ayıdır; ocak ayında yılı bir geriye almayı unutan bir kod burada yanlış yıla düşer. Son satırdaki "geçen çeyrek" tanınmadığı için fonksiyon hata verdi. Bu bilinçli bir seçimdir: tanımadığı bir ifadeyi sessizce yok sayıp filtresiz arama yapmak, kullanıcıya yanlış dönemin belgelerini getirir. Gerçek bir sistemde bu durumda kullanıcıya dönemi sormak ya da ifadeyi bir LLM'e çözdürüp sonucu kodla doğrulamak daha iyidir.

İki ayrıntıya dikkat edin. Birincisi saat dilimidir: sunucunuz UTC'de çalışırken İstanbul'daki bir kullanıcı için gece 01:30'da "dün" bir gün kayar. Soru tarihini kullanıcının saat dilimine göre hesaplayın; Python 3.9'dan beri standart kütüphanedeki `zoneinfo` modülü bunun içindir. İkincisi "hafta"nın tanımıdır: bu kod haftayı pazartesi başlatıyor; sizin kurumunuzda farklıysa bunu açıkça yazın.

::: warning Modele bugünün tarihini söylemeyi unutmak
Model bugünün tarihini bilmez; eğitim verisinin son yılını "şimdi" sanabilir. Göreli ifadeleri kodla çözseniz bile, cevap metninde "geçen ay" gibi bir ifade geçebilir. Sistem prompt'una her istekte bugünün tarihini ve gerekiyorsa kullanıcının saat dilimini yazın. Bu satır her istekte değiştiği için prompt'un sabit kısmının sonuna koyun; neden önemli olduğu [RAG'de önbellekleme](./rag-caching) konusunda anlatılıyor.
:::

## Güncelliği ağırlıklandırmak

Her belgenin bir geçerlilik aralığı yoktur. Haberler, blog yazıları, destek talepleri ve sohbet kayıtları için "en yeni bilgi büyük olasılıkla en doğrusudur" varsayımı çoğu zaman makuldür. Bu durumda eski belgeleri tamamen elemek yerine puanlarını yaşlarıyla birlikte azaltırsınız. Buna güncellik ağırlığı (**recency weighting**) denir.

En yaygın biçim üstel azalmadır (**exponential decay**). Bir yarı ömür (**half-life**) seçilir: yarı ömrü 180 gün olan bir ağırlıkta 180 günlük bir belgenin güncellik çarpanı 0,5, 360 günlük bir belgeninki 0,25 olur. Formül `0.5 ** (yaş / yarı_ömür)` biçimindedir. Sonra benzerlik puanıyla güncellik çarpanı birleştirilir. Aşağıdaki kod ağırlıklı toplamı kullanıyor: `alfa` benzerliğin, `1 - alfa` güncelliğin payıdır.

Benzerlik puanları bir modelden gelmiyor, **elle yazıldı**. Soru "ürünün fiyatı ne kadar?" türünde bir soru; üç fiyat duyurusu ve soruyla zayıf ilgili yeni bir blog yazısı var.

```python
from datetime import date

soru_tarihi = date(2026, 12, 4)
yari_omur_gun = 180

# Benzerlik puanları bir modelden gelmiyor, elle yazıldı.
parcalar = [
    ("fiyat-2023", 0.86, date(2023, 2, 10)),
    ("fiyat-2025", 0.81, date(2025, 6, 1)),
    ("fiyat-2026", 0.78, date(2026, 10, 20)),
    ("blog-2026", 0.55, date(2026, 11, 30)),
]


def guncellik(yayin_tarihi):
    yas_gun = (soru_tarihi - yayin_tarihi).days
    return 0.5 ** (yas_gun / yari_omur_gun)


def birlesik(benzerlik, yayin_tarihi, alfa):
    return alfa * benzerlik + (1 - alfa) * guncellik(yayin_tarihi)


print("kimlik       benzerlik  yaş(gün)  güncellik  alfa=0.7 puanı")
for kimlik, benzerlik, tarih in parcalar:
    print(f"{kimlik:12} {benzerlik:<10} {(soru_tarihi - tarih).days:<9} "
          f"{guncellik(tarih):<10.3f} {birlesik(benzerlik, tarih, 0.7):.3f}")

print()
for alfa in [1.0, 0.7, 0.3]:
    sirali = sorted(parcalar, key=lambda p: birlesik(p[1], p[2], alfa), reverse=True)
    print(f"alfa={alfa}:", [p[0] for p in sirali])
```

```text
kimlik       benzerlik  yaş(gün)  güncellik  alfa=0.7 puanı
fiyat-2023   0.86       1393      0.005      0.603
fiyat-2025   0.81       551       0.120      0.603
fiyat-2026   0.78       45        0.841      0.798
blog-2026    0.55       4         0.985      0.680

alfa=1.0: ['fiyat-2023', 'fiyat-2025', 'fiyat-2026', 'blog-2026']
alfa=0.7: ['fiyat-2026', 'blog-2026', 'fiyat-2023', 'fiyat-2025']
alfa=0.3: ['blog-2026', 'fiyat-2026', 'fiyat-2025', 'fiyat-2023']
```

Üç ayarın sonucu çok farklı:

- **`alfa=1.0`** güncelliği yok sayar. En eski fiyat duyurusu en üstte, çünkü metni soruya biraz daha benziyor. Bağlama yalnızca ilk parça girerse model 2023 fiyatını söyler.
- **`alfa=0.7`** güncel fiyatı en üste taşıdı: `0,7 × 0,78 + 0,3 × 0,841 ≈ 0,798`. Ama ikinci sıraya, fiyatla zayıf ilgili blog yazısı yükseldi, çünkü dört günlük olduğu için güncellik çarpanı neredeyse 1.
- **`alfa=0.3`** güncelliğe fazla ağırlık verdi: soruyla en az ilgili parça birinci oldu. Güncellik, ilgiyi ezdi.

Ders şudur: güncellik ağırlığı ilgili adaylar **arasında** sıralamayı düzeltmek için iyidir, ilgisiz bir yeni belgeyi öne çıkarmak için değil. Bu yüzden birçok sistem önce benzerlikle bir aday listesi çıkarır, sonra yalnızca bu listede güncelliği hesaba katar ya da güncelliği toplamak yerine bir çarpan olarak uygular. `alfa` ve yarı ömür, kendi test kümenizde ölçülerek seçilir.

Arama motorları bu fikri hazır sunar. Elasticsearch'ün `function_score` sorgusundaki azalma fonksiyonları (belgeler, 2026) bir tarih alanının bir başlangıç noktasından (`origin`, tarihler için varsayılanı `now`) uzaklığına göre puan verir. `scale`, puanın `decay` değerine (varsayılanı 0,5) düştüğü uzaklıktır; `offset` ise azalmanın başlamadığı bir tampon bölgedir. Üç eğri biçimi vardır: `exp` (üstel), `gauss` ve `linear`. Yukarıdaki kodun yarı ömürlü formülü, `decay` 0,5 olan `exp` eğrisinin aynısıdır.

<RagTemporalRagDecayCurvesDiagram />

::: warning Her belge eskimez
Bir kanun maddesi, bir terimin tanımı ya da bir kurulum kılavuzu, yaşlandığı için yanlış olmaz. Bütün koleksiyona tek bir güncellik ağırlığı uygularsanız, bu "zamansız" belgeler haksız yere geriye düşer. Belge türüne göre farklı yarı ömürler kullanın ya da zamansız türlerde güncelliği kapatın. Sorunun kendisi geçmişe dönükse ("2019'da ne olmuştu?"), güncellik ağırlığını o sorgu için kaldırın ve olay tarihine göre filtreleyin.
:::

## Zaman içinde çelişen sürümler

Filtreleme her zaman mümkün olmaz. Geçerlilik aralığı bilinmeyen eski belgeler, aynı konuyu farklı tarihlerde anlatan e-postalar ya da sorunun "şimdi" mi "o zaman" mı sorduğunun anlaşılamadığı durumlar vardır. O zaman çelişen sürümlerin ikisi de bağlama girer. Bunu tamamen engelleyemezsiniz, ama modelin doğru karar verebilmesi için gereken bilgiyi bağlama koyabilirsiniz: bugünün tarihini, her parçanın tarihini ve hangi parçanın şu anda geçerli olduğunu.

Aşağıdaki kod, getirilen iki sürümü tarih sırasına diziyor ve her birinin başına kimliğini, geçerlilik aralığını ve durumunu yazıyor. Parçaları prompt'a yerleştirmenin genel kuralları [Bağlam ekleme](./context-injection) konusunda.

```python
from datetime import date

soru_tarihi = date(2026, 12, 4)
getirilenler = [
    {"kimlik": "uzaktan-v2", "metin": "Haftada 2 gün uzaktan çalışılabilir.",
     "gecerli_bas": date(2025, 7, 1), "gecerli_son": date(2026, 9, 1)},
    {"kimlik": "uzaktan-v3", "metin": "Haftada 3 gün uzaktan çalışılabilir.",
     "gecerli_bas": date(2026, 9, 1), "gecerli_son": None},
]


def etiket(parca):
    son = parca["gecerli_son"] or "devam ediyor"
    durum = "GEÇERLİ" if parca["gecerli_son"] is None or soru_tarihi < parca["gecerli_son"] else "ESKİ"
    return f'[{parca["kimlik"]} | {parca["gecerli_bas"]} - {son} | {durum}]'


getirilenler.sort(key=lambda p: p["gecerli_bas"])
satirlar = [f"Bugünün tarihi: {soru_tarihi}. Tarih belirtilmeyen sorularda GEÇERLİ kaynağı kullan;",
            "kaynaklar çelişiyorsa değişikliği ve tarihini söyle.", ""]
for parca in getirilenler:
    satirlar.append(etiket(parca))
    satirlar.append(parca["metin"])
print("\n".join(satirlar))
```

```text
Bugünün tarihi: 2026-12-04. Tarih belirtilmeyen sorularda GEÇERLİ kaynağı kullan;
kaynaklar çelişiyorsa değişikliği ve tarihini söyle.

[uzaktan-v2 | 2025-07-01 - 2026-09-01 | ESKİ]
Haftada 2 gün uzaktan çalışılabilir.
[uzaktan-v3 | 2026-09-01 - devam ediyor | GEÇERLİ]
Haftada 3 gün uzaktan çalışılabilir.
```

Model artık iki bilgiyi aynı anda görüyor ve hangisinin geçerli olduğunu tahmin etmek zorunda değil. Talimat ona iki şey söylüyor: tarih belirtilmemişse geçerli sürümü kullanmak ve çelişkiyi gizlemek yerine açıklamak. "1 Eylül 2026'dan beri haftada 3 gün; önceden 2 gündü" gibi bir cevap, kullanıcının eski bir e-postada gördüğü sayı ile cevap arasındaki farkı da açıklar. Durum etiketinin kodla hesaplandığına dikkat edin: "hangisi güncel?" kararını modele değil, tarihleri bilen koda bırakmak daha güvenilirdir.

Eski sürümün bağlama hiç girmemesi daha iyiyse, onu [Bağlamı birleştirme](./context-assembly) adımında da eleyebilirsiniz: aynı belgenin birden çok sürümü geldiyse yalnızca geçerli olanı bırakmak bir tür tekilleştirmedir. Hangi yolun daha iyi olduğu, kullanıcılarınızın geçmişi ne sıklıkla sorduğuna bağlıdır.

::: tip Akılda tutun
Çelişen sürümler bağlama girecekse, her parçanın tarihini ve durumunu kodla hesaplayıp başına yazın. Modele bugünün tarihini verin ve değişikliği açıklamasını isteyin.
:::

## Ölçmek

Zamana duyarlılığın işe yarayıp yaramadığını ancak zamana bağlı sorulardan oluşan bir test kümesiyle anlarsınız. Her test örneğinde soru, sorunun sorulduğu tarih ve o tarihteki doğru cevap bulunur. Aynı soruyu farklı tarihlerle tekrar etmek özellikle öğreticidir: "uzaktan çalışma kaç gün?" sorusu 2025 Mart'ı için 1, 2026 Aralık'ı için 3 cevabını beklemelidir. Şunları ayrı ayrı izleyin:

- **Sürüm doğruluğu:** Getirilen parçalar arasında doğru tarihteki sürüm var mı? Bu bir getirme ölçüsüdür; [Getirme değerlendirmesi](./retrieval-evaluation) konusundaki duyarlılık ölçüleriyle hesaplanır.
- **Eski sürüm sızıntısı:** Bağlamda geçersiz bir sürüm de var mı ve cevap onu mu kullandı?
- **Cevap doğruluğu:** Cevaptaki sayı o tarihteki doğru sayı mı? Bu ölçünün ayrıntıları [Üretim değerlendirmesi](./generation-evaluation) konusunda.

Test kümesini dondurmayın. Politikalar değiştikçe "şimdi" için beklenen cevaplar da değişir; testlerde soru tarihini sabit yazarsanız, testler bugünün tarihine bağlı kalmaz ve yarın da aynı sonucu verir.

## Tuzaklar ve güvenlik

::: warning Belgenin içindeki tarih, belgenin tarihi değildir
Bir metinde geçen ilk tarihi yayın tarihi saymak yaygın bir hatadır. "2019'da kurulan şirketimiz..." diye başlayan 2026 tarihli bir sayfa, bu yöntemle 2019'a düşer. Tarihleri mümkün olduğunca kaynak sistemin üst verisinden (dosyanın değiştirilme zamanı, belge yönetim sisteminin sürüm kaydı, yayın sisteminin alanları) alın. Metinden tarih çıkarmanız gerekiyorsa, hangi tarihin ne anlama geldiğini (yayın mı, olay mı, yürürlük mü) ayrı alanlara yazın.
:::

::: warning Eksik tarih, sessiz bir karar demektir
Tarih alanı boş olan bir parçaya ne olacağına önceden karar verin. Geçerlilik filtresinde boş tarihli parçalar dışarıda kalırsa, eski ama tek kaynak olan bir belge hiç getirilmez. İçeride kalırsa, eski bir sürüm geçerli sürümle yarışır. Hangi davranışı seçerseniz seçin, boş tarih oranını izleyin ve veri alımında bu oranı düşürmeye çalışın.
:::

::: danger Tarih alanıyla zehirleme
Güncellik ağırlığı ve "en yeni sürüm geçerlidir" kuralı, tarihi en yeni olan belgeye ayrıcalık tanır. Kullanıcıların belge yükleyebildiği ya da tarih alanını kendisinin yazabildiği bir sistemde, saldırgan bir belgeye gelecekteki bir tarih ya da sahte bir yürürlük tarihi vererek onu "en güncel" sürüm yapabilir. İçindeki yanlış bilgi ya da gizlenmiş talimatlar böylece her soruda en üste çıkar. Bunu önlemek için tarih alanlarını belgenin metninden ya da yükleyenin beyanından değil, güvendiğiniz kaynak sistemden alın. İndekse alınma anından ileri bir yayın tarihini reddedin ya da o ana çekin. Geçerlilik tarihini değiştirme yetkisini belgeyi düzenleme yetkisinden ayırın. Böylece en güçlü sıralama sinyali, saldırganın kontrol ettiği bir alana bağlı olmaz. Bilgi tabanını zehirlemenin genel resmi [İstem enjeksiyonu](../15-prompt-engineering/prompt-injection) konusunda anlatılıyor.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Zamana duyarlı RAG | temporal RAG | Tarihi, geçerlilik süresini ve güncelliği getirmede ve üretimde hesaba katan RAG. |
| Geçerlilik aralığı | validity period | Bir kuralın ya da sürümün yürürlükte olduğu tarih aralığı. |
| Yarı açık aralık | half-open interval | Başlangıcı içeren, bitişi içermeyen aralık: [başlangıç, bitiş). |
| Soru tarihi | as-of date | Cevabın hangi tarihe göre doğru olması gerektiği. |
| Göreli tarih ifadesi | relative date expression | "Dün", "geçen ay" gibi anlamı soru tarihine bağlı ifadeler. |
| Güncellik ağırlığı | recency weighting | Yeni belgelerin puanını eski belgelere göre artırmak. |
| Üstel azalma | exponential decay | Puanın her yarı ömürde yarıya indiği azalma biçimi. |
| Yarı ömür | half-life | Güncellik çarpanının 0,5'e düştüğü yaş. |
| Olay tarihi | event date | Metnin anlattığı olayın tarihi; yayın tarihinden farklı olabilir. |

## Özet

::: tip Özet
- Benzerlik puanı zamanı bilmez; eski ve yeni sürümler aynı soruya neredeyse aynı puanı alır. SituatedQA'ya (2021) göre NQ-Open sorularının yaklaşık %16,5'inin cevabı zamana ya da yere bağlıdır.
- Yayın, geçerlilik, olay ve indekse alınma tarihleri farklı şeylerdir; her birini ayrı üst veri alanında tutun.
- Kurallar ve politikalar için yarı açık geçerlilik aralıkları kullanın ve soru tarihinde geçerli olmayan sürümleri getirmeden önce eleyin.
- "Geçen ay" gibi ifadeleri kullanıcının saat dilimindeki soru tarihine göre kodla çözün; tanınmayan ifadede sessizce filtresiz aramayın. Modele bugünün tarihini her istekte verin.
- Güncellik ağırlığı ilgili adaylar arasında sıralamayı düzeltir; fazla ağırlık ilgisiz yeni belgeleri öne çıkarır. Zamansız belge türlerinde kapatın.
- Çelişen sürümler bağlama girecekse tarihlerini ve durumlarını kodla hesaplayıp başlarına yazın.
- Tarih alanlarını güvenilir kaynak sistemden alın; aksi halde gelecek tarihli sahte bir belge her soruda en üste çıkabilir.
:::

## Kaynaklar

- [Zhang ve Choi (2021): SituatedQA: Incorporating Extra-Linguistic Contexts into QA (arXiv)](https://arxiv.org/abs/2109.06157)
- [Chen, Wang ve Wang (2021): A Dataset for Answering Time-Sensitive Questions (arXiv)](https://arxiv.org/abs/2108.06314)
- [Elasticsearch belgeleri: Function score query, azalma fonksiyonları](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-function-score-query)
