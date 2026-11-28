---
title: Önceden eğitilmiş modeller (Pretrained Models)
description: Önceden eğitilmiş modelin tanımı, transfer öğrenme fikri ve ULMFiT, BERT ve GPT-3 ile gelişimi, Python'da sıfırdan eğitim ile hazır modelden başlamanın karşılaştırılması, Llama 3.1 GPU saatleriyle maliyet hesabı, hazır modellerin bulunduğu yerler ve model kartının okunması, doğru modeli seçme ölçütleri, lisans ve güvenilmeyen ağırlık dosyası riskleri.
---

# Önceden eğitilmiş modeller (Pretrained Models)

Hukuk Türkçesini öğrenmek isteyen bir yetişkin, okuma yazmayı yeniden öğrenmez. Zaten bildiği Türkçenin üzerine birkaç yüz terim ve kalıp ekler. Makine öğrenmesinde de aynı fikir geçerlidir: dili çok büyük bir veriyle bir kez öğrenmiş bir modeli alıp küçük bir veriyle kendi işinize uydurabilirsiniz. Bu sayfada önceden eğitilmiş (**pretrained**) bir modelden başlamanın neden neredeyse her zaman doğru seçim olduğunu, bunun ne kadar tasarruf sağladığını ve hazır bir modeli seçerken nelere dikkat etmeniz gerektiğini göreceksiniz.

::: info Bu konuda
- Önceden eğitilmiş model nedir, sıfırdan eğitimden farkı nedir?
- Transfer öğrenme fikri ve ULMFiT, BERT, GPT-3 ile gelişimi
- Python'da sıfırdan eğitim ile hazır modelden başlamanın karşılaştırılması
- Maliyet hesabı: Llama 3.1'in GPU saatleri ile bir ince ayarın karşılaştırılması
- Hazır modeller nerede bulunur, model kartı nasıl okunur?
- Doğru modeli seçmek: boyut, dil, taban mı talimatlı mı, lisans
- Lisans riski ve güvenilmeyen ağırlık dosyaları
:::

## Önceden eğitilmiş model nedir?

**Önceden eğitilmiş model** (**pretrained model**), parametreleri büyük ve genel bir veri üzerinde zaten eğitilmiş, sonra başkalarının yeniden kullanması için paylaşılmış modeldir. "Önceden" sözcüğü, sizin yapacağınız işten **önce** yapılmış eğitimi anlatır.

Karşıtı **sıfırdan eğitimdir** (**training from scratch**). Hugging Face'in LLM kursu bu farkı şöyle anlatır: sıfırdan eğitimde ağırlıklar rastgele başlatılır ve eğitim hiçbir ön bilgi olmadan başlar. Model, rastgele sayılardan oluşan bir parametre yığınıdır; "ev" ile "konut"un benzer olduğunu, Türkçede fiilin genellikle sona geldiğini, "İstanbul"un bir şehir olduğunu bilmez. Bunların hepsini sizin verinizden öğrenmek zorundadır.

Önceden eğitilmiş bir modelden başladığınızda ise bu bilgiler parametrelerde zaten vardır. Sizin işiniz, modele yalnızca yeni görevin özel yanlarını öğretmektir. Bu ek eğitime **ince ayar** (**fine-tuning**) denir.

Bu bölümdeki her LLM, bu anlamda önceden eğitilmiş bir modeldir. Bir LLM'i "pretrained" diye anan bir model kartı genellikle şunu söyler: bu model ön eğitimi tamamlamış ve sizin uyarlamanız için hazırdır. Ön eğitimin kendisi [Ön eğitim](./pretraining) konusunda anlatılıyor.

::: tip Akılda tutun
Önceden eğitilmiş model, genel bilgiyi zaten öğrenmiş bir başlangıç noktasıdır. Sıfırdan eğitim her şeyi sizin verinizden öğrenmeye çalışır; hazır modelden başlamak ise yalnızca farkı öğretir.
:::

## Transfer öğrenme

Bir görevde öğrenilen bilginin başka bir göreve taşınmasına **transfer öğrenme** (**transfer learning**) denir. Hugging Face kursu adın nereden geldiğini de söyler: ön eğitimde kazanılan bilgi yeni göreve "aktarılır" (**transferred**).

<LlmTransferLearningDiagram />

Bu fikir dil modellerinden önce görüntü işlemede yaygınlaşmıştı. Doğal dil işlemede ise üç adımda yerleşti:

| Yıl | Çalışma | Ne gösterdi? |
| --- | --- | --- |
| 2018 | ULMFiT (Howard ve Ruder) | Önceden eğitilmiş bir dil modeli, altı metin sınıflandırma görevinde hatayı çoğu veri kümesinde %18–24 azalttı. Yalnızca 100 etiketli örnekle, 100 kat fazla veriyle sıfırdan eğitilmiş bir modelin başarısına ulaştı. |
| 2018 | BERT (Devlin ve arkadaşları) | Önceden eğitilmiş model, üzerine tek bir çıktı katmanı eklenerek ince ayarla on bir farklı görevde o günün en iyi sonuçlarını aldı. |
| 2020 | GPT-3 (Brown ve arkadaşları) | 175 milyar parametreli model, hiç ince ayar yapılmadan, yalnızca prompt'taki örneklerle pek çok görevi yapabildi. |

Tablodaki çizgiyi izleyin. ULMFiT ve BERT'te ön eğitim bir başlangıçtı, her görev için yine de ince ayar gerekiyordu. GPT-3 ile model o kadar büyüdü ki bazı görevlerde ince ayara bile gerek kalmadı. Bu son adım [Bağlam içi öğrenme](./in-context-learning) konusunun, BERT'in kendisi de [BERT mimarisi](./bert-architecture) konusunun konusudur.

## Python'da küçük bir deney

Transfer öğrenmenin neden işe yaradığını küçük bir deneyle görelim. Görev, ürün yorumlarının olumlu mu olumsuz mu olduğunu bulmak. Elimizde yalnızca beş etiketli eğitim örneği var.

Gerçek bir dil modeli yerine çok basit bir "model" kullanıyoruz: her kelimeye bir puan veren bir sözlük. Cümlenin puanı, kelimelerinin puanlarının toplamıdır; toplam pozitifse "olumlu", negatifse "olumsuz" deriz. `onceden_ogrenilen` sözlüğü, bu modelin milyonlarca yorum üzerinde önceden eğitildiğini **varsaydığımız** puanları içerir. Bütün sayılar örnek amaçlı uydurulmuştur.

```python
onceden_ogrenilen = {
    "harika": 0.9, "mükemmel": 0.95, "güzel": 0.7, "kaliteli": 0.8, "hızlı": 0.4,
    "berbat": -0.9, "rezalet": -0.95, "kötü": -0.7, "bozuk": -0.8, "yavaş": -0.5,
    "uzun": 0.0,
}

egitim = [                       # elimizdeki 5 etiketli örnek
    ("ürün harika", +1),
    ("kargo berbat", -1),
    ("çok güzel", +1),
    ("tamamen kötü", -1),
    ("pil uzun gidiyor", +1),
]

test = [                         # modelin hiç görmediği 5 yorum
    ("paket mükemmel", +1),
    ("ekran bozuk", -1),
    ("servis rezalet", -1),
    ("teslimat hızlı", +1),
    ("şarj uzun dayanıyor", +1),
]

def egit(baslangic, adim=0.1):
    puanlar = dict(baslangic)    # başlangıç puanlarının kopyası
    for cumle, etiket in egitim:
        for kelime in cumle.split():
            puanlar[kelime] = puanlar.get(kelime, 0.0) + adim * etiket
    return puanlar

def tahmin(puanlar, cumle):
    toplam = sum(puanlar.get(k, 0.0) for k in cumle.split())
    if toplam > 0:
        return +1
    if toplam < 0:
        return -1
    return 0                     # karar verilemedi

def dogruluk(puanlar):
    dogru = sum(tahmin(puanlar, c) == e for c, e in test)
    return f"{dogru}/{len(test)}"

sifirdan = egit({})
hazirdan = egit(onceden_ogrenilen)

print("Sıfırdan:", dogruluk(sifirdan))
print("Hazır modelden:", dogruluk(hazirdan))
print("uzun:", round(sifirdan["uzun"], 2), round(hazirdan["uzun"], 2))
```

```text
Sıfırdan: 1/5
Hazır modelden: 5/5
uzun: 0.1 0.1
```

`egit` fonksiyonu, iki modeli de **aynı** beş örnekle ve aynı yöntemle eğitiyor: olumlu bir örnekteki her kelimenin puanını 0,1 artırıyor, olumsuz bir örnektekini 0,1 azaltıyor. Tek fark başlangıç noktası. `sifirdan` boş bir sözlükle, yani hiçbir bilgiyle başlıyor. `hazirdan` ise önceden öğrenilmiş puanlarla başlıyor.

Sonuçlara bakalım:

- **Sıfırdan eğitilen model** test yorumlarının yalnızca birini bildi. "mükemmel", "bozuk", "rezalet" ve "hızlı" kelimelerini eğitimde hiç görmediği için puanları sıfır kaldı ve karar veremedi. Bildiği tek yorum, eğitimde gördüğü "uzun" kelimesini içeren şarj yorumuydu.
- **Hazır modelden başlayan model** beş yorumun beşini de bildi. Eğitimde hiç görmediği kelimelerin anlamını ön eğitimden getirdi.
- **Son satır** ince ayarın neden hala gerekli olduğunu gösteriyor. "uzun" kelimesi genel metinlerde olumlu ya da olumsuz değildi; ön eğitim ona 0 puan vermişti. Ama pil yorumlarında "uzun" iyi bir şeydir. İnce ayar, bu göreve özel bilgiyi modele ekledi.

Gerçek LLM'lerde "puan sözlüğü" yerine milyarlarca parametre vardır, ama ilke aynıdır: ön eğitim genel bilgiyi, ince ayar göreve özgü farkı verir.

::: tip Akılda tutun
Hazır model, sizin verinizde hiç geçmeyen kelimeleri ve kalıpları da tanır. Bu yüzden az veriyle bile iyi sonuç verir. İnce ayar ise göreve özgü bilgiyi, örneğin bir kelimenin sizin alanınızdaki anlamını, ekler.
:::

## Maliyet: neden herkes sıfırdan eğitmez?

Transfer öğrenmenin ikinci getirisi maliyettir. Hugging Face kursunun deyişiyle, ince ayar zaman, veri, para ve çevre açısından daha düşük maliyetlidir; modelleri paylaşmak da topluluğun toplam hesaplama maliyetini ve karbon ayak izini azaltır.

Farkın büyüklüğünü somut sayılarla görelim. Meta'nın Llama 3.1 model kartı, her model boyutunun ön eğitimi için harcanan GPU saatini veriyor. Stanford'un Mart 2023'te yayımladığı Alpaca modeli ise LLaMA 7B üzerinde 8 adet A100 GPU'da yaklaşık 3 saatlik bir ince ayarla eğitilmişti. Aşağıdaki kod bu sayıları bir saat ücretiyle çarpıyor. Ücret bizim **varsayımımızdır** (GPU saati 2 dolar); gerçek fiyatlar sağlayıcıya, GPU türüne ve döneme göre çok değişir.

```python
saat_ucreti = 2.0                       # varsayım: GPU saati 2 dolar

on_egitim_saatleri = {                  # Llama 3.1 model kartı, H100 GPU saati
    "Llama 3.1 8B": 1_460_000,
    "Llama 3.1 70B": 7_000_000,
    "Llama 3.1 405B": 30_840_000,
}
ince_ayar_saati = 3 * 8                 # Alpaca: 8 GPU'da yaklaşık 3 saat

def tamsayi(x):
    return f"{x:,.0f}".replace(",", ".")

for model, saat in on_egitim_saatleri.items():
    milyon_dolar = saat * saat_ucreti / 1_000_000
    ondalik = f"{milyon_dolar:.1f}".replace(".", ",")
    print(f"{model}: {tamsayi(saat)} GPU saati ≈ {ondalik} milyon $")

print(f"Alpaca ince ayarı: {ince_ayar_saati} GPU saati ≈ {tamsayi(ince_ayar_saati * saat_ucreti)} $")
oran = on_egitim_saatleri["Llama 3.1 8B"] / ince_ayar_saati
print(f"8B ön eğitimi, bu ince ayarın yaklaşık {tamsayi(oran)} katı")
```

```text
Llama 3.1 8B: 1.460.000 GPU saati ≈ 2,9 milyon $
Llama 3.1 70B: 7.000.000 GPU saati ≈ 14,0 milyon $
Llama 3.1 405B: 30.840.000 GPU saati ≈ 61,7 milyon $
Alpaca ince ayarı: 24 GPU saati ≈ 48 $
8B ön eğitimi, bu ince ayarın yaklaşık 60.833 katı
```

`1_460_000` Python'da 1460000 sayısının okunaklı yazılışıdır; alt çizgiler yok sayılır. `tamsayi` fonksiyonu, sayıları Türkçedeki gibi nokta ile ayrılmış binliklerle yazmak için İngilizce virgülleri noktaya çeviriyor.

Bu karşılaştırma kesin değil, büyüklük sırası verir. İki model farklı GPU türlerinde eğitildi (H100 ve A100), fiyat bizim varsayımımız ve ön eğitim hesabına deneme çalıştırmaları, mühendislik emeği ve veri hazırlığı dahil değil. Yine de mesaj açıktır: ön eğitim milyonlarca dolarlık, ince ayar ise yüzlerce dolarlık bir iştir. Alpaca'yı yayımlayanlar da veri üretimi dahil toplam maliyetin 600 doların altında kaldığını belirtmişti.

::: tip Akılda tutun
Ön eğitim, binlerce kez daha pahalı olan kısımdır ve bir kez yapılır. Kendi işiniz için yapmanız gereken, çoğu zaman yalnızca küçük bir ince ayar ya da iyi bir prompt'tur.
:::

## Hazır modeller nerede bulunur?

Açık ağırlıklı modellerin en büyük deposu **Hugging Face Hub**'dır. Model aileleri burada sürüm sürüm paylaşılır ve her modelin bir **model kartı** (**model card**) vardır. Model kartı, modelin kimlik belgesidir. Okurken şu sorulara cevap arayın:

| Soru | Model kartında nerede? | Örnek (Llama 3.1, Temmuz 2024) |
| --- | --- | --- |
| Kaç parametreli? | Model adı ve ayrıntılar tablosu | 8B, 70B, 405B |
| Taban mı, talimatlı mı? | Model adı ("Instruct", "Base") ve açıklama | Her boyutun "pretrained" ve "instruction tuned" sürümü var |
| Ne kadar veriyle eğitildi, bilgisi ne zamana kadar? | Eğitim verisi bölümü | Yaklaşık 15 trilyon token, Aralık 2023 |
| Bağlam uzunluğu ne? | Ayrıntılar tablosu | 128K token |
| Hangi dilleri destekliyor? | Kullanım amacı bölümü | İngilizce, Almanca, Fransızca, İtalyanca, Portekizce, Hintçe, İspanyolca, Tayca |
| Lisansı ne? | Lisans satırı | Llama 3.1 Community License (özel bir ticari lisans) |

Model adlarında sık görülen ekler de bir şey anlatır. "Base" ya da hiçbir ek olmaması genellikle taban modeli, "Instruct" ya da "Chat" talimatla ayarlanmış sürümü gösterir. Bu türlerin farkı [Taban modeller](./base-models) ve [Talimatla ayarlanmış modeller](./instruction-tuned-models) konularında anlatılıyor. Ağırlık dosyalarının biçimleri ve bellek hesabı [Model ağırlıkları](./model-weights) konusunda.

## Hangi modelden başlamalı?

Doğru başlangıç modelini seçmek, ince ayarın kendisinden daha çok sonucu etkileyebilir. Dört soru sorun.

**1. Modeliniz donanımınıza sığıyor mu?** Her parametre 16 bitlik biçimde 2 bayt tutar. 8 milyar parametreli bir model yalnızca ağırlıklar için yaklaşık 16 GB bellek ister; ince ayar sırasında bunun birkaç katı gerekir. 70 milyar parametreli bir model tek bir tüketici kartına sığmaz.

**2. Model sizin dilinizi biliyor mu?** Model kartındaki dil listesine bakın. Yukarıdaki tabloda görüldüğü gibi Llama 3.1'in resmi olarak desteklediği sekiz dil arasında Türkçe yoktur. Model Türkçe metin de görmüş olabilir, ama Meta bu dilde başarıyı garanti etmiyor. Türkçe bir uygulama için ya Türkçeyi resmi olarak destekleyen bir model seçin ya da adayları kendi Türkçe örneklerinizle sınayın. Bkz. [Çok dilli modeller](./multilingual-models).

**3. Taban mı, talimatlı mı?** Tamamen yeni bir davranış ya da biçim öğretecekseniz taban modelden başlamak daha temiz olabilir. Bir asistanın tonunu ya da belirli bir görevdeki başarısını iyileştirecekseniz talimatla ayarlanmış sürümden başlamak genellikle daha az veri ister.

**4. Lisans kullanımınıza izin veriyor mu?** Bunun önemi aşağıdaki kutuda.

::: warning İnce ayar, eski yetenekleri bozabilir
Bir modeli dar bir görevde uzun süre ince ayar yaparsanız, model daha önce iyi yaptığı işlerde kötüleşebilir. Bu duruma **yıkıcı unutma** (**catastrophic forgetting**) denir. Örneğin yalnızca kısa etiketlerle eğittiğiniz bir model, uzun ve akıcı cevap yazmayı unutabilir. İnce ayardan sonra modeli yalnızca yeni görevde değil, korumak istediğiniz genel yeteneklerde de test edin.
:::

::: danger Lisans riski: "indirilebilir" demek "her işte kullanılabilir" demek değildir
Açık ağırlıklı modellerin lisansları çok farklıdır. Bazıları (Apache 2.0, MIT gibi) ticari kullanıma geniş izin verir. Bazıları ise modele özel lisanslardır ve kullanım koşulları içerir; Llama 3.1'in "Community License"ı bunun bir örneğidir. Alpaca örneği riskin zincirleme olduğunu gösterir: Stanford, modeli yalnızca akademik araştırma için yayımladı ve ticari kullanımı yasakladı. Sebeplerinden ikisi, taban model LLaMA'nın ticari olmayan lisansı ve veri üretiminde kullanılan OpenAI modelinin kullanım koşullarıydı. Bir modeli ürününüzde kullanmadan önce hem modelin hem de ondan türetildiği modelin ve eğitim verisinin lisansını okuyun; gerekiyorsa bir hukukçuya danışın.
:::

::: danger Güvenilmeyen ağırlık dosyası, güvenilmeyen programdır
Bazı model dosyaları Python'un `pickle` biçimiyle saklanır. Hugging Face'in güvenlik belgesine göre bir `pickle` dosyasını yüklemek, dosyanın içine gizlenmiş herhangi bir kodun bilgisayarınızda çalışmasına yol açabilir. Hugging Face, yüklenen dosyaları tarar ama bunun yüzde yüz güvenlik sağlamadığını kendisi de belirtir. Modelleri yalnızca güvendiğiniz kişi ve kuruluşlardan indirin. Mümkünse yalnızca sayıları saklayan ve kod çalıştırmayan `safetensors` biçimindeki dosyaları tercih edin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Önceden eğitilmiş model | Pretrained model | Büyük ve genel bir veriyle eğitilmiş, yeniden kullanım için paylaşılmış model. |
| Sıfırdan eğitim | Training from scratch | Rastgele parametrelerle, hiçbir ön bilgi olmadan başlayan eğitim. |
| Transfer öğrenme | Transfer learning | Bir görevde öğrenilen bilginin başka bir göreve taşınması. |
| İnce ayar | Fine-tuning | Hazır bir modelin göreve özgü küçük bir veriyle ek eğitimi. |
| Model kartı | Model card | Modelin boyutunu, eğitim verisini, dillerini, lisansını ve kullanım amacını anlatan belge. |
| Yıkıcı unutma | Catastrophic forgetting | İnce ayar sonrasında modelin önceki yeteneklerini kaybetmesi. |
| GPU saati | GPU hour | Bir GPU'nun bir saat çalışması; eğitim maliyetinin birimi. |

## Özet

::: tip Özet
- Önceden eğitilmiş model, genel bilgiyi büyük bir veriden zaten öğrenmiş ve yeniden kullanım için paylaşılmış bir modeldir. Sıfırdan eğitimde ise model rastgele parametrelerle başlar.
- Transfer öğrenme, ön eğitimde kazanılan bilgiyi yeni bir göreve taşır. ULMFiT (2018) 100 etiketli örnekle 100 kat fazla veriyle sıfırdan eğitilmiş modele yetişti; BERT (2018) tek bir ek katmanla on bir görevde en iyi sonucu aldı; GPT-3 (2020) bazı görevlerde ince ayarı bile gereksiz kıldı.
- Oyuncak deneyde aynı beş örnekle sıfırdan eğitilen model 1/5, hazır modelden başlayan model 5/5 başarı gösterdi. İnce ayar, göreve özgü anlamları ekledi.
- Ön eğitim milyonlarca dolar, ince ayar çoğu zaman yüzlerce dolar tutar. Bu yüzden çok az kuruluş sıfırdan eğitir.
- Hazır modeli seçerken boyutuna, desteklediği dillere, taban mı talimatlı mı olduğuna ve lisansına bakın. Llama 3.1'in resmi dil listesinde Türkçe yoktur.
- Lisans zinciri ve güvenilmeyen `pickle` dosyaları gerçek risklerdir; `safetensors` biçimini ve güvenilir kaynakları tercih edin.
:::

## Kaynaklar

- [Hugging Face LLM Course: How do Transformers work? (ön eğitim, ince ayar ve transfer öğrenme)](https://huggingface.co/learn/llm-course/chapter1/4)
- [Howard ve Ruder (2018): Universal Language Model Fine-tuning for Text Classification (arXiv)](https://arxiv.org/abs/1801.06146)
- [Devlin ve diğerleri (2018): BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding (arXiv)](https://arxiv.org/abs/1810.04805)
- [Meta: Llama 3.1 model kartı](https://github.com/meta-llama/llama-models/blob/main/models/llama3_1/MODEL_CARD.md)
- [Stanford CRFM (2023): Alpaca: A Strong, Replicable Instruction-Following Model](https://crfm.stanford.edu/2023/03/13/alpaca.html)
- [Hugging Face Hub belgeleri: Pickle Scanning](https://huggingface.co/docs/hub/security-pickle)
