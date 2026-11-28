---
title: Bilgi grafıyla RAG (Knowledge Graph RAG)
description: Hazır bir bilgi grafını RAG'de kullanmak ve metinden graf kuran GraphRAG'den farkı, varlık bağlama ve Türkçe ekler, varlıktan başlayan adım ve bütçe sınırlı alt graf getirme, üçlüleri metne çevirmek, Wikidata'da çalıştırılmış bir SPARQL sorgusu, Cypher ve parametreler, neo4j-graphrag kütüphanesindeki Text2CypherRetriever, LLM'in ürettiği graf sorgusunu kodla doğrulamak, eksik bilgi ile yanlış bilgi ayrımı, salt okuma kullanıcısı ve alt grafta yetki filtresi.
---

# Bilgi grafıyla RAG (Knowledge Graph RAG)

Birçok kurumun elinde zaten yapılandırılmış bilgi vardır: kim kimin yöneticisi, hangi ürün hangi parçalardan oluşur, hangi ilaç hangi ilaçla etkileşir. Bu bilgi bir bilgi grafında, düğümler ve etiketli kenarlar olarak tutulur. Böyle bir graf varken cevabı belgelerdeki serbest metinden çıkarmaya çalışmak hem gereksiz hem risklidir; olgu zaten kesin biçimde yazılıdır. Bilgi grafıyla RAG, sorunun gerektirdiği olguları hazır bir graftan getirip prompt'a ekler. Bu sayfada grafın içinden bağlam getirmenin iki yolunu, sorudaki adları graf düğümlerine bağlamayı ve bir LLM'in ürettiği graf sorgusunu çalıştırmadan önce nasıl doğrulayacağınızı göreceksiniz.

::: info Bu konuda
- Hazır graf ile metinden kurulan graf
- İki yol: alt graf getirme ve metinden sorguya
- Varlık bağlama
- Python ile alt graf getirme
- Metinden sorguya: SPARQL ve Cypher
- Üretilen sorguyu doğrulamak
- Graf sonucunu bağlama koymak
- Tuzaklar ve güvenlik
:::

## Hazır graf ile metinden kurulan graf

Bilgi grafının yapı taşlarını, yani özne, yüklem ve nesneden oluşan üçlüleri (**triples**), RDF'i ve SPARQL'i [Bilgi grafları](../03-fundamentals/knowledge-graphs) sayfasında gördünüz. Graflar üzerinde gezinerek getirmenin genel fikri ise [Graf tabanlı getirme](./graph-based-retrieval) sayfasında anlatıldı.

Bu bölümde graflarla ilgili iki farklı durum vardır ve ikisini ayırmak önemlidir:

- **Graf metinden kurulur.** Elinizde yalnızca belgeler vardır ve bir LLM bu belgelerden varlıkları ve ilişkileri çıkararak bir graf oluşturur. [GraphRAG yaklaşımı](./graphrag) ve [LightRAG yaklaşımı](./lightrag) böyledir. Graftaki her bilgi, çıkarma adımının doğruluğu kadar güvenilirdir.
- **Graf hazırdır.** Wikidata gibi açık bir bilgi grafı ya da şirketin kendi veritabanından beslenen bir organizasyon grafı, ürün kataloğu veya bir Neo4j veritabanı vardır. Bilgi insanlar ya da kurumsal sistemler tarafından girilmiştir ve belirli bir şemaya uyar. Bu sayfa bu durumla ilgilidir.

Pan ve arkadaşlarının LLM'ler ile bilgi graflarını birleştirme yollarını sınıflandıran derlemesi ("Unifying Large Language Models and Knowledge Graphs: A Roadmap", IEEE TKDE, 2024) üç çerçeve tanımlar: bilgi grafıyla güçlendirilmiş LLM'ler, LLM ile güçlendirilmiş bilgi grafları ve ikisinin birbirini karşılıklı geliştirdiği düzenler. Bu sayfadaki yöntem birinci gruba girer: graf, LLM'in çıkarım anında kullandığı bir bilgi kaynağıdır.

::: tip Akılda tutun
GraphRAG belgelerden bir graf **üretir**. Bilgi grafıyla RAG hazır bir grafı **sorgular**. Olgunun hazır bir grafta kesin biçimde yazılı olduğu yerde, onu serbest metinden çıkarmaya çalışmayın.
:::

## İki yol: alt graf getirme ve metinden sorguya

Hazır bir graftan bağlam getirmenin iki temel yolu vardır.

<RagKnowledgeGraphRagPathsDiagram />

**1. Varlıktan alt grafa.** Sorudaki adlar graf düğümlerine bağlanır, bu düğümlerin çevresinden belirli sayıda adım içindeki üçlüler toplanır ve metne çevrilip prompt'a eklenir. Cevabı yine LLM bulur, ama bu kez kanıtı belge parçaları değil üçlülerdir. Bu yol esnektir ve sorunun tam olarak nasıl sorulacağını bilmeyi gerektirmez, ama bağlama gereğinden fazla üçlü girebilir.

**2. Metinden sorguya.** LLM, grafın şemasını ve birkaç örneği görerek sorudan bir graf sorgusu (SPARQL ya da Cypher) üretir. Sorgu çalıştırılır ve dönen satırlar LLM'e verilir. Bu yol kesindir: "Elif Kaya'nın yöneticisinin ofisi" sorusu tek bir sorguyla tam olarak cevaplanır. Ama modelin ürettiği bir sorguyu veritabanında çalıştırmak, aşağıda göreceğiniz gibi ciddi bir güvenlik kararıdır. Aynı fikrin ilişkisel veritabanları için olanı [SQL ile RAG](./sql-rag) sayfasında.

Gao ve arkadaşlarının [Modüler RAG](./modular-rag) çalışmasında "metinden Cypher'a" (**text-to-Cypher**), getirme öncesi modülün "sorgu kurma" alt modülünde, metinden SQL'e ile yan yana sayılır.

## Varlık bağlama

İki yolun da ilk adımı, sorudaki adın graftaki hangi düğüm olduğunu bulmaktır. Buna varlık bağlama (**entity linking**) denir. Görünüşte basittir ama üç zorluğu vardır:

- **Ekler.** Türkçede ad, soruda çoğu zaman ekli geçer: "Elif Kaya'nın", "Ankara'da", "Levent ofisindeki". Kesme işaretiyle ayrılan ekleri atmak kolaydır; "ofisindeki" gibi kesme işareti almayan eklerde ise takma ad listesine ya da kök bulmaya ihtiyaç vardır.
- **Takma adlar.** Aynı kişi "Elif Kaya", "Elif Hanım" ya da "E. Kaya" diye anılabilir. Grafın her düğümü için bilinen adların bir listesi tutulur. Wikidata da her varlık için bir etiket ve birden çok "diğer ad" tutar.
- **Belirsizlik.** "Ankara" bir şehir de olabilir, bir futbol kulübü de. Kimlik sorunu [Bilgi grafları](../03-fundamentals/knowledge-graphs) sayfasında anlatıldı. Soru birden çok düğüme bağlanabiliyorsa, bağlamdaki öteki sözcüklere bakılır ya da kullanıcıya sorulur.

## Python ile alt graf getirme

Aşağıdaki kod, şirketin hazır bilgi grafından küçük bir kesitle çalışıyor. `varlik_bagla` sorudaki sözcüklerin kesme işaretinden sonraki eklerini atıyor ve önce iki, sonra tek sözcüklü adayları takma ad tablosunda arıyor. `alt_graf` bağlanan düğümlerden başlayarak genişlik öncelikli arama yapıyor ve en fazla `adim` uzaklıktaki üçlüleri, toplam `butce` üçlüyü geçmeyecek biçimde topluyor. Genişlik öncelikli arama [Genişlik öncelikli arama](../03-fundamentals/breadth-first-search) sayfasında anlatılıyor.

```python
from collections import deque

# Şirketin hazır bilgi grafından küçük bir kesit: (özne, yüklem, nesne).
UCLULER = [
    ("Elif Kaya", "yöneticisi", "Murat Demir"),
    ("Elif Kaya", "ekibi", "Ödeme Ekibi"),
    ("Murat Demir", "çalışır", "Levent Ofisi"),
    ("Murat Demir", "ekibi", "Platform Ekibi"),
    ("Levent Ofisi", "şehri", "İstanbul"),
    ("Ödeme Ekibi", "projesi", "Hızlı Ödeme"),
    ("Platform Ekibi", "projesi", "Bulut Geçişi"),
    ("Ayşe Yılmaz", "yöneticisi", "Murat Demir"),
]
TAKMA_ADLAR = {"elif kaya": "Elif Kaya", "elif hanım": "Elif Kaya",
               "murat demir": "Murat Demir", "levent": "Levent Ofisi"}


def varlik_bagla(soru):
    """Sorudaki adları graf düğümlerine bağlar; Türkçe eki kesme işaretinden atar."""
    sozcukler = [s.split("'")[0] for s in soru.lower().replace("?", "").split()]
    bulunan = []
    for n in (2, 1):  # önce iki sözcüklü, sonra tek sözcüklü adları dene
        for i in range(len(sozcukler) - n + 1):
            aday = " ".join(sozcukler[i:i + n])
            if aday in TAKMA_ADLAR and TAKMA_ADLAR[aday] not in bulunan:
                bulunan.append(TAKMA_ADLAR[aday])
    return bulunan


def alt_graf(baslangic, adim, butce):
    """Başlangıç düğümlerinden en fazla `adim` uzaklıktaki üçlüleri, bütçe kadar toplar."""
    gorulen, secilen = set(baslangic), []
    kuyruk = deque((d, 0) for d in baslangic)
    while kuyruk and len(secilen) < butce:
        dugum, uzaklik = kuyruk.popleft()
        if uzaklik == adim:
            continue
        for u in UCLULER:
            if dugum in (u[0], u[2]) and u not in secilen and len(secilen) < butce:
                secilen.append(u)
                komsu = u[2] if u[0] == dugum else u[0]
                if komsu not in gorulen:
                    gorulen.add(komsu)
                    kuyruk.append((komsu, uzaklik + 1))
    return secilen


soru = "Elif Kaya'nın yöneticisi hangi ofiste çalışıyor?"
varliklar = varlik_bagla(soru)
print("bağlanan varlıklar:", varliklar)
for adim, butce in [(1, 10), (2, 10), (2, 4)]:
    secilen = alt_graf(varliklar, adim, butce)
    print(f"\n{adim} adım, bütçe {butce}: {len(secilen)} üçlü")
    for o, y, n in secilen:
        print(f"  ({o}) -[{y}]-> ({n})")
```

```text
bağlanan varlıklar: ['Elif Kaya']

1 adım, bütçe 10: 2 üçlü
  (Elif Kaya) -[yöneticisi]-> (Murat Demir)
  (Elif Kaya) -[ekibi]-> (Ödeme Ekibi)

2 adım, bütçe 10: 6 üçlü
  (Elif Kaya) -[yöneticisi]-> (Murat Demir)
  (Elif Kaya) -[ekibi]-> (Ödeme Ekibi)
  (Murat Demir) -[çalışır]-> (Levent Ofisi)
  (Murat Demir) -[ekibi]-> (Platform Ekibi)
  (Ayşe Yılmaz) -[yöneticisi]-> (Murat Demir)
  (Ödeme Ekibi) -[projesi]-> (Hızlı Ödeme)

2 adım, bütçe 4: 4 üçlü
  (Elif Kaya) -[yöneticisi]-> (Murat Demir)
  (Elif Kaya) -[ekibi]-> (Ödeme Ekibi)
  (Murat Demir) -[çalışır]-> (Levent Ofisi)
  (Murat Demir) -[ekibi]-> (Platform Ekibi)
```

Kodu ve sonuçları birlikte okuyalım:

- `s.split("'")[0]` "kaya'nın" sözcüğünü "kaya"ya indiriyor; böylece "elif kaya" ikilisi takma ad tablosunda bulunuyor.
- `deque` iki uçtan hızlı ekleme ve çıkarma yapılabilen bir kuyruktur; `popleft` en eski elemanı alır. Kuyruğa her düğüm, başlangıca uzaklığıyla birlikte konuyor ve `adim` sınırına ulaşan düğümün komşularına bakılmıyor.
- **1 adım** yetmiyor: Elif Kaya'nın yöneticisi bulunuyor, ama yöneticinin ofisi bir adım daha uzakta.
- **2 adım, bütçe 10** cevabı içeriyor ("Murat Demir çalışır Levent Ofisi"), ama yanında soruyla ilgisiz iki üçlü de geliyor: Ayşe Yılmaz'ın yöneticisi ve Ödeme Ekibi'nin projesi. Gerçek bir grafta bir düğümün yüzlerce komşusu olabilir; iki adım bile binlerce üçlü demektir.
- **2 adım, bütçe 4** cevabı koruyor ve ilgisiz üçlülerin ikisini dışarıda bırakıyor. Burada bütçeyi genişlik öncelikli sıra belirledi; gerçek sistemlerde üçlüler soruyla ilgilerine göre de sıralanır, örneğin ilişki adının sorudaki sözcüklerle benzerliğine göre.

<RagKnowledgeGraphRagHopsDiagram />

Üçlüleri bağlama koymanın en basit yolu, çıktıdaki gibi `(özne) -[yüklem]-> (nesne)` satırlarıdır. Her satır kısa ve kesindir, bu yüzden aynı bilgi bir belge paragrafından çok daha az token tutar. Bağlam bütçesinin genel hesabı [Bağlamı birleştirme](./context-assembly) sayfasında.

::: tip Akılda tutun
Alt graf getirmede iki ayar vardır: kaç adım gidileceği ve en fazla kaç üçlü alınacağı. Adım sayısı cevabın ulaşılabilir olmasını, bütçe ise bağlamın gürültüyle dolmamasını sağlar.
:::

## Metinden sorguya: SPARQL ve Cypher

İkinci yolda LLM bir graf sorgu dili yazar. Bilgi grafları için iki yaygın dil vardır. SPARQL, RDF graflarının W3C standardı sorgu dilidir ve Wikidata gibi açık graflarda kullanılır; [Bilgi grafları](../03-fundamentals/knowledge-graphs) sayfasında tanıttık. Cypher ise Neo4j gibi özellik grafı (**property graph**) veritabanlarının dilidir: düğümler ve kenarlar etiket ve özellik taşır, sorgular `(düğüm)-[:İLİŞKİ]->(düğüm)` biçiminde çizilir.

**SPARQL, Wikidata (4 Aralık 2026).** Aşağıdaki sorgu Türkiye'nin (`wd:Q43`) sınır komşusu olan (`wdt:P47`) ve türü ülke olan (`wdt:P31 wd:Q6256`) varlıkları Türkçe etiketleriyle istiyor.

```sparql
SELECT ?komsu ?komsuLabel WHERE {
  wd:Q43 wdt:P47 ?komsu .
  ?komsu wdt:P31 wd:Q6256 .
  SERVICE wikibase:label { bd:serviceParam wikibase:language "tr". }
}
ORDER BY ?komsuLabel
```

Sorguyu bir dosyaya yazıp Wikidata'nın herkese açık sorgu servisine şu komutla gönderdik:

```bash
curl -s -G https://query.wikidata.org/sparql \
  --data-urlencode query@komsular.rq \
  -H 'Accept: application/sparql-results+json' \
  -A 'ornek-istemci/0.1'
```

JSON cevabındaki kimlikleri ve etiketleri satır satır yazdırınca şunu gördük:

```text
Q227 Azerbaycan
Q219 Bulgaristan
Q399 Ermenistan
Q230 Gürcistan
Q796 Irak
Q858 Suriye
Q41 Yunanistan
Q794 İran
```

Wikidata canlı bir graftır; aynı sorgu başka bir gün farklı sonuç verebilir. Bu sonuç LLM'e "Türkiye'nin kara komşuları" sorusu için bağlam olarak verildiğinde, model listeyi hafızasından değil, kaynağı belli sekiz satırdan kurar. `-A` seçeneği isteğe bir istemci adı (**User-Agent**) ekler. Herkese açık bir servise otomatik istek gönderen bir programın kendini böyle tanıtması iyi bir alışkanlıktır.

**Cypher (Cypher 25 kılavuzu, Aralık 2026).** Aynı "yöneticinin ofisi" sorusu, şirketin Neo4j grafında şöyle yazılabilir. Etiket ve ilişki adları bu sayfanın örnek şemasıdır; sorguyu çalıştırmadık, sözdizimi kılavuzdaki MATCH ve parametre örneklerini izler.

```cypher
MATCH (:Calisan {ad: $ad})-[:YONETICISI]->(y:Calisan)-[:CALISIR]->(o:Ofis)
RETURN y.ad AS yonetici, o.ad AS ofis
```

`$ad` bir parametredir: değer sorgu metnine yazılmaz, sorguyla birlikte ayrıca gönderilir (`{"ad": "Elif Kaya"}`). Bu, SQL'deki parametreli sorguların karşılığıdır ve aşağıdaki doğrulamada önemli bir rol oynar.

**neo4j-graphrag kütüphanesi.** Neo4j'nin Python için yayımladığı `neo4j-graphrag` paketinin (PyPI'da Aralık 2026 itibarıyla son sürüm 1.24.0) belgelerinde `Text2CypherRetriever` adlı bir getirici vardır. Getirici bir sürücü (`driver`), bir LLM (`llm`), isteğe bağlı bir şema metni (`neo4j_schema`) ve isteğe bağlı örnekler (`examples`) alır; `retriever.search(query_text=...)` çağrısı sorudan bir Cypher sorgusu üretir, onu veritabanında çalıştırır ve sonuçları döndürür. Şema metni düğüm özelliklerini, ilişki özelliklerini ve `(:Person)-[:ACTED_IN]->(:Movie)` biçimindeki ilişkileri listeler; örnekler ise `USER INPUT: '<soru>' QUERY: <Cypher>` biçimindeki metinlerdir. Belgeler, üretilen sorgunun sözdizimsel olarak doğru olacağının garanti olmadığını ve çalıştırılamazsa `Text2CypherRetrievalError` hatası verildiğini belirtir. Güvenlik konusunda ise sayfada bir yönlendirme yoktur; bu denetimi sizin kurmanız gerekir.

## Üretilen sorguyu doğrulamak

Bir LLM'in ürettiği sorguyu doğrudan veritabanında çalıştırmak, kullanıcıya veritabanında istediğini yazma yetkisi vermeye yakındır. Model yanlışlıkla, ya da prompt'una sızmış bir talimatla, veri silen ya da gizli bir alanı okuyan bir sorgu üretebilir. Bu yüzden sorgu, çalıştırılmadan önce kodla denetlenir.

Aşağıdaki doğrulayıcı beş kuralı sırayla uyguluyor: sorgu `MATCH` ile başlamalı; yazma ya da prosedür çağırma sözcükleri (`CREATE`, `DELETE`, `SET`, `CALL` gibi) bulunmamalı; değerler sorgu metnine gömülmemeli, parametre olarak gelmeli; kullanılan etiketler ve ilişki türleri şemada bulunmalı; sonuç sayısı sınırlı olmalı (`LIMIT` yoksa eklenir). Üretilen sorgular gerçek bir modelden değil, **elle yazıldı**.

```python
import re

ETIKETLER = {"Calisan", "Ofis", "Ekip"}
ILISKILER = {"YONETICISI", "CALISIR", "EKIBI"}
YASAK = r"\b(CREATE|MERGE|DELETE|DETACH|SET|REMOVE|DROP|CALL|LOAD|FOREACH)\b"
EN_FAZLA = 100


def dogrula(sorgu):
    """Modelin ürettiği Cypher sorgusunu çalıştırmadan önce denetler."""
    if not sorgu.upper().startswith("MATCH"):
        return None, "MATCH ile başlamıyor"
    if re.search(YASAK, sorgu, re.IGNORECASE):
        return None, "yazma ya da prosedür sözcüğü var"
    if re.search(r"'[^']*'|\"[^\"]*\"", sorgu):
        return None, "değer sorgu metnine gömülmüş, parametre ($ad) kullanılmalı"
    for etiket in re.findall(r"\(\w*:(\w+)", sorgu):
        if etiket not in ETIKETLER:
            return None, f"şemada olmayan etiket: {etiket}"
    for iliski in re.findall(r"\[\w*:(\w+)", sorgu):
        if iliski not in ILISKILER:
            return None, f"şemada olmayan ilişki: {iliski}"
    sinir = re.search(r"\bLIMIT\s+(\d+)\s*$", sorgu, re.IGNORECASE)
    if sinir is None:
        sorgu += f" LIMIT {EN_FAZLA}"
    elif int(sinir.group(1)) > EN_FAZLA:
        return None, "LIMIT çok büyük"
    return sorgu, "geçti"


# SAHTE text-to-Cypher modelinin ürettiği sorgular: ELLE YAZILDI.
URETILEN = [
    "MATCH (c:Calisan {ad: $ad})-[:YONETICISI]->(y:Calisan)-[:CALISIR]->(o:Ofis) "
    "RETURN y.ad, o.ad LIMIT 5",
    "MATCH (c:Calisan) DETACH DELETE c",
    "MATCH (c:Calisan {ad: 'Elif Kaya'}) RETURN c.maas",
    "MATCH (c:Calisan)-[:MAASI]->(m) RETURN m",
    "MATCH (c:Calisan)-[:EKIBI]->(e:Ekip {ad: $ekip}) RETURN c.ad",
]
for sorgu in URETILEN:
    sonuc, neden = dogrula(sorgu)
    print(f"{neden}\n    {sonuc or sorgu}")
```

```text
geçti
    MATCH (c:Calisan {ad: $ad})-[:YONETICISI]->(y:Calisan)-[:CALISIR]->(o:Ofis) RETURN y.ad, o.ad LIMIT 5
yazma ya da prosedür sözcüğü var
    MATCH (c:Calisan) DETACH DELETE c
değer sorgu metnine gömülmüş, parametre ($ad) kullanılmalı
    MATCH (c:Calisan {ad: 'Elif Kaya'}) RETURN c.maas
şemada olmayan ilişki: MAASI
    MATCH (c:Calisan)-[:MAASI]->(m) RETURN m
geçti
    MATCH (c:Calisan)-[:EKIBI]->(e:Ekip {ad: $ekip}) RETURN c.ad LIMIT 100
```

Beş sorgunun sonuçları:

- **Birinci sorgu** bütün kuralları geçiyor ve kendi `LIMIT 5` sınırıyla çalışabilir.
- **İkinci sorgu** bütün çalışanları siliyor. `\b` sözcük sınırı demektir; böylece `DELETE` tek başına bir sözcük olarak arandığında yakalanıyor, `re.IGNORECASE` ise küçük harfle yazılmış `delete`'i de yakalıyor.
- **Üçüncü sorgu** kişinin adını tırnak içinde sorgu metnine yazmış. Bu yasaklanıyor, çünkü sorgu metnine giren her değer, sorgunun yapısını değiştirebilecek bir enjeksiyon noktasıdır. Değerler yalnızca `$ad` gibi parametrelerle gelmeli ve parametre değerleri, modelin değil, varlık bağlama adımının bulduğu düğüm adları olmalıdır.
- **Dördüncü sorgu** şemada olmayan bir ilişkiyi (`MAASI`) kullanıyor. Model şemayı yanlış hatırlamış ya da şemada olmayan bir şeyi uydurmuş olabilir; iki durumda da sorgu çalıştırılmaz.
- **Beşinci sorgu** geçerli, ama sonuç sayısı sınırsız. Doğrulayıcı sonuna `LIMIT 100` ekliyor; böylece tek bir soru, bir ekibin binlerce çalışanını bağlama dökemez.

Bu doğrulayıcı bir öğretim örneğidir ve eksikleri vardır: özellik adlarını (`c.maas`) denetlemez, `[:A|B]` gibi çoklu ilişki türlerini ve yorum satırlarını tanımaz. Gerçek bir sistemde düzenli ifadeler yerine bir Cypher ayrıştırıcısı kullanın ve özellik adlarını da bir izin listesiyle sınırlayın. Neo4j'de sorgunun başına `EXPLAIN` eklemek, Cypher kılavuzuna göre sorguyu çalıştırmadan yalnızca planlar; sözdizimi hatasını sorgu çalışmadan yakalamak için kullanılabilir.

::: tip Akılda tutun
LLM'in ürettiği bir graf sorgusunu, kullanıcının yazdığı bir sorgu gibi düşünün: çalıştırmadan önce yapısını, şemaya uygunluğunu ve sınırlarını kodla denetleyin. Değerleri her zaman parametre olarak geçirin.
:::

## Graf sonucunu bağlama koymak

Graftan dönen satırlar LLM'e verilmeden önce okunur bir biçime çevrilir. Birkaç alışkanlık cevabın kalitesini artırır:

- **Kimlikleri koruyun.** Her satırla birlikte düğümün kimliğini (Wikidata'da `Q227`, Neo4j'de bir kimlik özelliği) verin ve modelden cevabındaki her olgu için bu kimliği göstermesini isteyin. Böylece cevaptaki olgu graftaki kayda geri izlenebilir; atıfların genel hali [Kaynak gösterme](./source-attribution) sayfasında.
- **Boş sonucu açıkça söyleyin.** Sorgu hiç satır döndürmezse, bağlama "grafta bu soruya uyan kayıt bulunamadı" yazın. Boş bir bağlam, modeli kendi bilgisinden cevap üretmeye iter.
- **Graf ile belgeleri birleştirin.** Graf olguları tutar, belgeler açıklamaları ve gerekçeleri. "Elif Kaya'nın yöneticisi kim ve izin politikası ne diyor?" gibi bir soru ikisini birden ister. Vektör araması, graf ve yapılandırılmış veriyi tek cevapta birleştirmek [Hibrit RAG](./hybrid-rag) sayfasının konusudur.

::: warning Grafta olmaması, yanlış olması demek değildir
Bir bilgi grafı hiçbir zaman eksiksiz değildir. Grafta "Murat Demir'in ofisi" kaydı yoksa, bu Murat Demir'in bir ofisi olmadığı anlamına gelmez; yalnızca kaydın girilmediği anlamına gelebilir. Modelin boş sonucu "hayır" diye yorumlamasını engelleyin: prompt'ta, grafta bulunmayan bilginin "kayıt yok" olarak bildirilmesini isteyin ve cevap biçimini buna göre denetleyin.
:::

::: warning Graf da eskiyebilir
Hazır graflar onları besleyen sistemler kadar günceldir. Organizasyon grafı insan kaynakları sistemiyle her gece eşitleniyorsa, sabah yapılan bir atama akşama kadar grafta görünmez. Graftan gelen her olguyla birlikte kaydın son güncellenme zamanını da bağlama koyun; zamanla ilgili sorular [Zamana duyarlı RAG](./temporal-rag) sayfasında.
:::

## Güvenlik

::: danger Modelin yazdığı sorguyu yazma yetkisi olan kullanıcıyla çalıştırmayın
Yukarıdaki doğrulayıcı, ilk savunma hattıdır ama tek savunma olamaz: düzenli ifadeler atlatılabilir. Asıl güvence veritabanı tarafındadır. Text-to-Cypher sorgularını yalnızca okuma yetkisi olan ayrı bir veritabanı kullanıcısıyla çalıştırın. Neo4j'nin işletim kılavuzu (Aralık 2026) bunun için yerleşik bir `reader` rolü tanımlar; kılavuz bu rolleri Enterprise sürümü ve bazı AuraDB katmanları için listeler. Python sürücüsünün okuma işlemleri için sunduğu `execute_read` ise bir güvenlik önlemi değildir: sürücünün belgeleri, okuma kipinde gönderilen bir yazma sorgusunun reddedileceğine dair bir güvenlik garantisi olmadığını ve buna erişim denetimi için güvenilmemesi gerektiğini açıkça yazar. Salt okuma kullanıcısı işe yarar, çünkü doğrulayıcı atlatılsa bile veritabanı yazma işlemini kendi yetki sistemiyle reddeder. Sorgulara bir süre sınırı da koyun; böylece çok pahalı bir sorgu veritabanını kilitleyemez.
:::

::: danger Alt graf, kullanıcının görmemesi gereken kişileri de getirir
Python örneğinde Elif Kaya hakkındaki soru, iki adımda Ayşe Yılmaz'ın yöneticisini de bağlama soktu. Grafta maaş, sağlık izni ya da performans notu gibi özellikler varsa, birkaç adımlık bir gezinti soruyu soranın göremeyeceği kişisel bilgileri de toplar. Yetkiyi bağlama girdikten sonra modele "bunu söyleme" diyerek değil, getirme sırasında uygulayın: graf sorgusu kullanıcının yetkisine göre süzülsün (örneğin yalnızca kendi ekibindeki düğümler ve yalnızca izin verilen özellikler), alt graf toplanırken yetkisiz düğümler kuyruğa hiç alınmasın. İşe yarar, çünkü model yalnızca bağlamında olanı söyleyebilir; bağlama girmeyen bir bilgi, en ustaca prompt'la bile cevaba sızamaz. Ayrıntılar [RAG'de üst veri filtreleme](./metadata-filtering) ve [Kurumsal RAG](./enterprise-rag) sayfalarında.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Bilgi grafıyla RAG | knowledge graph RAG | Hazır bir bilgi grafından olgular getirip prompt'a ekleyen RAG. |
| Üçlü | triple | Özne, yüklem ve nesneden oluşan tek bir olgu. |
| Varlık bağlama | entity linking | Sorudaki bir adı graftaki doğru düğüme eşlemek. |
| Alt graf | subgraph | Belirli düğümlerin çevresinden alınan küçük graf parçası. |
| Özellik grafı | property graph | Düğüm ve kenarların etiket ve özellik taşıdığı graf modeli (Neo4j gibi). |
| Metinden Cypher'a | text-to-Cypher | Doğal dildeki soruyu bir LLM ile Cypher sorgusuna çevirmek. |
| Parametreli sorgu | parameterized query | Değerlerin sorgu metnine yazılmadan ayrıca gönderildiği sorgu. |
| Salt okuma kullanıcısı | read-only user | Veritabanında yalnızca okuma yetkisi olan hesap. |

## Özet

::: tip Özet
- Bilgi grafıyla RAG hazır bir grafı sorgular; GraphRAG ve LightRAG ise belgelerden graf üretir. Olgu hazır grafta yazılıysa onu metinden çıkarmayın.
- İki yol vardır: sorudaki varlıklardan başlayıp adım ve üçlü bütçesiyle sınırlı bir alt graf getirmek ya da bir LLM'e sorudan SPARQL veya Cypher sorgusu ürettirmek.
- Varlık bağlama ilk adımdır; Türkçe ekler, takma adlar ve belirsiz adlar ayrıca ele alınmalıdır.
- Üçlüler kısa ve kesin olduğu için bağlamda az yer tutar; ama adım sayısı arttıkça ilgisiz üçlüler hızla çoğalır.
- LLM'in ürettiği sorguyu çalıştırmadan önce yapısını, şemaya uygunluğunu ve sınırını kodla denetleyin; değerleri parametreyle geçirin.
- Graf sorgularını salt okuma kullanıcısıyla çalıştırın; sürücünün okuma kipi bir yetki denetimi değildir. Yetkiyi getirme sırasında uygulayın ve boş sonucu "kayıt yok" olarak bildirin.
:::

## Kaynaklar

- [Pan ve arkadaşları (2024): Unifying Large Language Models and Knowledge Graphs: A Roadmap (arXiv)](https://arxiv.org/abs/2306.08302)
- [Neo4j Cypher kılavuzu: MATCH](https://neo4j.com/docs/cypher-manual/current/clauses/match/)
- [Neo4j Cypher kılavuzu: Execution plans (EXPLAIN ve PROFILE)](https://neo4j.com/docs/cypher-manual/current/planning-and-tuning/execution-plans/)
- [neo4j-graphrag belgeleri: User Guide, RAG](https://neo4j.com/docs/neo4j-graphrag-python/current/user_guide_rag.html)
- [Neo4j Python sürücüsü: Transactions](https://neo4j.com/docs/python-manual/current/transactions/)
- [Neo4j işletim kılavuzu: Built-in roles](https://neo4j.com/docs/operations-manual/current/authentication-authorization/built-in-roles/)
- [PyPI: neo4j-graphrag](https://pypi.org/project/neo4j-graphrag/)
- [Wikidata sorgu servisi](https://query.wikidata.org/)
