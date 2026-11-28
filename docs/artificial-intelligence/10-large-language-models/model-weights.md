---
title: Model ağırlıkları (Model Weights)
description: Ağırlıkların dosyalarda nasıl durduğu ve tensör kavramı, FP32, FP16, BF16, INT8 ve INT4 biçimleri, ağırlık başına bayt ve bellek hesabı, KV önbelleğinin ek yükü, safetensors biçiminin Python ile yazılıp okunması, pickle tabanlı dosyaların riski, GGUF ve niceleme türleri, kısaca niceleme ve dosya boyutu ile parametre sayısı arasındaki farklar.
---

# Model ağırlıkları (Model Weights)

Bir LLM'i indirdiğinizde elinize geçen şey, gigabaytlarca sayı içeren birkaç dosyadır. Bu sayılar modelin ağırlıklarıdır ve modelin öğrendiği her şey onlarda saklıdır. Bu sayfada ağırlıkların dosyalarda nasıl durduğunu, bir ağırlığın kaç bayt tuttuğunu, bir modelin belleğinize sığıp sığmayacağını nasıl hesaplayacağınızı ve yaygın dosya biçimlerini göreceksiniz. Örneklerde hem küçük bir dosyayı Python ile baştan yazacak, hem de gerçek bir modelin bellek ihtiyacını hesaplayacağız.

::: info Bu konuda
- Ağırlıklar bir dosyada nasıl durur? Tensör, ad ve şekil
- Bir sayı kaç bayt? FP32, FP16, BF16, INT8 ve INT4
- Bellek hesabı: Llama 3.1 8B hangi belleğe sığar?
- Ağırlıkların dışında: KV önbelleği
- safetensors biçimi ve Python ile küçük bir safetensors dosyası
- pickle tabanlı dosyaların riski
- GGUF ve niceleme türleri
- Niceleme: ağırlıkları daha az bitle saklamak
:::

## Ağırlıklar bir dosyada nasıl durur?

Bir modelin parametreleri, yani ağırlıkları, eğitimden sonra dosyalara yazılır. Parametrelerin ne olduğunu ve nasıl sayıldığını [Model parametreleri](./model-parameters) konusunda gördünüz. Burada bu sayıların nasıl saklandığına bakıyoruz.

Ağırlıklar tek tek değil, gruplar halinde saklanır. Her doğrusal katmanın ağırlıkları, her gömme tablosu, her normalizasyon katmanı ayrı bir gruptur. Bu gruplara **tensör** (**tensor**) denir. Tensör, sayıların bir ya da daha çok boyutlu bir tabloya dizilmiş halidir:

- Tek boyutlu tensör bir listedir: `[0.1, -0.2]`. Şekli (**shape**) `[2]`'dir.
- İki boyutlu tensör bir tablodur: 3 satır, 2 sütun. Şekli `[3, 2]`'dir ve 6 sayı içerir.
- Daha çok boyutlu tensörler de olabilir, ama LLM ağırlıklarının çoğu iki boyutludur.

Her tensörün bir **adı** vardır. Ad, tensörün modelin neresinde kullanıldığını söyler, örneğin `model.layers.0.self_attn.q_proj.weight` gibi: "0 numaralı bloğun dikkat kısmındaki Q izdüşümünün ağırlıkları". Çıkarım programı, modeli kurarken her tensörü adına bakarak doğru yere yerleştirir.

Hugging Face'ten indirilen tipik bir model klasöründe şunlar bulunur:

| Dosya | İçerik |
| --- | --- |
| `config.json` | Hiperparametreler: katman sayısı, gizli boyut, sözlük boyutu. Bunları [Model parametreleri](./model-parameters) konusundaki hesapta kullandık. |
| `tokenizer.json` ve benzerleri | Tokenizer'ın sözlüğü ve kuralları ([Tokenizasyon hattı](./tokenization-pipeline)). |
| `model-00001-of-00004.safetensors` gibi dosyalar | Ağırlıkların kendisi. Büyük modellerde dosyalar parçalara bölünür. |
| `model.safetensors.index.json` | Hangi tensörün hangi parça dosyada olduğunu gösteren dizin. |

Dosyaların toplam boyutu neredeyse tamamen ağırlıklardan gelir. Diğer dosyalar birkaç megabaytı geçmez.

## Bir sayı kaç bayt?

Bilgisayar her sayıyı belli sayıda **bit** ile saklar; 8 bit 1 **bayt** eder. Bir ağırlık için kaç bit kullanılacağına modeli kaydeden kişi karar verir. Daha çok bit, daha hassas bir sayı ama daha büyük bir dosya demektir.

Ondalıklı sayılar **kayan nokta** (**floating point**) biçiminde saklanır. Bilimsel gösterime benzer: 6.02 × 10²³ yazarken "6.02" kısmı hassasiyeti, "23" kısmı büyüklüğü belirler. Kayan noktalı bir sayının bitleri üç kısma ayrılır: bir **işaret** biti (artı ya da eksi), sayının büyüklüğünü belirleyen **üs** (**exponent**) bitleri ve hassasiyeti belirleyen **kesir** (**mantissa**) bitleri.

<LlmWeightNumberFormatsDiagram />

| Biçim | Bit | Bayt | Özellik |
| --- | --- | --- | --- |
| FP32 | 32 | 4 | Standart tek duyarlıklı sayı. Eğitimde ana kopya için kullanılır. |
| FP16 | 16 | 2 | Yarım duyarlıklı. Üssü 5 bit olduğu için en büyük değeri 65.504'tür; çok büyük ve çok küçük sayılar taşabilir. |
| BF16 | 16 | 2 | Google Brain'in geliştirdiği "brain float". FP32 ile aynı 8 bitlik üssü kullanır, yani aynı aralığı kapsar, ama kesri yalnızca 7 bittir. |
| INT8 | 8 | 1 | Tamsayı: -128 ile 127 arası. Gerçek değere bir ölçek çarpanıyla dönülür. |
| INT4 | 4 | 0,5 | Tamsayı: yalnızca 16 farklı değer. İki ağırlık bir bayta sığar. |

Hugging Face'teki güncel açık ağırlıklı modellerin çoğu BF16 biçiminde dağıtılır; örneğin Llama 3.2, Phi-3-mini ve SmolLM2'nin ağırlık dosyaları BF16'dır. BF16'nın neden tercih edildiğini görmek için bir FP32 sayısını BF16'ya çevirelim. BF16, FP32'nin ilk 16 bitidir; bu yüzden en basit çevirme yöntemi, son 16 biti silmektir:

```python
import struct

def bf16_yap(sayi):
    bitler = struct.unpack("<I", struct.pack("<f", sayi))[0]  # FP32'nin 32 biti
    kesik = bitler & 0xFFFF0000                               # son 16 biti sıfırla
    return struct.unpack("<f", struct.pack("<I", kesik))[0]

for sayi in [3.14159265, 0.0012345, 65504.0]:
    fp32 = struct.unpack("<f", struct.pack("<f", sayi))[0]
    print(f"{sayi:<12} FP32: {fp32:<14.8g} BF16: {bf16_yap(sayi):.8g}")
```

```text
3.14159265   FP32: 3.1415927      BF16: 3.140625
0.0012345    FP32: 0.0012345      BF16: 0.0012283325
65504.0      FP32: 65504          BF16: 65280
```

`struct` modülü, Python sayılarını bayt dizisine çevirip geri okumayı sağlar. `struct.pack("<f", sayi)` sayıyı 4 baytlık bir FP32 olarak paketler; `struct.unpack("<I", ...)` aynı 4 baytı 32 bitlik bir tamsayı olarak okur. Böylece sayının bitlerini görebiliriz. `& 0xFFFF0000` işlemi ilk 16 biti korur, son 16 biti sıfırlar. Kalan bitler yeniden FP32 olarak okunur.

Sonuçlara bakın: π sayısı 3,1415927'den 3,140625'e iner. Üç basamağa kadar doğrudur. Bu kesme yöntemi sayıyı hep sıfıra doğru yuvarlar; gerçek programlar genellikle en yakın değere yuvarlar, ama hassasiyet kaybı aynı düzeydedir. Bir yapay sinir ağında tek tek ağırlıkların bu kadar kesin olması gerekmez; milyarlarca ağırlığın birlikte davranışı önemlidir. BF16'nın asıl kazancı aralığıdır: FP32 ile aynı üs bitlerini kullandığı için çok küçük ve çok büyük değerler taşmaz. Eğitimde hangi işlemin hangi biçimde yapıldığını [Karma hassasiyetli eğitim](./mixed-precision-training) konusunda bulabilirsiniz.

::: tip Akılda tutun
Bir ağırlığın kaç bayt tuttuğu, onu saklayan biçime bağlıdır: FP32 4, BF16 ve FP16 2, INT8 1, INT4 yarım bayt. BF16, FP32'nin aralığını korur, hassasiyetinden ödün verir.
:::

## Bellek hesabı

Bir modelin ağırlıklarının ne kadar yer tutacağını hesaplamak için tek bir çarpma yeter:

> ağırlık belleği = parametre sayısı × ağırlık başına bayt

```python
bayt_basina = {"FP32": 4, "BF16": 2, "INT8": 1, "INT4": 0.5}

def agirlik_bellegi(parametre, bicim):
    return parametre * bayt_basina[bicim]

parametre = 8_030_261_248   # Llama 3.1 8B
for bicim in bayt_basina:
    bayt = agirlik_bellegi(parametre, bicim)
    print(f"{bicim}: {bayt / 1e9:5.1f} GB  ({bayt / 2**30:5.1f} GiB)")
```

```text
FP32:  32.1 GB  ( 29.9 GiB)
BF16:  16.1 GB  ( 15.0 GiB)
INT8:   8.0 GB  (  7.5 GiB)
INT4:   4.0 GB  (  3.7 GiB)
```

Program her biçim için iki sayı yazıyor. **GB** (gigabayt) 10⁹ bayttır; disk üreticileri bunu kullanır. **GiB** (gibibayt) 2³⁰ = 1.073.741.824 bayttır; işletim sistemleri ve ekran kartı belgeleri çoğu zaman bunu kullanır, ama yine "GB" diye yazar. Aradaki fark yüzde 7'dir. Bir model "16 GB" bellekli bir ekran kartına sığacak mı diye bakarken bu farkı unutmayın.

<LlmWeightMemoryBarsDiagram />

Şekilden okunacak sonuç şudur: Llama 3.1 8B, BF16 biçiminde 16 GB'lık bir ekran kartına sığmaz, 24 GB'lık bir karta sığar. 8 bit ya da 4 bit biçimde ise çok daha küçük kartlarda, hatta yeterli belleği olan bir dizüstü bilgisayarda çalışabilir.

### Ağırlıkların dışında: KV önbelleği

Model çalışırken bellekte yalnızca ağırlıklar durmaz. LLM cevabı token token üretir ve her yeni token'da önceki token'lara bakar. Bunları her seferinde baştan hesaplamamak için, her katmanda her token'ın K ve V vektörleri saklanır. Bu saklama alanına **KV önbelleği** (**KV cache**) denir. Bir kitap okurken önceki sayfalarda aldığınız notlara benzer: kitabı baştan okumazsınız, notlarınıza bakarsınız. Ayrıntılar [Özbağlanımlı modelleme](./autoregressive-modeling) konusunda.

KV önbelleği bağlamdaki token sayısıyla doğru orantılı büyür. Llama 3.1 8B'de 32 katman vardır ve her katmanda K ile V için 1.024'er sayı tutulur. BF16 biçiminde:

```python
def kv_onbellegi(token, katman=32, kv_boyutu=1024, bayt=2):
    return 2 * katman * kv_boyutu * bayt * token   # 2: biri K, biri V için

print(kv_onbellegi(1), "bayt / token")
for token in [8_192, 32_768, 131_072]:
    print(f"{token:>7} token: {kv_onbellegi(token) / 2**30:4.1f} GiB")
```

```text
131072 bayt / token
   8192 token:  1.0 GiB
  32768 token:  4.0 GiB
 131072 token: 16.0 GiB
```

Her token 128 KiB tutar. 8 bin token'lık bir konuşma 1 GiB eder, ama modelin desteklediği 128 bin token'lık bağlamın tamamını kullanırsanız KV önbelleği tek başına 16 GiB'a çıkar: ağırlıkların kendisi kadar. Aynı anda birçok kullanıcıya hizmet veren bir sunucuda her kullanıcının ayrı bir önbelleği vardır.

::: warning Ağırlıkların sığması yetmez
"Model 16 GB, kartım 16 GB, demek ki sığar" hesabı yanlıştır. Çalışırken KV önbelleği, ara sonuçlar ve çıkarım programının kendi bellek ihtiyacı da eklenir. Bellek planlarken ağırlıklara ek olarak, kullanacağınız en uzun bağlam için KV önbelleğini de hesaplayın ve bir pay bırakın. Eğitim ise çok daha fazla bellek ister, çünkü ağırlıkların yanında gradyanlar ve optimize edicinin durum bilgileri de saklanır; bunu [ZeRO optimizasyonu](./zero-optimization) konusunda ele alıyoruz.
:::

## safetensors biçimi

Hugging Face'teki modellerin çoğu `.safetensors` dosyalarıyla dağıtılır. Biçimin tanımı kısadır ve resmi depoda şöyle anlatılır:

1. İlk **8 bayt**: Ardından gelen başlığın uzunluğu (N). İşaretsiz, küçük uçtan başlayan (**little-endian**) 64 bitlik bir tamsayıdır.
2. Sonraki **N bayt**: UTF-8 ile yazılmış bir JSON başlığı. Her tensörün adını, sayı türünü (`dtype`, örneğin `F32` ya da `BF16`), şeklini (`shape`) ve verinin tampondaki başlangıç ve bitiş konumunu (`data_offsets`) içerir. `__metadata__` adlı özel bir anahtar, serbest metin bilgileri taşıyabilir.
3. Dosyanın geri kalanı: tensörlerin ham sayıları, arka arkaya.

Bu tanım o kadar basittir ki Python'un standart kütüphanesiyle küçük bir safetensors dosyası yazıp okuyabiliriz. Aşağıdaki program, iki küçük tensörü bellekte bir safetensors dosyasına dönüştürüyor ve sonra geri okuyor:

```python
import json
import struct

tensorler = {
    "gomme.agirlik": ([[0.5, -1.0], [0.25, 2.0], [1.5, -0.75]], [3, 2]),
    "cikti.sapma": ([0.1, -0.2], [2]),
}

def duzlestir(deger):
    if isinstance(deger, list):
        return [x for alt in deger for x in duzlestir(alt)]
    return [deger]

def safetensors_yaz(tensorler):
    baslik, tampon = {}, b""
    for ad, (deger, sekil) in tensorler.items():
        sayilar = duzlestir(deger)
        veri = struct.pack(f"<{len(sayilar)}f", *sayilar)    # FP32, küçük uç
        baslik[ad] = {"dtype": "F32", "shape": sekil,
                      "data_offsets": [len(tampon), len(tampon) + len(veri)]}
        tampon += veri
    baslik["__metadata__"] = {"format": "pt"}
    json_bayt = json.dumps(baslik).encode("utf-8")
    return struct.pack("<Q", len(json_bayt)) + json_bayt + tampon

def safetensors_oku(dosya):
    n = struct.unpack("<Q", dosya[:8])[0]          # başlığın uzunluğu
    baslik = json.loads(dosya[8:8 + n])
    tampon = dosya[8 + n:]
    sonuc = {}
    for ad, bilgi in baslik.items():
        if ad == "__metadata__":
            continue
        bas, son = bilgi["data_offsets"]
        adet = (son - bas) // 4                     # her F32 sayı 4 bayt
        sonuc[ad] = struct.unpack(f"<{adet}f", tampon[bas:son])
    return baslik, sonuc

dosya = safetensors_yaz(tensorler)
print(len(dosya), "bayt")
print(dosya[:8])
baslik, sonuc = safetensors_oku(dosya)
print(baslik["gomme.agirlik"])
print(sonuc["cikti.sapma"])
```

```text
224 bayt
b'\xb8\x00\x00\x00\x00\x00\x00\x00'
{'dtype': 'F32', 'shape': [3, 2], 'data_offsets': [0, 24]}
(0.10000000149011612, -0.20000000298023224)
```

`safetensors_yaz`, her tensörü önce düz bir sayı listesine çevirir (`duzlestir`), sonra bu sayıları 4'er baytlık FP32 değerleri olarak paketler. Her tensörün tampondaki başlangıç ve bitiş konumunu başlığa yazar. En sonda başlığı JSON'a çevirir, uzunluğunu 8 baytlık bir tamsayı olarak (`"<Q"`) başa koyar ve hepsini birleştirir.

Çıktının ikinci satırı ilk 8 bayttır: `\xb8` onaltılık 184 demektir, geri kalan baytlar sıfırdır. Yani başlık 184 bayttır. Dosyanın toplamı 8 + 184 + 32 = 224 bayttır: 6 + 2 = 8 sayı, her biri 4 bayt. Okuma tarafı aynı adımları tersinden yapar. Son satırda ilginç bir şey var: 0.1 sayısı 0.10000000149011612 olarak geri gelir. Bunun nedeni, 0.1'in FP32 biçiminde tam olarak yazılamamasıdır; Python bu yaklaşık değeri kendi 64 bitlik sayısına çevirince fark görünür hale gelir.

<LlmSafetensorsLayoutDiagram />

Bu basit yapının üç önemli sonucu vardır:

- **Güvenlik.** Dosyada yalnızca bir JSON başlığı ve sayılar vardır. Okuyucu, başlıkta yazanın dışında hiçbir şey çalıştırmaz.
- **Hız.** Tensörlerin konumu başlıkta yazdığı için, okuyucu dosyanın tamamını okumadan istediği tensöre doğrudan atlayabilir. Dosya belleğe kopyalanmadan doğrudan eşlenebilir.
- **Parçalı yükleme.** Bir modeli birkaç GPU'ya bölerken, her GPU yalnızca kendi tensörlerini okuyabilir ([Model paralelliği](./model-parallelism)).

::: tip Akılda tutun
safetensors dosyası üç parçadır: 8 baytlık uzunluk, JSON başlık ve ham sayılar. Başlık her tensörün adını, türünü, şeklini ve konumunu söyler.
:::

## pickle tabanlı dosyaların riski

Eski model dosyalarının birçoğu, PyTorch'un `torch.save` fonksiyonuyla kaydedilmiş `.bin`, `.pt` ya da `.pth` uzantılı dosyalardır. Bu dosyalar Python'un `pickle` mekanizmasını kullanır. `pickle`, Python nesnelerini baytlara çevirip geri kurmak için tasarlanmıştır ve geri kurarken dosyada yazan fonksiyonları çağırabilir.

::: danger Güvenilmeyen bir pickle dosyasını yüklemek kod çalıştırmaktır
Python belgeleri açıkça uyarır: "pickle modülü güvenli değildir. Yalnızca güvendiğiniz verileri geri açın." Kötü niyetli biri, içine zararlı kod gizlenmiş bir model dosyası hazırlayabilir; dosyayı yüklediğiniz anda bu kod sizin bilgisayarınızda çalışır. PyTorch'un `torch.load` belgeleri de "güvenilmeyen kaynaktan veri yüklemeyin" der. PyTorch 2.6'dan beri `torch.load`, aksi belirtilmedikçe `weights_only=True` ile çalışır ve yalnızca tensörleri ve temel veri türlerini kabul eder; bu ayarı kapatmayın. En iyisi, bulabildiğiniz her durumda `.safetensors` biçimini tercih etmek ve modelleri yalnızca güvendiğiniz kaynaklardan indirmektir.
:::

## GGUF ve niceleme türleri

**GGUF**, llama.cpp projesinin geliştiricisi Georgi Gerganov'un tasarladığı bir dosya biçimidir. safetensors'tan farkı, ağırlıkların yanında modelin bütün bilgilerini de standart bir üst veri (**metadata**) bölümünde taşımasıdır: mimari, hiperparametreler, tokenizer'ın sözlüğü. Tek bir `.gguf` dosyası, llama.cpp, Ollama ya da LM Studio gibi araçlarda modeli çalıştırmak için yeterlidir.

GGUF dosyaları çoğunlukla nicelenmiş ağırlıklar içerir ve dosya adında niceleme türü yazar: `model.Q4_K_M.gguf` gibi. Hugging Face'in GGUF belgelerinde yer alan türlerden birkaçı:

| Tür | Açıklama | Ağırlık başına bit |
| --- | --- | --- |
| F16, BF16 | 16 bitlik kayan nokta | 16 |
| Q8_0 | 8 bit, 32 ağırlıklık bloklar, blok başına bir ölçek (eski tür) | 8 + ölçek payı |
| Q6_K | 6 bitlik "K" niceleme | 6,5625 |
| Q5_K | 5 bitlik "K" niceleme | 5,5 |
| Q4_K | 4 bitlik "K" niceleme | 4,5 |
| Q2_K | 2 bitlik "K" niceleme | 2,625 |

Bit sayıları tam sayı değildir, çünkü her ağırlığın yanında, ağırlıkları gruplar halinde gerçek değerlerine çeviren ölçek ve en küçük değer gibi ek bilgiler de saklanır. 8 milyar parametreli bir model Q4_K ile yaklaşık 8 × 10⁹ × 4,5 / 8 ≈ 4,5 GB tutar.

## Niceleme: ağırlıkları daha az bitle saklamak

**Niceleme** (**quantization**), ağırlıkları 16 bit yerine 8 ya da 4 bitle saklamaktır. Fikir basittir: bir grup ağırlığın en büyük mutlak değerini bulun, bunu tamsayı aralığının ucuna eşleyin ve her ağırlığı en yakın tamsayıya yuvarlayın. Geri dönmek için tamsayıyı ölçekle çarparsınız.

```python
agirliklar = [0.82, -0.31, 0.05, -1.19, 0.64, 0.003]

olcek = max(abs(w) for w in agirliklar) / 127     # en büyük değer → 127
nicel = [round(w / olcek) for w in agirliklar]     # INT8'e yuvarla
geri = [q * olcek for q in nicel]                  # ölçekle geri dön

print("ölçek:", round(olcek, 5))
print("INT8 :", nicel)
print("geri :", [round(g, 4) for g in geri])
print("en büyük hata:", round(max(abs(a - g) for a, g in zip(agirliklar, geri)), 5))
```

```text
ölçek: 0.00937
INT8 : [88, -33, 5, -127, 68, 0]
geri : [0.8246, -0.3092, 0.0469, -1.19, 0.6372, 0.0]
en büyük hata: 0.00457
```

En büyük mutlak değer 1,19'dur; bu değer -127'ye eşlenir. Ölçek 1,19 / 127 ≈ 0,00937'dir. Her ağırlık bu ölçeğe bölünüp yuvarlanır: 0,82 / 0,00937 ≈ 87,5 → 88. Geri dönüşte 88 × 0,00937 = 0,8246 elde edilir. Hata en fazla ölçeğin yarısı kadardır (0,00457). Altı ağırlık artık 1'er bayt ve bir ölçek sayısıyla saklanıyor. Son ağırlığa dikkat edin: 0,003 sıfıra yuvarlandı. Küçük değerler en çok bilgi kaybeden değerlerdir.

Gerçek niceleme yöntemleri bundan daha akıllıdır: ağırlıkları küçük bloklara bölüp her bloğa ayrı ölçek verirler (GGUF'ta 32 ya da 256 ağırlık), modelin en hassas katmanlarını daha çok bitle bırakırlar ve hatayı küçültmek için örnek verilerden yararlanırlar. 8 bitlik niceleme çoğu modelde kaliteyi pek değiştirmez; 4 bitte kayıp genellikle küçüktür ama ölçülmelidir; 2 ve 3 bitte belirgin hale gelebilir. Nicelemenin telefon gibi küçük cihazlarda nasıl kullanıldığını [Küçük dil modelleri](./small-language-models) konusunda göreceksiniz. Niceleme yöntemleri ilerideki bir bölümde ayrıntılı olarak ele alınacak.

::: warning Nicelemenin kalite bedelini ölçün
Nicelenmiş bir model aynı adı taşısa da orijinal modelle aynı değildir. Özellikle 4 bitin altında, matematik, kod ve Türkçe gibi az veriyle öğrenilmiş yetenekler daha çok etkilenebilir. Bir nicelenmiş sürümü kullanmadan önce kendi örneklerinizle orijinal sürümle karşılaştırın.
:::

## Dosya boyutu, parametre sayısının tam karşılığı olmayabilir

Bir dosyanın içindeki sayıların toplamı ile modelin parametre sayısı her zaman aynı çıkmaz. GPT-2'nin en küçük sürümü 124.439.808 parametrelidir; [Model parametreleri](./model-parameters) konusunda bunu kendimiz hesapladık. Ama Hugging Face, bu modelin safetensors dosyasındaki sayıların toplamını 137.022.720 olarak gösterir. Fark 12.582.912'dir, yani 12 × 1.024 × 1.024. GPT-2'nin bu dosyasında, her bloğun dikkat kısmı için 1.024 × 1.024 boyutlu bir **maske** tablosu da kaydedilmiştir. Maske, bir token'ın kendisinden sonraki token'lara bakmasını engelleyen sabit bir tablodur; eğitimle öğrenilmez, yani parametre değildir.

Tersi de olur: GPT-2 gibi gömme tablosunu çıktı başında yeniden kullanan modellerde bu tablo dosyada bir kez saklanır, ama hesapta iki yerde kullanılır.

::: warning Dosyadaki sayı ile parametre sayısını karıştırmayın
Model kartındaki parametre sayısı, dosyadaki toplam sayı adedi ve dosyanın bayt cinsinden boyutu üç farklı ölçüdür. Bellek hesabı için dosya boyutu, model karşılaştırması için model kartındaki parametre sayısı daha güvenilirdir.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Tensör | tensor | Sayıların bir ya da daha çok boyutlu tabloya dizilmiş hali. |
| Şekil | shape | Bir tensörün her boyuttaki uzunluğu: `[3, 2]` gibi. |
| Kayan nokta | floating point | Sayıyı işaret, üs ve kesir bitleriyle saklayan biçim. |
| Üs / kesir | exponent / mantissa | Kayan noktalı sayının büyüklüğünü ve hassasiyetini belirleyen bitler. |
| BF16 | bfloat16 (brain floating point) | FP32 ile aynı üssü kullanan 16 bitlik biçim. |
| KV önbelleği | KV cache | Üretim sırasında önceki token'ların K ve V vektörlerinin saklandığı bellek. |
| safetensors | safetensors | Başlık ve ham sayılardan oluşan, kod çalıştırmayan ağırlık dosyası biçimi. |
| pickle | pickle | Python nesnelerini saklama mekanizması; güvenilmeyen dosyalarda kod çalıştırabilir. |
| GGUF | GGUF | Ağırlıkları ve model bilgilerini tek dosyada taşıyan, llama.cpp'nin kullandığı biçim. |
| Üst veri | metadata | Bir dosyanın içeriğini tanımlayan bilgi: mimari, sözlük, hiperparametreler. |
| Niceleme | quantization | Ağırlıkları daha az bitle saklayarak bellek ve hız kazanmak. |
| Ölçek | scale | Nicelenmiş tamsayıları gerçek değerlere çeviren çarpan. |

## Özet

::: tip Özet
- Ağırlıklar, adı, şekli ve sayı türü olan tensörler halinde saklanır. Bir model klasöründe ağırlık dosyalarının yanında `config.json` ve tokenizer dosyaları bulunur.
- Ağırlık başına bayt: FP32 4, BF16 ve FP16 2, INT8 1, INT4 0,5. BF16, FP32'nin aralığını korur; hassasiyeti azdır ama ağırlıklar için yeterlidir.
- Ağırlık belleği = parametre sayısı × bayt. Llama 3.1 8B: FP32'de 32,1 GB, BF16'da 16,1 GB, INT8'de 8,0 GB, INT4'te 4,0 GB. Çalışırken KV önbelleği de eklenir: bu modelde token başına 128 KiB.
- safetensors dosyası 8 baytlık uzunluk, JSON başlık ve ham sayılardan oluşur; kod çalıştırmaz. pickle tabanlı `.bin` ve `.pt` dosyaları güvenilmeyen kaynaklardan yüklenmemelidir.
- GGUF, ağırlıkları ve model bilgilerini tek dosyada taşır; Q4_K gibi niceleme türleri ağırlık başına yaklaşık 4,5 bit kullanır.
- Niceleme, ağırlıkları bir ölçek çarpanıyla tamsayılara çevirir. Bellek kazancı büyüktür; kalite kaybını kendi örneklerinizle ölçün.
:::

## Kaynaklar

- [safetensors deposu: biçim tanımı (README)](https://github.com/huggingface/safetensors)
- [Hugging Face Hub belgeleri: GGUF](https://huggingface.co/docs/hub/gguf)
- [PyTorch belgeleri: Serialization semantics, torch.load ve weights_only](https://docs.pytorch.org/docs/stable/notes/serialization.html)
- [Python belgeleri: pickle modülü](https://docs.python.org/3/library/pickle.html)
- [Wikipedia: bfloat16 floating-point format](https://en.wikipedia.org/wiki/Bfloat16_floating-point_format)
