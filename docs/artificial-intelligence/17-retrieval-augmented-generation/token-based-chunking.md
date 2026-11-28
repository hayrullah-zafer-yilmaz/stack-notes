---
title: Token tabanlı parçalama (Token-Based Chunking)
description: Parça boyutunu karakter ya da sözcük yerine modelin token'larıyla ölçmek; aynı içeriğin Türkçede ve İngilizcede kaç token tuttuğu (tiktoken 0.14.0), Türkçenin neden daha çok token harcadığı, standart kütüphaneyle token pencereleri, bayt düzeyindeki BPE'de karakterin ortasından bölme ve LangChain TokenTextSplitter'ın gpt2 varsayılanı (langchain-text-splitters 1.2.0), metin sınırından bölüp token ile ölçmek, token sayılarının toplanmaması, gömme modeliyle aynı tokenizer'ı kullanmak, özel token'lar ve tuzaklar.
---

# Token tabanlı parçalama (Token-Based Chunking)

Gömme modelleri ve LLM'ler metni karakter ya da sözcük olarak değil, token olarak okur. Bir modelin okuyabileceği en uzun girdi, bağlam penceresi ve API fiyatı hep token'la ifade edilir. Parça boyutunu karakterle ayarladığınızda, o parçanın modelin sınırına sığıp sığmadığını ancak tahmin edebilirsiniz. Token tabanlı parçalama (**token-based chunking**) bu tahmini ortadan kaldırır: parça boyutunu doğrudan modelin token'larıyla ölçer. Bu sayfada aynı metnin farklı birimlerde ne kadar tuttuğunu ölçecek, token pencerelerini standart kütüphaneyle yazacak ve token'a göre bölmenin Türkçe metinde nasıl ters gidebileceğini göreceksiniz.

::: info Bu konuda
- Karakter, sözcük, token
- Türkçe neden daha çok token harcar?
- Token pencereleri: kodla, kes, geri çöz
- Karakterin ortasından bölmek
- Metin sınırından bölmek, token ile ölçmek
- Hangi tokenizer?
- Özel token'lar
- Tuzaklar
:::

## Karakter, sözcük, token

Token (**token**), bir tokenizer'ın metni böldüğü birimdir: bazen bir sözcük, bazen bir sözcüğün parçası, bazen bir noktalama işareti. Tokenizer'ların nasıl eğitildiği ve metni nasıl böldüğü [Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline) sayfasında anlatılıyor. Burada ölçmekle ilgileniyoruz.

Parçalama grubundaki bütün sayfalar aynı örnek metni kullanıyor. Aşağıdaki kod onu tanımlıyor ve dört biçimde ölçüyor. Dördüncü ölçü bilerek basitleştirilmiş, **oyuncak** bir tokenizer'dır: her sözcüğü en fazla 4 harflik parçalara, her noktalama işaretini ayrı bir parçaya böler. Gerçek bir tokenizer değildir; yalnızca token tabanlı bölmeyi dış kütüphane olmadan gösterebilmek için yazıldı.

```python
import math
import re

METIN = """# İzin ve çalışma politikası

## Yıllık izin
Çalışanlar her yıl 14 iş günü yıllık izin kullanır. Beş yılını dolduranlarda bu süre 20 iş gününe çıkar. Yıllık izin talebi en az 3 iş günü önce sisteme girilir.

Yarım gün izin de kullanılabilir. Sabah yarısı 09.00-13.00 arasıdır.

## Hastalık izni
Hastalık izninde doktor raporu zorunludur. İşyeri hekimi Dr. Selin Aksoy raporu onaylar. Rapor en geç 2 gün içinde İK birimine iletilir. Sözleşmenin 15. maddesine göre rapor e-posta, kargo vb. yollarla gönderilebilir.

## Uzaktan çalışma
Uzaktan çalışma haftada en fazla 2 gündür. Uzaktan çalışanlara aylık 1.500 TL ekipman desteği ödenir. Uzaktan bağlantı için VPN istemcisinin 3.5 ya da daha yeni sürümü kullanılır."""


def oyuncak_tokenlar(metin):
    return re.findall(r"\s*(?:\w{1,4}|[^\w\s])", metin)


tokenlar = oyuncak_tokenlar(METIN)
print("karakter          :", len(METIN))
print("sözcük            :", len(METIN.split()))
print("karakter / 4      :", math.ceil(len(METIN) / 4))
print("oyuncak tokenizer :", len(tokenlar))
print(tokenlar[:12])
print("birleşince aynı metin mi?", "".join(tokenlar) == METIN)
```

```text
karakter          : 712
sözcük            : 110
karakter / 4      : 178
oyuncak tokenizer : 215
['#', ' İzin', ' ve', ' çalı', 'şma', ' poli', 'tika', 'sı', '\n\n#', '#', ' Yıll', 'ık']
birleşince aynı metin mi? True
```

`oyuncak_tokenlar` içindeki düzenli ifade iki şey yakalar: önündeki boşluklarla birlikte en fazla 4 harf ya da rakam (`\w{1,4}`) veya tek bir noktalama işareti (`[^\w\s]`). Boşluk, sonraki token'ın başına eklenir; gerçek tokenizer'ların çoğu da boşluğu böyle taşır. Son satır, token'lar art arda yazıldığında metnin aynen geri geldiğini doğruluyor. Bu özellik birazdan token pencerelerinde işe yarayacak.

"Karakter / 4" satırı yaygın bir kestirmedir. OpenAI'nin yardım sayfası, İngilizce metin için bir token'ın yaklaşık 4 karaktere ve bir sözcüğün yaklaşık dörtte üçüne karşılık geldiğini söyler; aynı sayfa, başka dillerde karakter, sözcük ve token ilişkisinin farklı olabileceğini de belirtir. Gerçek tokenizer'larla ölçelim. Aşağıdaki kod örnek metni ve onun İngilizce çevirisini OpenAI'nin iki kodlamasıyla (**encoding**) sayıyor. `tiktoken` 0.14.0 ile bu sayfa için çalıştırıldı:

```python
import importlib.metadata
import tiktoken

INGILIZCE = """# Leave and work policy

## Annual leave
Employees take 14 working days of annual leave each year. For those who have completed five years, this period rises to 20 working days. An annual leave request is entered into the system at least 3 working days in advance.

Half-day leave can also be used. The morning half is between 09.00 and 13.00.

## Sick leave
A doctor's report is mandatory for sick leave. The workplace physician Dr. Selin Aksoy approves the report. The report is sent to the HR unit within 2 days at the latest. Under Article 15 of the contract, the report can be sent by e-mail, courier, etc.

## Remote work
Remote work is at most 2 days per week. Remote employees receive a monthly equipment allowance of 1,500 TL. For remote connection, version 3.5 or newer of the VPN client is used."""

print("tiktoken", importlib.metadata.version("tiktoken"))
print(f"{'metin':10} {'karakter':>8} {'sözcük':>7} {'cl100k':>7} {'o200k':>6}")
for ad, metin in [("Türkçe", METIN), ("İngilizce", INGILIZCE)]:
    sayilar = [len(tiktoken.get_encoding(k).encode(metin)) for k in ["cl100k_base", "o200k_base"]]
    print(f"{ad:10} {len(metin):>8} {len(metin.split()):>7} {sayilar[0]:>7} {sayilar[1]:>6}")
```

```text
tiktoken 0.14.0
metin      karakter  sözcük  cl100k  o200k
Türkçe          712     110     295    223
İngilizce       806     146     192    190
```

Tablo üç şey söylüyor:

- **Kestirme Türkçede tutmuyor.** "Karakter / 4" kuralı 178 token tahmin etti; gerçek sayı o200k ile 223, cl100k ile 295. Tahmin, cl100k sayısının yalnızca yüzde 60'ı kadar.
- **Aynı içerik Türkçede daha çok token tutuyor.** İngilizce çeviri daha uzun (806 karakter, 146 sözcük) olduğu halde daha az token'a kodlandı. o200k ile bir token ortalama Türkçede 3,2, İngilizcede 4,2 karaktere karşılık geliyor.
- **Kodlama değişince sayı değişiyor.** Aynı Türkçe metin cl100k ile 295, o200k ile 223 token. Bir parçanın boyutunu hangi kodlamayla ölçtüğünüz, o parçanın hangi modele sığacağını belirler.

Oyuncak tokenizer'ın 215 sayısı o200k'ya yakın çıktı, ama bu bir rastlantıdır: oyuncak tokenizer dilin yapısını bilmez, yalnızca harf sayar. Gerçek bir sınırı hiçbir zaman yaklaşık bir sayımla kontrol etmeyin; kullandığınız modelin kendi tokenizer'ıyla sayın.

<RagTokenBasedChunkingUnitsDiagram />

## Türkçe neden daha çok token harcar?

BPE (**byte pair encoding**) gibi alt sözcük tokenizer'ları, eğitim derleminde sık geçen karakter dizilerini tek bir token yapar. Eğitim verisinde İngilizce çok olduğu için İngilizce sözcüklerin çoğu tek token'dır. Türkçe ise eklemeli bir dildir: tek bir kök onlarca farklı ekle birleşir ve bu biçimlerin her biri derlemde nadir görülür. Aşağıdaki kod birkaç sözcüğün o200k ile nasıl bölündüğünü gösteriyor:

```python
kodlayici = tiktoken.get_encoding("o200k_base")
for sozcuk in [" izin", " dolduranlarda", " gönderilebilir", " kullanılabilir", " leave", " employees"]:
    kimlikler = kodlayici.encode(sozcuk)
    print(f"{sozcuk!r:18} {len(kimlikler)} {[kodlayici.decode([k]) for k in kimlikler]}")
```

```text
' izin'            1 [' izin']
' dolduranlarda'   3 [' dold', 'uran', 'larda']
' gönderilebilir'  2 [' gönder', 'ilebilir']
' kullanılabilir'  2 [' kullanıl', 'abilir']
' leave'           1 [' leave']
' employees'       1 [' employees']
```

"izin" gibi sık bir kök tek token, ama ekler aldıkça sözcük iki üç token'a bölünüyor. Bu fark yalnızca Türkçeye özgü değil: Petrov ve arkadaşlarının NeurIPS 2023'te yayımlanan çalışması, aynı içeriğin farklı dillerde tokenize edildiğinde uzunluğunun bazı durumlarda 15 kata kadar değişebildiğini gösterdi. Türkçenin token maliyeti [Çok dilli modeller](../10-large-language-models/multilingual-models) sayfasında, sözlük büyüklüğünün bu maliyete etkisi [Sözlük boyutu](../10-large-language-models/vocabulary-size) sayfasında ayrıntılı anlatılıyor.

Parçalama için sonuç şudur: İngilizce metinlerle ayarlanmış bir karakter sınırı, Türkçe belgelerde belirgin biçimde daha çok token'lık parçalar üretir.

## Token pencereleri: kodla, kes, geri çöz

En doğrudan token tabanlı parçalayıcı üç adımda çalışır: metni token'lara çevirir (**encode**), token listesini eşit uzunlukta pencerelere keser ve her pencereyi metne geri çevirir (**decode**). İsterseniz pencereler örtüşebilir; örtüşme de token olarak ölçülür. Aşağıdaki kod bunu oyuncak tokenizer'la yapıyor. Başlık işaretlerini atıp metni tek satıra indiriyor, sonra 40 token'lık, 8 token örtüşmeli pencerelere kesiyor:

```python
def token_pencereleri(metin, boyut, ortusme=0):
    if ortusme >= boyut:
        raise ValueError("örtüşme, parça boyutundan küçük olmalı")
    tokenlar = oyuncak_tokenlar(metin)
    parcalar, bas = [], 0
    while bas < len(tokenlar):
        parcalar.append("".join(tokenlar[bas:bas + boyut]).strip())
        if bas + boyut >= len(tokenlar):
            break
        bas += boyut - ortusme
    return parcalar


govde = " ".join(METIN.replace("#", "").split())
for i, parca in enumerate(token_pencereleri(govde, 40, ortusme=8)):
    print(i, repr(parca[:24]), "...", repr(parca[-22:]))
```

```text
0 'İzin ve çalışma politika' ... 're 20 iş gününe çıkar.'
1 'süre 20 iş gününe çıkar.' ... 'ilir. Sabah yarısı 09.'
2 'ir. Sabah yarısı 09.00-1' ... ' hekimi Dr. Selin Akso'
3 'ri hekimi Dr. Selin Akso' ... 'maddesine göre rapor e'
4 '. maddesine göre rapor e' ... 'ada en fazla 2 gündür.'
5 'ada en fazla 2 gündür. U' ... 'istemcisinin 3.5 ya da'
6 'istemcisinin 3.5 ya da d' ... 'eni sürümü kullanılır.'
```

Kodu okuyalım:

- `ortusme >= boyut` kontrolü gereklidir; yoksa adım (`boyut - ortusme`) sıfır ya da negatif olur ve döngü hiç bitmez.
- `bas` her turda `boyut - ortusme` kadar ilerler, böylece her pencere öncekinin son 8 token'ını tekrar eder. Son pencere metnin sonuna ulaşınca döngü biter.
- Pencere `"".join(...)` ile geri çevrilir. Oyuncak tokenizer metni kayıpsız böldüğü için bu, gerçek bir tokenizer'ın `decode` adımının karşılığıdır.

Pencerelerin karakter uzunlukları farklı, ama sonuncusu dışında hepsi 40 token. Bedeli sınırlarda görülüyor: "09." ile "00-13.00", "Akso" ile "y", "rapor e" ile "-posta" ayrılmış; pencere sınırları sözcüklerin ve cümlelerin ortasına düşüyor. Örtüşme sayesinde her sınırdaki metin bir sonraki pencerede bütün olarak yer alıyor, ama sınırın kendisi rastgele kalıyor. Örtüşmenin bedeli ve kazancı [Parça örtüşmesi](./chunk-overlap) sayfasında anlatılıyor.

## Karakterin ortasından bölmek

Gerçek tokenizer'larda bir adım daha kötüye gidebilir. GPT-2'nin tokenizer'ı ve tiktoken'ın kodlamaları bayt düzeyinde BPE (**byte-level BPE**) kullanır: metin önce UTF-8 baytlarına çevrilir, token'lar bu baytlardan kurulur ([Tokenizasyon hattı](../10-large-language-models/tokenization-pipeline)). Türkçe harflerin çoğu UTF-8'de iki bayttır ("İ" = `C4 B0`). Tokenizer bu iki baytı ayrı token'lara koyduysa ve pencere sınırı tam aralarına düşerse, iki pencere de yarım bir karakterle kalır. Yarım karakter geri çevrilirken Unicode'un değiştirme karakterine (**replacement character**, `�`) dönüşür.

LangChain'in `TokenTextSplitter` sınıfı tam olarak bu kodla-kes-çöz yöntemini uygular. `langchain-text-splitters` 1.2.0'da kodlama parametresinin varsayılanı `encoding_name="gpt2"`dır. Aşağıdaki kod varsayılan kodlamayla ve o200k ile 28 token'lık parçalar üretiyor ve birinci ile ikinci parçanın sınırını gösteriyor:

```python
from langchain_text_splitters import TokenTextSplitter

print("langchain-text-splitters", importlib.metadata.version("langchain-text-splitters"))
for kodlama in ["gpt2", "o200k_base"]:
    bolucu = TokenTextSplitter(encoding_name=kodlama, chunk_size=28, chunk_overlap=0)
    parcalar = bolucu.split_text(METIN)
    bozuk = sum("�" in p for p in parcalar)
    print(f"{kodlama}: {len(parcalar)} parça, bozuk karakterli parça: {bozuk}")
    print("  ", repr(parcalar[0][-14:]), "|", repr(parcalar[1][:14]))
```

```text
langchain-text-splitters 1.2.0
gpt2: 14 parça, bozuk karakterli parça: 2
   ' Yıllık izin\n�' | '�alışanlar her'
o200k_base: 8 parça, bozuk karakterli parça: 0
   'ık izin kullan' | 'ır. Beş yılını'
```

gpt2 kodlamasıyla "Çalışanlar" sözcüğünün "Ç" harfi iki parçaya bölündü: birinci parça `�` ile bitiyor, ikinci parça `�alışanlar` ile başlıyor. Bu parçalar indekse bu haliyle girer; "Çalışanlar" sözcüğü hiçbir parçada doğru yazılmış olarak bulunmaz. Ayrıca gpt2 metni 14 parçaya böldü, o200k ise 8 parçaya; gpt2'nin Türkçe için daha az uygun bir sözlüğü olduğu için aynı metin daha çok token tutuyor.

Bu sorun her kodlamada aynı sıklıkta görülmez. Aşağıdaki kod örnek metnin token listesinde her olası sınır noktasını deniyor ve kaç tanesinin bir karakterin ortasına düştüğünü sayıyor:

```python
for ad in ["gpt2", "cl100k_base", "o200k_base"]:
    kodlayici = tiktoken.get_encoding(ad)
    kimlikler = kodlayici.encode(METIN)
    kirik = sum("�" in kodlayici.decode(kimlikler[:i]) for i in range(1, len(kimlikler)))
    print(f"{ad:12} {len(kimlikler)} token, karakterin ortasına düşen sınır: {kirik}")
kodlayici = tiktoken.get_encoding("gpt2")
print([kodlayici.decode_single_token_bytes(k) for k in kodlayici.encode(" İzin")])
```

```text
gpt2         384 token, karakterin ortasına düşen sınır: 11
cl100k_base  295 token, karakterin ortasına düşen sınır: 0
o200k_base   223 token, karakterin ortasına düşen sınır: 0
[b' \xc4', b'\xb0', b'zin']
```

`kodlayici.decode(kimlikler[:i])`, ilk `i` token'ı metne çevirir. Sonuçta `�` varsa, `i`'nci sınır bir karakterin ortasına düşmüş demektir. Son satır nedenini gösteriyor: gpt2, " İzin" sözcüğünü `C4` ve `B0` baytlarını ayıran üç token'a böldü.

Bu metinde cl100k ve o200k ile hiçbir sınır karakterin ortasına düşmedi. Bu, o kodlamalarda sorunun hiç olmayacağı anlamına gelmez: bayt düzeyindeki bir BPE'de sözlükte bulunmayan bir karakter her zaman birden çok bayt token'ına bölünebilir. Nadir karakterler, emojiler ya da başka alfabeler içeren belgelerde aynı sorun yeniden görülebilir.

<RagTokenBasedChunkingWindowDiagram />

## Metin sınırından bölmek, token ile ölçmek

Token pencerelerinin iki sorunu da aynı yerden gelir: sınırı token listesinde seçmek. Daha sağlam yol, sınırı metinde seçmek (paragraf, satır, cümle) ve token'ı yalnızca **ölçmek** için kullanmaktır. LangChain'de bunun hazır karşılığı, özyinelemeli bölücünün uzunluğu tiktoken ile ölçen biçimidir:

```python
from langchain_text_splitters import RecursiveCharacterTextSplitter

kodlayici = tiktoken.get_encoding("o200k_base")
bolucu = RecursiveCharacterTextSplitter.from_tiktoken_encoder(
    encoding_name="o200k_base", chunk_size=64, chunk_overlap=0
)
for parca in bolucu.split_text(METIN):
    print(f"{len(kodlayici.encode(parca)):>2} token | {parca.replace(chr(10), ' ')[:44]}")
```

```text
64 token | # İzin ve çalışma politikası  ## Yıllık izin
23 token | Yarım gün izin de kullanılabilir. Sabah yarı
 5 token | ## Hastalık izni
63 token | Hastalık izninde doktor raporu zorunludur. İ
 9 token | kargo vb. yollarla gönderilebilir.
58 token | ## Uzaktan çalışma Uzaktan çalışma haftada e
```

Hiçbir parça 64 token'ı aşmıyor ve sınırlar paragraf, satır ya da sözcük aralarına düşüyor; bozuk karakter yok. Algoritma [Özyinelemeli parçalama](./recursive-chunking) sayfasındakinin aynısıdır, yalnızca uzunluk fonksiyonu `len` yerine token sayar. Yine de iki zayıflık görülüyor: "## Hastalık izni" başlığı 5 token'lık ayrı bir parça oldu ve "kargo vb. yollarla gönderilebilir." cümlesi başından koparıldı. Dikkat: `from_tiktoken_encoder` yönteminin `encoding_name` varsayılanı da `"gpt2"`dır; kodlamayı açıkça yazmazsanız parçalar gpt2 token'larıyla ölçülür.

Aynı fikri cümlelerle ve standart kütüphaneyle de kurabilirsiniz. Aşağıdaki kod metni başlıklara göre bölümlere, bölümleri cümlelere ayırıyor ve cümleleri token sınırına kadar paketliyor. Token sayan fonksiyon bir parametredir; önce oyuncak tokenizer'la çalıştırıyoruz:

```python
def bolumler(metin):
    baslik, satirlar, sonuc = "", [], []
    for satir in metin.splitlines() + ["# "]:
        if satir.startswith("#"):
            if satirlar:
                sonuc.append((baslik, " ".join(satirlar)))
            baslik, satirlar = satir.lstrip("# "), []
        elif satir.strip():
            satirlar.append(satir.strip())
    return sonuc


def cumlelere_bol(metin):
    return re.split(r"(?<=[.!?])\s+(?=[A-ZÇĞIİÖŞÜ])", metin)


def token_ile_paketle(cumleler, en_fazla_token, token_say):
    parcalar, simdiki = [], []
    for cumle in cumleler:
        if simdiki and token_say(" ".join(simdiki + [cumle])) > en_fazla_token:
            parcalar.append(" ".join(simdiki))
            simdiki = []
        simdiki.append(cumle)
    if simdiki:
        parcalar.append(" ".join(simdiki))
    return parcalar


def oyuncak_say(metin):
    return len(oyuncak_tokenlar(metin))


for baslik, govde in bolumler(METIN):
    for parca in token_ile_paketle(cumlelere_bol(govde), 40, oyuncak_say):
        print(f"[{baslik}] {oyuncak_say(parca):>2} token, {len(parca):>3} karakter")
```

```text
[Yıllık izin] 30 token, 104 karakter
[Yıllık izin] 40 token, 125 karakter
[Hastalık izni] 27 token,  88 karakter
[Hastalık izni] 14 token,  47 karakter
[Hastalık izni] 27 token,  80 karakter
[Uzaktan çalışma] 31 token, 101 karakter
[Uzaktan çalışma] 22 token,  77 karakter
```

`cumlelere_bol`, [Cümle tabanlı parçalama](./sentence-based-chunking) sayfasındaki ikinci bölücüdür: noktadan sonra büyük harf gelen yerden böler. Bu metindeki "Dr. Selin" örneğinde yanılır; bu örnekte paketleme iki yarıyı aynı parçaya koyduğu için hata sonuçta görünmüyor, ama başka bir sınırda görünebilir. `token_ile_paketle`, sınırı aşacak cümleyi yeni parçaya taşır. Parça sınırları her zaman cümle ve bölüm sınırlarına düşer.

Şimdi aynı fonksiyonlara gerçek bir sayaç verelim. Değişen tek şey `token_say` parametresi:

```python
o200k = tiktoken.get_encoding("o200k_base")


def o200k_say(metin):
    return len(o200k.encode(metin))


for baslik, govde in bolumler(METIN):
    for parca in token_ile_paketle(cumlelere_bol(govde), 40, o200k_say):
        print(f"[{baslik}] {o200k_say(parca):>2} token, {len(parca):>3} karakter")
```

```text
[Yıllık izin] 32 token, 104 karakter
[Yıllık izin] 26 token,  90 karakter
[Yıllık izin] 16 token,  34 karakter
[Hastalık izni] 31 token,  88 karakter
[Hastalık izni] 16 token,  47 karakter
[Hastalık izni] 25 token,  80 karakter
[Uzaktan çalışma] 31 token, 101 karakter
[Uzaktan çalışma] 22 token,  77 karakter
```

Aynı sınır, gerçek tokenizer'la bir parça daha üretti: "Yıllık izin" bölümü üç parçaya bölündü. Oyuncak sayaç 125 karakterlik parçayı 40 token sayıyordu, o200k ise aynı metni sınırın üstünde buldu. Yaklaşık bir sayaçla ayarlanmış bir hat, gerçek modelde sınırı aşan parçalar üretebilir.

Paketleme kodunda bir ayrıntı önemlidir: token sayısı her seferinde **birleştirilmiş** metin üzerinden hesaplanıyor, cümlelerin token sayıları toplanmıyor. Nedeni şu ölçümde:

```python
sozcukler = METIN.split()
print("sözcüklerin token sayıları toplamı:", sum(o200k_say(s) for s in sozcukler))
print("birleştirilmiş metnin token sayısı:", o200k_say(" ".join(sozcukler)))
```

```text
sözcüklerin token sayıları toplamı: 257
birleştirilmiş metnin token sayısı: 218
```

Sözcükler tek tek kodlanınca önlerindeki boşluk kaybolur ve tokenizer boşluklu biçimi (" izin") değil, boşluksuz biçimi ("izin") kodlar; bu biçimler farklı token'lara bölünebilir. Token sayıları toplanabilir bir ölçü değildir. Toplamla hesap yapan bir paketleyici bu örnekte fazla saydığı için yalnızca gereğinden küçük parçalar üretir, ama başka bir metinde ve başka bir tokenizer'la eksik sayıp sınırı aşabilir. Kesin sonuç için birleştirilmiş metni sayın.

::: tip Akılda tutun
Token pencereleri eşit token'lık parçalar üretir ama sınırları rastgeledir ve bayt düzeyindeki tokenizer'larda karakterlerin ortasına düşebilir. Sınırı metinde (bölüm, paragraf, cümle) seçip token'ı yalnızca ölçmek için kullanmak, hem modelin sınırına uyar hem de metni bozmaz.
:::

## Hangi tokenizer?

Parçayı ölçtüğünüz tokenizer, parçayı okuyacak modelin tokenizer'ı olmalıdır. Bir RAG hattında bu model öncelikle gömme modelidir, çünkü sınırı aşan bir parçayı sessizce kesen odur ([Belge gömme vektörleri](../16-embeddings-and-vector-databases/document-embeddings)). OpenAI'nin gömme rehberine göre (Aralık 2026 itibarıyla) `text-embedding-3-small` ve `text-embedding-3-large` modellerinin girdi sınırı 8.192 token'dır ve bu modellerin token'ları `cl100k_base` kodlamasıyla sayılır. Açık modellerde sınır ve tokenizer model kartında yazar; örneğin `all-MiniLM-L6-v2` için sınır 256 alt sözcük parçasıdır ([Gömme modelleri](../16-embeddings-and-vector-databases/embedding-models)).

Yukarıdaki tabloda gördüğünüz gibi aynı Türkçe metin o200k ile 223, cl100k ile 295 token tutuyor. Parçaları o200k ile 512 token'a göre ayarlayıp cl100k kullanan bir modelle gömerseniz, bu oranla bir parça yaklaşık 677 cl100k token'ı tutar. Sınıra yakın ayarlanmış bir hatta bu fark parçaların kesilmesine yol açabilir.

İkinci ölçü LLM'in bağlamıdır: getirilen parçaların toplamı, sistem prompt'u ve cevap için ayrılan yer bağlam penceresine sığmalıdır ([Bağlam uzunluğu](../10-large-language-models/context-length)). Gömme modeli ile LLM farklı tokenizer'lar kullanıyorsa, parçayı gömme modelinin tokenizer'ıyla bölün, bağlam bütçesini LLM'in tokenizer'ıyla hesaplayın.

## Özel token'lar

Tokenizer'ların bir de özel token'ları (**special token**) vardır: metnin bittiğini ya da bir mesajın başladığını gösteren, modele yönelik denetim işaretleri. `tiktoken` bu token'ların metin karşılıklarını (örneğin `<|endoftext|>`) varsayılan olarak kabul etmez ve hata verir:

```python
belge = "Belge sonu: <|endoftext|>"
try:
    o200k.encode(belge)
except ValueError as hata:
    print("ValueError:", str(hata).splitlines()[0])
print("düz metin olarak  :", o200k.encode(belge, disallowed_special=()))
print("özel token olarak :", o200k.encode(belge, allowed_special="all"))
```

```text
ValueError: Encountered text corresponding to disallowed special token '<|endoftext|>'.
düz metin olarak  : [24092, 684, 2391, 84, 25, 464, 91, 419, 1440, 919, 91, 29]
özel token olarak : [24092, 684, 2391, 84, 25, 220, 199999]
```

`disallowed_special=()` ile aynı dize sıradan karakterler gibi birkaç token'a kodlandı. `allowed_special="all"` ile ise tek bir token oldu: 199999, o200k'nın denetim token'ı. LangChain'in `TokenTextSplitter` sınıfı aynı iki parametreyi alır ve varsayılanı tiktoken'ınkiyle aynıdır (`disallowed_special="all"`).

::: danger Belgedeki özel token dizeleri hattı durdurabilir ya da denetim token'ına dönüşebilir
Belgeler, sizin yazmadığınız metinlerdir: bir kullanıcının yüklediği dosya, taranan bir web sayfası ya da bir e-posta. Böyle bir metin `<|endoftext|>` gibi bir dize içerebilir; kasıtlı olarak da konabilir. Varsayılan ayarda tiktoken ve `TokenTextSplitter` bu dizeyle karşılaşınca `ValueError` verir. Hata yakalanmazsa, tek bir belge bütün indeksleme işini durdurur. Bu hatayı susturmak için `allowed_special="all"` kullanmak daha kötüdür: belgedeki dize gerçek bir denetim token'ına dönüşür. Token kimliklerini doğrudan bir modele veren hatlarda (örneğin kendi çalıştırdığınız bir modelde), belgenin yazarı modelin "metin bitti" gibi denetim işaretlerini kendi seçtiği yere koyabilir.

**Düzeltme:** Belge metnini kodlarken `disallowed_special=()` verin; `TokenTextSplitter` kullanıyorsanız aynı parametreyi ona da verin. Belge metninde `allowed_special` parametresini hiçbir zaman kullanmayın; o parametre yalnızca sizin kodunuzun kendisinin eklediği işaretler içindir. **Neden işe yarar:** `disallowed_special=()` ile tokenizer bu dizeleri ayrı bir kontrolden geçirmez, onları sıradan karakterler olarak baytlarından kodlar. Yukarıdaki çıktıda görüldüğü gibi sonuç denetim token'ını içermez ve hata da çıkmaz; belge hem güvenli hem eksiksiz indekslenir.
:::

## Tuzaklar

::: warning İngilizce kestirmeyle Türkçe sınır hesaplamak
"Bir token yaklaşık 4 karakter" kuralı İngilizce için verilmiş bir kestirmedir. Örnek metinde bu kural 178 token tahmin etti; gerçek sayı o200k ile 223, cl100k ile 295. Sınırı kestirmeyle değil, modelin tokenizer'ıyla ölçün.
:::

::: warning Varsayılan kodlamayı kontrol etmeden kullanmak
`TokenTextSplitter` ve `RecursiveCharacterTextSplitter.from_tiktoken_encoder` (langchain-text-splitters 1.2.0) kodlama belirtilmezse gpt2 kullanır. gpt2, ne OpenAI'nin güncel gömme modellerinin kodlamasıdır ne de Türkçe için uygundur; token pencerelerinde karakterleri ikiye bölebilir. Kodlamayı her zaman açıkça yazın ve parçalarda `�` karakteri olup olmadığını indekslemeden önce kontrol edin.
:::

::: warning Parçaya eklenen metni hesaba katmamak
Parçanın başına belge başlığı, bölüm yolu ya da bağlam cümlesi eklediyseniz ([Bağlamsal parçalama](./contextual-chunking)), gömme modeline giden metin parçanın kendisinden uzundur. Sınırı, modele giden son metin üzerinden ölçün.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Token tabanlı parçalama | token-based chunking | Parça boyutunu modelin token'larıyla ölçerek bölmek. |
| Kodlama | encoding | Bir tokenizer'ın sözlüğü ve kuralları; `cl100k_base`, `o200k_base`, `gpt2` gibi. |
| Kodlamak, geri çözmek | encode, decode | Metni token kimliklerine, token kimliklerini metne çevirmek. |
| Token penceresi | token window | Token listesinden kesilen, sabit sayıda token'lık dilim. |
| Bayt düzeyinde BPE | byte-level BPE | Token'ları UTF-8 baytlarından kuran BPE; bir karakter birden çok token'a bölünebilir. |
| Değiştirme karakteri | replacement character | Çözülemeyen baytların yerine konan `�` (U+FFFD) karakteri. |
| Özel token | special token | Metin sonu gibi denetim işaretleri için ayrılmış token. |

## Özet

::: tip Özet
- Gömme modellerinin ve LLM'lerin sınırları token'la verilir; token tabanlı parçalama boyutu doğrudan bu birimle ölçer.
- Örnek metin 712 karakter ve 110 sözcük; o200k ile 223, cl100k ile 295 token. İngilizce çevirisi daha uzun olduğu halde 190 ve 192 token tuttu. "4 karakter = 1 token" kestirmesi Türkçede tutmuyor.
- Token pencereleri kodla, kes, geri çöz adımlarıyla çalışır; sınırlar sözcüklerin ve cümlelerin ortasına düşer.
- Bayt düzeyindeki BPE'de sınır bir karakterin ortasına düşebilir. `TokenTextSplitter`'ın varsayılan gpt2 kodlaması örnek metinde "Ç" harfini ikiye böldü; o200k ve cl100k ile bu metinde böyle bir sınır çıkmadı.
- Daha sağlam yol, sınırı metinde seçip token'ı ölçmek için kullanmaktır; token sayısını parçaların toplamından değil, birleştirilmiş metinden hesaplayın.
- Parçayı, onu okuyacak gömme modelinin tokenizer'ıyla ölçün. Belge metnini `disallowed_special=()` ile kodlayın; `allowed_special="all"` belge metninde hiç kullanılmamalı.
:::

## Kaynaklar

- [OpenAI Help Center: What are tokens and how to count them?](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)
- [OpenAI: Embeddings rehberi](https://developers.openai.com/api/docs/guides/embeddings)
- [Petrov ve arkadaşları (2023): Language Model Tokenizers Introduce Unfairness Between Languages (arXiv)](https://arxiv.org/abs/2305.15425)
- [tiktoken (GitHub)](https://github.com/openai/tiktoken)
- [LangChain: langchain-text-splitters kaynak kodu, base.py (GitHub)](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py)
