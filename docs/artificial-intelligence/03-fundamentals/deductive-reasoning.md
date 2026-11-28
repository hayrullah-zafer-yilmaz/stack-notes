---
title: Tümdengelimli akıl yürütme (Deductive Reasoning)
description: Tümdengelimin tanımı, geçerlilik ve sağlamlık, Aristoteles'in kıyası, modus ponens ve modus tollens, Python ile bir modus ponens denetleyicisi ve kanıt denetleyicisi, monotonluk, tümdengelimin sınırları, teorem ispatlayıcılar ve tümevarım ile abdüksiyonla karşılaştırma.
---

# Tümdengelimli akıl yürütme (Deductive Reasoning)

Tümdengelim (**deduction**), genel bir kuraldan tek tek durumlar hakkında sonuç çıkarmaktır: "Bütün insanlar ölümlüdür. Sokrates bir insandır. O halde Sokrates ölümlüdür." Öncüller doğruysa sonuç da kesinlikle doğrudur. Bu sayfada bu kesinliğin nereden geldiğini, nerede bittiğini ve bilgisayarların tümdengelimi kanıt denetlemek, devre doğrulamak ve matematik teoremleri ispatlamak için nasıl kullandığını göreceksiniz.

::: info Bu konuda
- Tümdengelim nedir ve neden "kesin" sonuç verir?
- Geçerlilik ile sağlamlık arasındaki fark
- Aristoteles'in kıyası ve Euler daireleri
- Modus ponens ve modus tollens
- Python ile bir modus ponens denetleyicisi ve adım adım kanıt denetleyicisi
- Monotonluk: yeni bilgi eski sonuçları silmez
- Tümdengelimin sınırları: yanlış öncül, belirsizlik, istisnalar
- Yapay zekada tümdengelim: teorem ispatlayıcılar, kural tabanlı sistemler, doğrulama
- Tümevarım ve abdüksiyonla karşılaştırma
:::

## Tümdengelim nedir?

Bir ilaç prospektüsünde şu yazdığını düşünün: "Bu ilaç 12 yaşından küçük çocuklara verilmez." Kardeşiniz 9 yaşındadır. Hiç düşünmeden şu sonuca varırsınız: "Bu ilaç kardeşime verilmez." Bu sonuca varmak için başka hiçbir bilgiye ihtiyacınız yoktur. Kural ve durum, sonucu zorunlu kılar.

Bu düşünce biçimine **tümdengelim** (**deduction**) ya da **tümdengelimli akıl yürütme** (**deductive reasoning**) denir. Üç parçası vardır:

- **Öncüller** (**premises**): Doğru kabul ettiğiniz cümleler. Burada "12 yaşından küçüklere verilmez" ve "kardeşim 9 yaşında".
- **Çıkarım** (**inference**): Öncüllerden sonuca geçiş adımı.
- **Sonuç** (**conclusion**): Öncüllerden çıkardığınız cümle. Burada "kardeşime verilmez".

Tümdengelimin ayırt edici özelliği şudur:

> Öncüller doğruysa sonucun yanlış olması **imkansızdır**.

Bu, "büyük olasılıkla doğrudur" demek değildir. Öncülleri kabul edip sonucu reddederseniz kendinizle çelişirsiniz. [Mantıksal akıl yürütme](./logical-reasoning) sayfasındaki dille: öncüllerin doğru olduğu her modelde sonuç da doğrudur, yani öncüller sonucu **gerektirir**.

Tümdengelim çoğu zaman "genelden özele" diye özetlenir: genel bir kuraldan tek bir durum hakkında sonuç çıkarılır. Bu özet işe yarar ama tam doğru değildir. "Ayşe ya evde ya okulda; evde değil. O halde okulda." düşüncesi de tümdengelimdir, oysa içinde genel bir kural yoktur. Asıl ölçüt yön değil, **kesinliktir**.

::: tip Akılda tutun
Tümdengelimde öncüller doğruysa sonuç kesinlikle doğrudur. Ölçüt "genelden özele" olması değil, sonucun öncüllerden zorunlu olarak çıkmasıdır.
:::

## Geçerlilik ve sağlamlık

Tümdengelimde iki farklı soru sorulur ve ikisi sık sık karıştırılır.

1. **Geçerli mi?** (**valid**) Öncüller doğru olsaydı, sonuç da doğru olmak zorunda mıydı? Bu soru yalnızca düşüncenin **biçimine** bakar.
2. **Sağlam mı?** (**sound**) Düşünce geçerli mi **ve** öncüller gerçekten doğru mu?

Şu örneğe bakın:

> Bütün kuşlar uçar. Penguen bir kuştur. O halde penguen uçar.

Bu düşünce **geçerlidir**. Biçimi kusursuzdur: iki öncül doğru olsaydı sonuç da doğru olurdu. Ama **sağlam değildir**, çünkü ilk öncül yanlıştır. Penguenler uçamaz. Geçerli bir düşünce, yanlış bir öncülle yanlış bir sonuca götürebilir.

| Biçim | Öncüller | Sonuç | Değerlendirme |
| --- | --- | --- | --- |
| Geçerli | Doğru | Kesinlikle doğru | **Sağlam**: güvenebileceğiniz tek durum |
| Geçerli | En az biri yanlış | Doğru da olabilir yanlış da | Geçerli ama sağlam değil |
| Geçersiz | Doğru | Doğru da olabilir yanlış da | Sonuç doğru çıksa bile tesadüftür |
| Geçersiz | En az biri yanlış | Doğru da olabilir yanlış da | Hiçbir şey söylemez |

::: warning Doğru sonuç, geçerli düşüncenin kanıtı değildir
"Bütün kediler memelidir. Köpekler memelidir. O halde köpekler hayvandır." Öncüller doğru, sonuç da doğru. Ama düşünce geçersizdir: sonuç öncüllerden çıkmıyor, başka bir yerden bildiğiniz için doğru. Aynı biçimle "Bütün kediler memelidir. Balinalar memelidir. O halde balinalar kedidir." gibi saçma bir sonuca da varabilirsiniz. Bir düşünceyi sonucuna bakarak değil, biçimine bakarak değerlendirin.
:::

Bu ayrım yapay zekada çok önemlidir. Bir [çıkarım motoru](./inference-engines) geçerli kurallar kullanır, bu yüzden düşünce biçimi hiç bozulmaz. Ama motor öncüllerin doğru olup olmadığını bilemez. Bilgi tabanına yanlış bir kural girdiyse, motor o kuraldan kusursuz bir mantıkla yanlış sonuçlar üretir.

::: tip Akılda tutun
Geçerlilik biçimle, sağlamlık hem biçimle hem öncüllerin doğruluğuyla ilgilidir. Bir bilgisayar geçerliliği garanti edebilir; öncüllerin doğruluğunu ise onu kuran insanlar sağlamalıdır.
:::

## Aristoteles'in kıyası

Tümdengelimin ilk sistemli incelemesini Antik Yunan filozofu Aristoteles (MÖ 384–322) yaptı. Mantık üzerine yazdığı eserlerden *Önceki Analitikler* (**Prior Analytics**), **kıyas** (**syllogism**) adı verilen bir düşünce kalıbını inceler. Kıyas, iki öncülden ve bir sonuçtan oluşur:

| Parça | Örnek |
| --- | --- |
| Büyük öncül (genel kural) | Bütün insanlar ölümlüdür. |
| Küçük öncül (özel durum) | Bütün Atinalılar insandır. |
| Sonuç | Bütün Atinalılar ölümlüdür. |

Bu kalıp Orta Çağ mantıkçılarının verdiği adla **Barbara** olarak bilinir. Her kıyas biçimine, içindeki "bütün", "hiçbir", "bazı" sözcüklerine göre bir ad verilmiştir. Aristoteles hangi biçimlerin geçerli, hangilerinin geçersiz olduğunu tek tek belirledi.

Kıyasları sınamanın kolay bir yolu, her kavramı bir daire olarak çizmektir. "Bütün A'lar B'dir" demek, A dairesinin tamamen B dairesinin içinde olması demektir. Bu çizimlere **Euler daireleri** (**Euler diagrams**) denir.

<AiSyllogismEulerDiagram />

Soldaki çizimde Sokrates "İnsanlar" dairesinin içindedir. "İnsanlar" dairesi de bütünüyle "Ölümlüler" dairesinin içindedir. Sokrates'i ölümlüler dışına koymanın hiçbir yolu yoktur. Sonuç zorunludur.

Sağdaki çizim, aynı kavramlarla yapılan geçersiz bir çıkarımı gösterir: "Bütün insanlar ölümlüdür. Karabaş ölümlüdür. O halde Karabaş insandır." Karabaş ölümlüler dairesinin içinde ama insanlar dairesinin dışında durabilir. Öncüller doğru, sonuç yanlış olabilir. Çıkarım geçersizdir.

::: tip Akılda tutun
"Bütün A'lar B'dir" diyorsanız A'dan B'ye gidebilirsiniz. B'den A'ya gidemezsiniz.
:::

## İki temel kural: modus ponens ve modus tollens

Önerme mantığında tümdengelim, [geçerli çıkarım kurallarıyla](./logical-reasoning#gecerli-cıkarım-kuralları) yapılır. İki kural öne çıkar:

| Kural | Biçim | Örnek |
| --- | --- | --- |
| **Modus ponens** (öncülü doğrulama) | `P → Q` ve `P` ise `Q` | Alarm çalarsa Ayşe uyanır. Alarm çaldı. O halde Ayşe uyandı. |
| **Modus tollens** (sonucu yanlışlama) | `P → Q` ve `¬Q` ise `¬P` | Alarm çalarsa Ayşe uyanır. Ayşe uyanmadı. O halde alarm çalmadı. |

Adlar Latincedir. *Modus ponens* "öne süren yol", *modus tollens* "ortadan kaldıran yol" anlamına gelir. İlki koşulun öncülünü doğrulayıp sonucunu elde eder. İkincisi sonucun yanlış olduğunu görüp öncülü ortadan kaldırır.

Modus tollens özellikle bilimde önemlidir. "Teorim doğruysa deneyde şunu görmeliyim. Görmedim. O halde teorim yanlış." Bu, bir teoriyi çürütmenin mantıksal biçimidir.

### Python ile bir modus ponens denetleyicisi

Modus ponens'i bir fonksiyon olarak yazalım. Kuralı `(öncül, sonuç)` çifti olarak, olguyu da bir metin olarak veriyoruz. Fonksiyon, olgu kuralın öncülüyle aynıysa sonucu döndürür. Değilse hiçbir şey çıkmadığını söylemek için `None` döndürür:

```python
def modus_ponens(kural, olgu):
    oncul, sonuc = kural          # kural: "öncül ise sonuç"
    if olgu == oncul:             # elimizdeki olgu, kuralın öncülü mü?
        return sonuc              # evet: sonucu kesin olarak çıkarırız
    return None                   # hayır: bu kuraldan bir şey çıkmaz

kural = ("Sokrates insandır", "Sokrates ölümlüdür")

print(modus_ponens(kural, "Sokrates insandır"))   # → Sokrates ölümlüdür
print(modus_ponens(kural, "Sokrates ölümlüdür"))  # → None
```

İlk çağrıda olgu, kuralın öncülüdür; fonksiyon sonucu verir. İkinci çağrıda olgu kuralın **sonucudur**. Fonksiyon buradan geriye, "Sokrates insandır"a gitmez. `None` döndürerek [sonucu doğrulama hatasını](./logical-reasoning#iki-yaygın-mantık-hatası) yapmayı reddeder.

Bu fonksiyon, cümlelerin ne anlama geldiğini bilmez. Yalnızca iki metnin aynı olup olmadığına bakar. Tümdengelimin bilgisayara bu kadar uygun olmasının nedeni budur: biçim denetimi, anlamı anlamadan yapılabilir.

### Adım adım kanıt denetleyicisi

Gerçek bir kanıt (**proof**) tek bir adımdan değil, bir adımlar zincirinden oluşur. Her satır ya bir öncüldür ya da önceki satırlardan bir kuralla elde edilmiştir. Bir kanıtı **denetlemek**, her satırın gerekçesinin doğru olup olmadığına tek tek bakmaktır.

Aşağıdaki program bunu yapar. Koşulları `("→", a, b)` biçiminde bir demetle gösteriyoruz; `ise` fonksiyonu bu demeti kurar, `yaz` ise ekrana okunur biçimde yazar. Kanıtın her satırı bir `(ifade, gerekçe)` çiftidir. Gerekçe ya `"öncül"` metnidir ya da `("MP", i, j)` demetidir. İkincisi "bu satır, i. satırdaki olgu ile j. satırdaki koşula modus ponens uygulanarak elde edildi" demektir:

```python
def ise(a, b):
    return ("→", a, b)

def yaz(ifade):
    if isinstance(ifade, tuple):
        _, a, b = ifade
        return f"{yaz(a)} → {yaz(b)}"
    return ifade

def kaniti_denetle(onculler, kanit):
    satirlar = []                                   # şimdiye kadar kabul edilen satırlar
    for no, (ifade, gerekce) in enumerate(kanit, start=1):
        if gerekce == "öncül":
            gecerli = ifade in onculler             # gerçekten verilmiş bir öncül mü?
            aciklama = "öncül"
        else:
            _, i, j = gerekce
            onceden = i < no and j < no             # yalnızca önceki satırlara dayanabilir
            gecerli = onceden and satirlar[j - 1] == ise(satirlar[i - 1], ifade)
            aciklama = f"MP {i}, {j}"
        isaret = "✓" if gecerli else "✗"
        print(f"{no}. {yaz(ifade):<30} {aciklama:<8} {isaret}")
        if not gecerli:
            return False                            # tek hatalı satır kanıtı bozar
        satirlar.append(ifade)
    return True
```

MP satırında asıl denetim şudur: j. satır, tam olarak "i. satır → bu satır" biçiminde bir koşul mu? Öyleyse modus ponens doğru uygulanmıştır. `enumerate(kanit, start=1)` satırları 1'den başlayarak numaralandırır. `:<30` biçimi, metni 30 karakterlik bir alana sola yaslayarak yazar; böylece sütunlar hizalanır.

Şimdi bu denetleyiciye doğru bir kanıt verelim:

```python
onculler = [
    "alarm çaldı",
    ise("alarm çaldı", "Ayşe uyandı"),
    ise("Ayşe uyandı", "çay demlendi"),
]

dogru_kanit = [
    ("alarm çaldı", "öncül"),
    (ise("alarm çaldı", "Ayşe uyandı"), "öncül"),
    ("Ayşe uyandı", ("MP", 1, 2)),
    (ise("Ayşe uyandı", "çay demlendi"), "öncül"),
    ("çay demlendi", ("MP", 3, 4)),
]
print(kaniti_denetle(onculler, dogru_kanit))
# → 1. alarm çaldı                    öncül    ✓
# → 2. alarm çaldı → Ayşe uyandı      öncül    ✓
# → 3. Ayşe uyandı                    MP 1, 2  ✓
# → 4. Ayşe uyandı → çay demlendi     öncül    ✓
# → 5. çay demlendi                   MP 3, 4  ✓
# → True
```

Üçüncü satır, birinci satırdaki olguya ikinci satırdaki koşulu uygular. Beşinci satır da aynı işi üçüncü ve dördüncü satırla yapar. Her adım kurala uyduğu için kanıt kabul edilir. İki modus ponens adımı art arda gelince "alarm çaldı" olgusundan "çay demlendi" sonucuna varılır.

<AiDeductionProofDiagram />

Şimdi de sonucu doğrulama hatasını yapan bir "kanıt" deneyelim. Çayın demlendiğini biliyoruz ve buradan Ayşe'nin uyandığını çıkarmaya çalışıyoruz:

```python
onculler = [
    "çay demlendi",
    ise("Ayşe uyandı", "çay demlendi"),
]

hatali_kanit = [
    ("çay demlendi", "öncül"),
    (ise("Ayşe uyandı", "çay demlendi"), "öncül"),
    ("Ayşe uyandı", ("MP", 1, 2)),
]
print(kaniti_denetle(onculler, hatali_kanit))
# → 1. çay demlendi                   öncül    ✓
# → 2. Ayşe uyandı → çay demlendi     öncül    ✓
# → 3. Ayşe uyandı                    MP 1, 2  ✗
# → False
```

Denetleyici üçüncü satırı reddeder. Modus ponens için ikinci satırın "çay demlendi → Ayşe uyandı" olması gerekirdi. Oysa koşul ters yöndedir. Belki çayı Ayşe değil, annesi demlemiştir. Denetleyici bu ihtimali bilmez ama biçimin yanlış olduğunu görür.

::: tip Akılda tutun
Bir kanıtı denetlemek, onu bulmaktan çok daha kolaydır. Denetleyici yalnızca her satırın bir kurala uyup uymadığına bakar; doğru adımları bulmak ise arama gerektirir.
:::

## Monotonluk: yeni bilgi eski sonuçları silmez

Tümdengelimin önemli bir özelliği daha vardır: **monotonluk** (**monotonicity**). Bilgi tabanına yeni öncüller eklediğinizde daha önce çıkardığınız sonuçlar geçerliliğini korur. Bildikleriniz yalnızca artar, hiç azalmaz.

Bu özellik hem bir güç hem de bir zayıflıktır. Aşağıdaki program, verilen olgulardan modus ponens ile çıkarılabilecek bütün sonuçları bulur. Kurallardan birinin öncülü bilinenler arasındaysa ve sonucu henüz bilinmiyorsa, sonucu ekler. Yeni bir şey eklenmeyene kadar bunu tekrarlar. Bu yönteme ileri zincirleme (**forward chaining**) denir ve [çıkarım motorları](./inference-engines) sayfasında ayrıntılı anlatılır:

```python
def tum_sonuclar(kurallar, olgular):
    bilinenler = set(olgular)
    degisti = True
    while degisti:                        # yeni bir şey eklendiği sürece dön
        degisti = False
        for oncul, sonuc in kurallar:
            if oncul in bilinenler and sonuc not in bilinenler:
                bilinenler.add(sonuc)     # modus ponens: öncül biliniyorsa sonucu ekle
                degisti = True
    return bilinenler

kurallar = [
    ("Tweety kuştur", "Tweety uçar"),
    ("Tweety penguendir", "Tweety uçamaz"),
]

eski = tum_sonuclar(kurallar, {"Tweety kuştur"})
yeni = tum_sonuclar(kurallar, {"Tweety kuştur", "Tweety penguendir"})

print(sorted(eski))   # → ['Tweety kuştur', 'Tweety uçar']
print(sorted(yeni))   # → ['Tweety kuştur', 'Tweety penguendir', 'Tweety uçamaz', 'Tweety uçar']
print(eski <= yeni)   # → True
```

`eski <= yeni`, iki küme için "eskinin her elemanı yeninin de içinde mi?" sorusudur. Cevap `True`'dur: yeni olgu eklenince hiçbir eski sonuç kaybolmadı. Monotonluk budur.

Ama sonuca dikkatle bakın. Yeni küme hem "Tweety uçar" hem de "Tweety uçamaz" içeriyor. Tweety'nin bir penguen olduğunu öğrendik, ama sistem "Tweety uçar" sonucunu geri alamadı. Çünkü "bütün kuşlar uçar" kuralı bir istisna tanımaz.

::: warning İstisnalı kurallar tümdengelimi zorlar
Gerçek dünyadaki kuralların çoğu "genellikle" doğrudur: kuşlar genellikle uçar, ilaçlar genellikle işe yarar, trenler genellikle zamanında kalkar. Saf tümdengelim bu "genellikle"yi ifade edemez. Bir kuralı kesin olarak yazarsanız, istisnayla karşılaşınca sisteminiz çelişkiye düşer. Yapay zekada bu sorun için **monoton olmayan akıl yürütme** (**non-monotonic reasoning**) yöntemleri geliştirildi. Bu yöntemler yeni bilgi gelince eski bir sonucu geri almaya izin verir. [Tümevarım](./inductive-reasoning) ve [abdüksiyon](./abductive-reasoning) da monoton değildir.
:::

::: tip Akılda tutun
Tümdengelim monotondur: yeni öncül eski sonucu silmez. Bu güvenilirlik sağlar, ama istisnalarla dolu dünyada çelişkilere yol açabilir.
:::

## Tümdengelim yeni bilgi üretir mi?

Tümdengelimin sonucu, bir anlamda öncüllerin içinde zaten vardır. "Bütün insanlar ölümlüdür" ve "Sokrates insandır" dediğinizde, "Sokrates ölümlüdür" bilgisini zaten söylemiş olursunuz; tümdengelim bunu yalnızca açığa çıkarır. Felsefeciler bu yüzden tümdengelime **bilgiyi genişletmeyen** (**non-ampliative**) çıkarım der.

Bu, tümdengelimin işe yaramadığı anlamına gelmez. Öncüllerde "gizli" olan bir bilgi, insanın aklına hiç gelmeyecek kadar derinde olabilir. Matematikteki her teorem, birkaç aksiyomun içinde gizlidir. Ama onu açığa çıkarmak bazen yüzyıllar sürer. Bir bilgisayar için de durum aynıdır: sonucun öncüllerden çıktığını bilmek kolaydır, ona giden adımları **bulmak** zordur.

Tümevarım ve abdüksiyon ise **bilgiyi genişletir** (**ampliative**). Öncüllerde bulunmayan yeni bir şey önerirler: genel bir kural ya da gözlenmemiş bir neden. Bunun bedeli kesinliğin kaybıdır.

::: tip Akılda tutun
Tümdengelim öncüllerde gizli olanı açığa çıkarır; yeni bir şey eklemez. Kesinliğin bedeli budur.
:::

## Yapay zekada tümdengelim

Tümdengelim, yapay zekanın ilk yıllarından beri kullanılır. Kesin ve denetlenebilir sonuç gereken her yerde karşınıza çıkar.

### Teorem ispatlayıcılar

**Teorem ispatlayıcı** (**theorem prover**), verilen öncüllerden bir sonucun kanıtını otomatik olarak arayan programdır. Bu alanın adı otomatik teorem ispatıdır (**automated theorem proving**).

- **Logic Theorist (1956).** Allen Newell, Herbert A. Simon ve Cliff Shaw tarafından yazıldı. Whitehead ve Russell'ın *Principia Mathematica* adlı eserinin ikinci bölümündeki ilk 52 teoremden 38'ini kanıtladı. Teorem 2.85 için kitaptakinden daha zarif bir kanıt buldu. Çoğu zaman ilk yapay zeka programı olarak anılır.
- **Robbins problemi (1996).** Matematikçi Herbert Robbins'in 1930'larda sorduğu bir cebir sorusu onlarca yıl çözülemedi. William McCune, Argonne Ulusal Laboratuvarı'nda geliştirdiği EQP adlı teorem ispatlayıcıyla 1996'da kanıtı buldu. Program yaklaşık sekiz gün çalıştı. McCune kanıtı 1997'de yayımladı.
- **Bugün.** Vampire ve E gibi otomatik ispatlayıcılar ile Isabelle, Coq (yeni adıyla Rocq) ve Lean gibi **kanıt yardımcıları** (**proof assistants**) kullanılıyor. Kanıt yardımcılarında kanıtın ana hatlarını insan kurar, program her adımı denetler. Yukarıdaki kanıt denetleyicisi bu fikrin çok küçük bir örneğidir.

### Donanım ve yazılım doğrulaması

Intel'in Pentium işlemcisinde 1994'te bulunan bölme hatası (**FDIV bug**), bazı bölme işlemlerinde yanlış sonuç veriyordu. Bu olaydan sonra AMD, Intel ve başka şirketler, işlemcilerin bölme gibi işlemleri doğru yaptığını otomatik teorem ispatıyla doğrulamaya başladı. Bugün işlemci tasarımında, uçak yazılımlarında ve kripto protokollerinde **biçimsel doğrulama** (**formal verification**) yaygındır. Amaç, "denedik, çalışıyor" yerine "kanıtladık, her durumda çalışır" diyebilmektir.

### Kural tabanlı sistemler ve uzman sistemler

[Kural tabanlı sistemler](./rule-based-systems) ve [uzman sistemler](./expert-systems), "eğer ... ise ..." kurallarından oluşan bilgi tabanlarını kullanır. [Çıkarım motoru](./inference-engines), olgulara modus ponens uygulayarak yeni sonuçlar çıkarır. Bir sigorta şirketinin başvuru kuralları, bir bankanın kredi kuralları ya da bir oyundaki yapay rakibin davranışları bu biçimde yazılabilir.

### Mantık programlama

Prolog gibi **mantık programlama** (**logic programming**) dillerinde program, olgular ve kurallardan oluşan bir bilgi tabanıdır. Programı çalıştırmak, bir sorgunun bu bilgi tabanından çıkıp çıkmadığını sormaktır. Dil, cevabı tümdengelimle arar.

::: danger Kusursuz mantık, yanlış kurala karşı korumaz
Bir kural tabanlı sistem, bir kredi başvurusunu "geçerli" bir çıkarımla reddedebilir. Ama kurallardan biri hatalıysa ya da belirli bir grubu haksız biçimde dışlıyorsa, sistem bu haksızlığı kusursuz bir mantıkla ve her başvuruda tekrarlar. Üstelik sonuç "mantıksal" göründüğü için sorgulanması zorlaşır. Kural tabanlarının kimin tarafından, hangi verilere dayanarak yazıldığı denetlenmeli; etkilenen kişilere kararın gerekçesi açıklanabilmelidir. Bu konu [sorumlu yapay zeka](./responsible-ai) ve [açıklanabilir yapay zeka](./explainable-ai) sayfalarında ele alınır.
:::

::: tip Akılda tutun
Yapay zekada tümdengelim, kesinlik gereken yerlerde kullanılır: kanıt bulmak, kanıt denetlemek, devre ve yazılım doğrulamak, kurallardan karar çıkarmak.
:::

## Tümdengelimin sınırları

Tümdengelim güçlüdür ama tek başına bir yapay zekayı akıllı yapmaz. Üç temel sınırı vardır.

**1. Sonuç, öncüllerden daha güvenilir olamaz.** Bilgi tabanındaki bir kural yanlışsa, ondan çıkan bütün sonuçlar şüphelidir. Bilgisayar bilimindeki eski deyiş burada da geçerlidir: çöp girerse çöp çıkar (**garbage in, garbage out**).

**2. Belirsizliği ifade edemez.** Gerçek dünyada çoğu bilgi kesin değildir. Bir hastanın ateşi varsa grip olması **olasıdır**, kesin değildir. Saf tümdengelim "olası" diye bir şey bilmez. Bu tür bilgiyle çalışmak için olasılık kullanan yöntemler gerekir. Bunlara [istatistiksel yapay zeka](./statistical-ai) ve [karar verme](./decision-making) sayfalarında değinilir.

**3. Kanıt bulmak zor olabilir.** Bir sonucun öncüllerden çıktığından emin olmak için doğru kural adımlarını bulmanız gerekir. Her adımda birçok kural uygulanabilir. Bu da sonsuz gibi görünen bir olasılıklar ağacı oluşturur. Kanıt bulmak aslında bir arama problemidir. Bu yüzden teorem ispatlayıcılar [arama algoritmalarından](./search-algorithms) yoğun biçimde yararlanır.

::: warning "Tümdengelim" sözcüğü günlük dilde başka anlamda kullanılır
Sherlock Holmes'un ünlü "tümdengelimleri" çoğu zaman tümdengelim değildir. Holmes, Watson'la ilk tanıştığında onun bronzluğuna, asker duruşuna ve yaralı koluna bakıp Afganistan'dan döndüğünü söylediğinde, gözlemleri en iyi açıklayan nedeni tahmin eder. Bu sonuç kesin değildir; yanlış çıkabilir. Mantıkta bu düşüncenin adı [abdüksiyondur](./abductive-reasoning).
:::

## Tümevarım ve abdüksiyonla karşılaştırma

Akıl yürütmenin üç temel türünü aynı örnekle karşılaştıralım. Felsefeci Charles Sanders Peirce, 1878'de yayımladığı "Deduction, Induction, and Hypothesis" adlı yazısında bir torba fasulye örneği kullandı. Üç cümle vardır:

- **Kural:** Bu torbadaki bütün fasulyeler beyazdır.
- **Vaka:** Bu fasulyeler bu torbadan alındı.
- **Sonuç:** Bu fasulyeler beyazdır.

Hangi ikisini bilip hangisini çıkardığınıza göre üç farklı akıl yürütme elde edersiniz:

<AiReasoningTypesDiagram />

| | Tümdengelim | Tümevarım | Abdüksiyon |
| --- | --- | --- | --- |
| Bilinenler | Kural ve vaka | Vaka ve sonuç | Kural ve sonuç |
| Çıkarılan | Sonuç | Kural | Vaka |
| Yönü | Genel kuraldan tek tek durumlara | Örneklerden genel kurala | Gözlemden nedene |
| Sonucun güvenilirliği | Öncüller doğruysa **kesin** | **Olası**; yeni örnek çürütebilir | **Olası**; başka açıklama olabilir |
| Yeni bilgi ekler mi? | Hayır | Evet: genel bir kural | Evet: bir neden |
| Monoton mu? | Evet | Hayır | Hayır |
| Yapay zekada | Teorem ispatlayıcılar, kural tabanlı sistemler | Makine öğrenmesi | Teşhis, hata ayıklama |

Üç tür çoğu zaman birlikte çalışır. Bir doktor belirtilere bakıp olası bir hastalık düşünür (abdüksiyon). O hastalık doğruysa hangi test sonucunun çıkması gerektiğini hesaplar (tümdengelim). Binlerce hastadan öğrenilmiş istatistiklere de güvenir (tümevarım). Bir yapay zeka sistemi de bu üç türü bir arada kullanabilir.

::: tip Akılda tutun
Tümdengelim kesindir ama yeni bilgi eklemez. Tümevarım ve abdüksiyon yeni bilgi ekler ama kesin değildir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tümdengelim | Deduction | Öncüller doğruysa sonucun kesinlikle doğru olduğu çıkarım. |
| Öncül | Premise | Bir çıkarımda doğru kabul edilen cümle. |
| Sonuç | Conclusion | Öncüllerden çıkarılan cümle. |
| Geçerli | Valid | Öncüller doğruysa sonucun yanlış olamadığı biçim. |
| Sağlam | Sound | Geçerli ve öncülleri gerçekten doğru olan çıkarım. |
| Kıyas | Syllogism | İki öncül ve bir sonuçtan oluşan Aristotelesçi çıkarım kalıbı. |
| Euler daireleri | Euler diagrams | Kavramları iç içe dairelerle gösteren çizim. |
| Modus ponens | Modus ponens | `P → Q` ve `P`'den `Q`'yu çıkarma. |
| Modus tollens | Modus tollens | `P → Q` ve `¬Q`'dan `¬P`'yi çıkarma. |
| Kanıt | Proof | Her satırı bir öncül ya da kural uygulaması olan adımlar dizisi. |
| Monotonluk | Monotonicity | Yeni öncül eklemenin eski sonuçları geçersiz kılmaması. |
| Monoton olmayan akıl yürütme | Non-monotonic reasoning | Yeni bilgiyle eski sonucun geri alınabildiği akıl yürütme. |
| Bilgiyi genişletmeyen | Non-ampliative | Sonucun öncüllerde zaten bulunduğu çıkarım. |
| Teorem ispatlayıcı | Theorem prover | Kanıtları otomatik olarak arayan program. |
| Kanıt yardımcısı | Proof assistant | İnsanın kurduğu kanıtı adım adım denetleyen program. |
| Biçimsel doğrulama | Formal verification | Bir sistemin doğru çalıştığını matematiksel olarak kanıtlama. |
| Mantık programlama | Logic programming | Programın olgu ve kurallardan oluştuğu programlama biçimi. |

## Özet

::: tip Özet
- Tümdengelimde öncüller doğruysa sonuç kesinlikle doğrudur. Ölçüt yön değil, zorunluluktur.
- Geçerlilik yalnızca biçime bakar. Sağlamlık için öncüllerin de gerçekten doğru olması gerekir.
- Aristoteles kıyası inceledi: "Bütün insanlar ölümlüdür; Sokrates insandır; o halde Sokrates ölümlüdür."
- Modus ponens (`P → Q`, `P` ⊢ `Q`) ve modus tollens (`P → Q`, `¬Q` ⊢ `¬P`) temel kurallardır.
- Kanıt denetlemek kolaydır, her satırın bir kurala uyup uymadığına bakılır. Kanıt bulmak ise arama gerektirir.
- Tümdengelim monotondur: yeni bilgi eski sonucu silmez. Bu yüzden istisnalı kurallarla çelişkiye düşebilir.
- Tümdengelim yeni bilgi eklemez; öncüllerde gizli olanı açığa çıkarır.
- Yapay zekada teorem ispatlayıcılar (Logic Theorist 1956, EQP 1996), biçimsel doğrulama, kural tabanlı sistemler ve mantık programlama tümdengelim kullanır.
- Tümevarım ve abdüksiyon olası sonuç verir ama yeni bilgi ekler.
:::

## Kaynaklar

- [Wikipedia: Deductive reasoning](https://en.wikipedia.org/wiki/Deductive_reasoning)
- [Wikipedia: Modus ponens](https://en.wikipedia.org/wiki/Modus_ponens)
- [Stanford Encyclopedia of Philosophy: Aristotle's Logic](https://plato.stanford.edu/entries/aristotle-logic/)
- [Wikipedia: Automated theorem proving](https://en.wikipedia.org/wiki/Automated_theorem_proving)
- [Wikipedia: Logic Theorist](https://en.wikipedia.org/wiki/Logic_Theorist)
- [Wikipedia: Robbins algebra](https://en.wikipedia.org/wiki/Robbins_algebra)
