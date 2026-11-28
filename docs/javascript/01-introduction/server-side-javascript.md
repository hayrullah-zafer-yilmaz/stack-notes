---
title: Server-Side JavaScript
description: Sunucuda çalışan JavaScript; tarihçesi, yaptığı işler, framework'ler, Node.js / Express / Web standardı fetch handler örnekleri, client-side ile karşılaştırma, güvenlik ve engellemeyen G/Ç.
---

# Server-Side JavaScript

**Server-side JavaScript** (sunucu tarafı JavaScript), kullanıcının cihazında değil, bir **sunucuda** çalışan JavaScript kodudur. Sunucu, başka bilgisayarlardan gelen isteklere yanıt vermek için sürekli açık duran bir bilgisayardır. Sunucudaki JavaScript gelen istekleri karşılar; gerekirse veritabanına, dosyalara ve başka servislere başvurur; sonunda bir yanıt (bir HTML sayfası, JSON verisi ya da bir dosya) üretip geri gönderir.

Dil, tarayıcıdakiyle aynı dildir. Değişen, kodun içinde çalıştığı ortamdır: sunucuda sayfayı temsil eden `document` ya da pencereyi temsil eden `window` yoktur. Onların yerine dosya okumaya yarayan `node:fs`, web sunucusu kurmaya yarayan `node:http` ve çalışan programın kendisini temsil eden `process` gibi araçlar vardır.

::: info Bu konuda
- Server-side JavaScript'in tanımı ve çalışma biçimi
- Tarihçe: Netscape LiveWire'dan Node.js, Deno, Bun ve Cloudflare Workers'a; WinterTC
- Sunucu tarafında JavaScript ile yapılan işler
- Başlıca framework'ler: Express, Fastify, Koa, NestJS, Hono ve full-stack çözümler
- Kod örnekleri: saf `node:http`, Express ve Web standardı `fetch` işleyicisi
- Client-side ile server-side karşılaştırması
- Güvenlik: gizli bilgiler, girdi doğrulama, enjeksiyon saldırıları
- Engellemeyen G/Ç (**non-blocking I/O**), G/Ç'ye bağlı ve işlemciye bağlı işler, `worker_threads`
:::

## Tanım

Bir restoran düşünün. Müşterinin masası **istemcidir** (**client**): sipariş verir ve gelen yemeği görür. Mutfak ise **sunucudur** (**server**): siparişi alır, kilerden malzeme çıkarır, yemeği hazırlar ve masaya gönderir. Müşteri mutfağı görmez, tarifleri bilmez, kilerin anahtarına sahip değildir; yalnızca önüne gelen tabağı görür. Server-side JavaScript bu mutfakta çalışan koddur. Tarayıcıda çalışan, yani masadaki kodu ise [Client-Side JavaScript](./client-side-javascript) konusunda tanımıştınız.

Sunucudaki JavaScript kodunu bir **JavaScript çalışma zamanı** (**JavaScript runtime**) çalıştırır. Çalışma zamanı, JavaScript'i yorumlayıp çalıştıran **motorun** (**engine**) ve bu motorun etrafına eklenmiş dosya, ağ, zamanlayıcı gibi araçların bütünüdür. Sunucu tarafında en yaygın çalışma zamanı **Node.js**'tir; **Deno**, **Bun** ve **Cloudflare Workers** da yaygın alternatiflerdir. Bu çalışma zamanları sizin kontrolünüzdeki bir makinede çalışır: fiziksel bir sunucu, buluttaki bir sanal makine, bir **konteyner** (**container**, uygulamayı ihtiyaç duyduğu her şeyle birlikte paketleyen yalıtılmış kutu) ya da bir bulut sağlayıcısının sizin yerinize yönettiği bir ortam.

Sunucudaki kodun tarayıcıdaki koddan üç temel farkı vardır:

- **Kullanıcıya gönderilmez.** Kullanıcı kodun kendisini değil, yalnızca ürettiği yanıtı görür. Bu yüzden parolalar ve gizli anahtarlar sunucuda güvendedir.
- **Makinenin kaynaklarına erişebilir.** Dosya sistemini okuyup yazabilir, **ortam değişkenlerini** (**environment variables**, programa dışarıdan verilen ayarlar) okuyabilir, ağ bağlantıları açabilir, veritabanlarıyla konuşabilir ve başka programları başlatabilir. Tarayıcıdaki kod bunların hiçbirini yapamaz.
- **Aynı anda çok sayıda kullanıcıya hizmet eder.** Tarayıcıdaki kod tek bir kullanıcı içindir. Sunucudaki tek bir program ise aynı anda yüzlerce, binlerce isteği karşılar. Bu yüzden bellek kullanımı, **eşzamanlılık** (**concurrency**, birden çok işin aynı zaman aralığında ilerletilmesi) ve güvenlik çok daha önemlidir.

<ServerRuntimesDiagram />

## Tarihçe

Server-side JavaScript, sanıldığının aksine Node.js ile başlamadı. Dilin doğduğu yıllarda Netscape onu sunucuda da kullanmak istiyordu. Aşağıdaki tabloda geçen bazı terimler şunlardır: **motor**, JavaScript kodunu çalıştıran yazılımdır. **Modül standardı**, kodu dosyalara bölüp dosyaların birbirinden parça almasının kurallarıdır. **Paket yöneticisi** ise başkalarının yazdığı hazır kod paketlerini indirip projenize eklemenizi sağlayan araçtır.

| Yıl | Gelişme |
| --- | --- |
| 1995–1996 | Netscape, **LiveWire** adıyla sunucu tarafı JavaScript'i duyurdu ve **Netscape Enterprise Server** ile sundu. Sayfalar sunucuda JavaScript ile üretilebiliyordu. |
| 1996 | Microsoft'un IIS sunucusundaki **klasik ASP** (**Active Server Pages**), VBScript'in yanında Microsoft'un JavaScript uyarlaması **JScript**'i de destekliyordu. |
| 1997–1998 | Netscape'te Java ile yazılmış JavaScript motoru **Rhino** geliştirildi ve açık kaynak olarak Mozilla'ya geçti. Java dünyasındaki sunucu tarafı JavaScript projeleri (Helma, RingoJS gibi) Rhino üzerine kuruldu. |
| 2008 | **Aptana Jaxer**, Mozilla'nın motoru üzerine kurulu bir "Ajax sunucusu" olarak tarayıcıda ve sunucuda aynı JavaScript'i çalıştırmayı denedi. |
| 2009 | Sunucu tarafı JavaScript için ortak bir modül standardı arayışı olan **CommonJS** (ilk adıyla ServerJS) başladı. **Ryan Dahl**, Google'ın V8 motoru üzerine kurulu **Node.js**'i yayımladı ve JSConf EU konferansında tanıttı. |
| 2010 | Node.js'in paket yöneticisi **npm** yayımlandı; **Express** framework'ü ortaya çıktı. |
| 2014–2015 | Node.js'ten ayrılan **io.js** çatalı 2015'te yeniden Node.js ile birleşti ve Node.js Foundation kuruldu. Vakıf 2019'da JS Foundation ile birleşerek OpenJS Foundation'a dönüştü. |
| 2017 | **Cloudflare Workers** duyuruldu: V8 **izolatları** (**isolates**) üzerinde, dünyanın dört bir yanına dağılmış veri merkezlerinde çalışan JavaScript. Kullanıcıya coğrafi olarak yakın bu veri merkezlerine **edge** denir. |
| 2018 | Ryan Dahl, JSConf EU'daki "10 Things I Regret About Node.js" (Node.js hakkında pişman olduğum 10 şey) konuşmasında **Deno**'yu duyurdu. Deno 1.0 Mayıs 2020'de, Deno 2.0 Ekim 2024'te yayımlandı. |
| 2022 | Jarred Sumner'ın **Bun**'ı beta olarak yayımlandı (Safari'nin JavaScriptCore motoru üzerine, Zig diliyle yazılmış). Bun 1.0 Eylül 2023'te çıktı. Aynı yıl W3C bünyesinde **WinterCG** (Web-interoperable Runtimes Community Group) kuruldu. |
| 2024 | WinterCG, Aralık 2024'te Ecma International'a taşınarak **TC55 (WinterTC)** adını aldı. Amacı, sunucu çalışma zamanlarının ortak bir Web API alt kümesinde (**Minimum Common Web API**) buluşmasıdır. |

Node.js'i başarılı kılan fikir, sunucuda da tarayıcıdaki gibi bir **olay döngüsü** (**event loop**) kullanmasıydı. Olay döngüsü, bir işin bitmesini boş boş beklemek yerine o sırada başka işlere bakmayı sağlayan düzenektir. Bu sayfanın sonunda "Engellemeyen G/Ç" başlığında ayrıntılı anlatılacak.

**İzolat** (**isolate**), V8 motorunun tek bir program içinde birbirinden yalıtılmış çok sayıda küçük JavaScript ortamı çalıştırabilmesidir. Her izolatın kendi belleği vardır ve biri ötekinin verisine erişemez. Cloudflare Workers, binlerce müşterinin kodunu bu sayede aynı makinede güvenle ve hızla çalıştırır.

WinterTC'nin neden önemli olduğunu şöyle açıklayabiliriz: `fetch`, `Request`, `Response`, `URL`, `TextEncoder`, `crypto.subtle`, `ReadableStream` gibi tarayıcıdan tanıdığınız API'ler Node.js'te, Deno'da, Bun'da ve Workers'ta da aynı biçimde çalışırsa, bir çalışma zamanı için yazdığınız kod küçük değişikliklerle ötekilere de taşınabilir.

## Sunucu tarafında JavaScript ile neler yapılır?

- **Web sunucuları ve web uygulamaları**: Gelen istekleri karşılamak, her isteği adresine göre doğru koda göndermek ve HTML ya da JSON döndürmek. İsteği adresine göre doğru koda göndermeye **yönlendirme** (**routing**) denir.
- **API'ler**: Başka programların (bir mobil uygulamanın, tarayıcıdaki bir sayfanın) veri alıp gönderebileceği uç noktalar sunmak. İki yaygın biçim vardır: **REST**, her veri türüne bir adres verir ve HTTP yöntemleriyle (okumak için `GET`, oluşturmak için `POST`...) çalışır. **GraphQL**'de ise istemci tek bir adrese, hangi alanlara ihtiyaç duyduğunu yazdığı bir sorgu gönderir. Apollo Server ve GraphQL Yoga, GraphQL sunucusu kurmaya yarayan araçlardır.
- **Veritabanı erişimi**: PostgreSQL (`pg` paketi), MySQL, SQLite ve MongoDB gibi veritabanlarıyla konuşmak. Prisma, Drizzle, TypeORM ve Sequelize gibi **ORM**'ler (**Object-Relational Mapping**, nesne-ilişkisel eşleme), veritabanı tablolarını koddaki nesnelerle eşleyerek sorgu yazmayı kolaylaştırır.
- **Kimlik doğrulama** (**authentication**) ve **yetkilendirme** (**authorization**): Kimlik doğrulama "Bu kişi kim?" sorusunu, yetkilendirme "Bu kişi bunu yapabilir mi?" sorusunu cevaplar. Bu iş için oturum çerezleri, **JWT** (**JSON Web Token**, sunucunun imzaladığı ve kullanıcıya verdiği bir kimlik belgesi) ve "Google ile giriş yap" gibi akışların altındaki OAuth 2.0 / OpenID Connect kullanılır. Parolalar veritabanına hiçbir zaman olduğu gibi yazılmaz; bcrypt ya da Argon2 gibi algoritmalarla geri çevrilemeyen bir özete dönüştürülür (**hashing**). Passport.js ve Auth.js bu işleri kolaylaştıran kütüphanelerdir.
- **Dosya işlemleri**: Kullanıcının yüklediği dosyaları almak, dosya okumak ve yazmak (`node:fs`), görselleri küçültmek, PDF üretmek.
- **Gerçek zamanlı iletişim**: Normal HTTP'de her yanıtı istemci ister. **WebSocket** ise istemci ile sunucu arasında açık kalan bir hat kurar; sunucu da istediği an veri gönderebilir. Sohbet uygulamaları, canlı bildirimler ve birden çok kişinin aynı belgeyi düzenlediği uygulamalar böyle çalışır (`ws` kütüphanesi, Socket.IO).
- **Sunucu tarafında render** (**Server-Side Rendering**, SSR): React, Vue ya da Svelte ile yazılmış bileşenleri sunucuda HTML'e çevirip tarayıcıya hazır sayfa göndermek. Ayrıntılar: [Client-Side JavaScript](./client-side-javascript).
- **Mikroservisler** (**microservices**) ve **mesaj kuyrukları** (**message queues**): Büyük bir uygulamayı birbiriyle konuşan küçük servislere bölmek ve uzun süren işleri bir kuyruğa koyup arka planda yapmak. RabbitMQ, Kafka ve Redis tabanlı BullMQ bu iş için kullanılır.
- **Zamanlanmış işler** (**scheduled jobs**, cron): Her gece rapor hazırlamak, toplu e-posta göndermek, eski verileri temizlemek.
- **Komut satırı ve derleme araçları**: npm, Vite, webpack, ESLint ve Prettier gibi geliştirici araçlarının neredeyse tamamı Node.js üzerinde çalışan JavaScript programlarıdır. Yani bir web projesinde ön yüz (**frontend**) geliştirirken bile her gün server-side JavaScript çalıştırırsınız.
- **Sunucusuz** (**serverless**) ve **edge** fonksiyonları: Sunucuyu kendiniz kurup yönetmek yerine yalnızca bir fonksiyon yazarsınız; bulut sağlayıcısı onu istek geldikçe çalıştırır ve yük arttıkça çoğaltır. AWS Lambda, Vercel Functions, Netlify Functions, Cloudflare Workers ve Deno Deploy örnektir. "Sunucusuz" adı yanıltıcıdır: sunucu yine vardır, ama onu siz yönetmezsiniz.

## Framework'ler

Bir web sunucusunu sıfırdan yazmak mümkündür (aşağıda bir örneğini göreceksiniz), ama her projede aynı işleri tekrar tekrar yazmak gerekir: adresleri ayırmak, gelen veriyi çözmek, hataları yakalamak. **Framework**, bu ortak işleri hazır sunan ve uygulamanızın iskeletini belirleyen bir yazılım çatısıdır. Kütüphane ile framework arasındaki fark [Vanilla JavaScript](./vanilla-javascript) konusunda anlatılır.

Tablodaki **ara katman** (**middleware**), gelen istek ile o isteği karşılayan son kod arasına giren ve her istekte çalışan küçük fonksiyonlardır. Bir hava alanındaki kontrol noktalarına benzer: her yolcu (istek) uçağa (son koda) varmadan önce sırayla kimlik kontrolünden, bagaj taramasından geçer. **Bağımlılık enjeksiyonu** (**dependency injection**) ise bir parçanın ihtiyaç duyduğu diğer parçaları kendisinin oluşturmak yerine dışarıdan hazır almasıdır.

| Framework | Öne çıkan özelliği | Çalıştığı ortamlar |
| --- | --- | --- |
| **Express** | En yaygın ve en sade framework; ara katman zinciri üzerine kurulu | Node.js (Bun ve Deno'da uyumluluk katmanıyla) |
| **Fastify** | Yüksek performans; gelen ve giden veriyi JSON şemasıyla doğrulama, eklenti sistemi | Node.js |
| **Koa** | Express ekibinden; `async` ara katmanlar, çok küçük çekirdek | Node.js |
| **NestJS** | TypeScript odaklı; Angular'dan esinlenen modül, denetleyici (**controller**) ve bağımlılık enjeksiyonu mimarisi | Node.js (altında Express ya da Fastify) |
| **Hono** | Web standardı `Request` / `Response` üzerine kurulu, çok küçük, birçok çalışma zamanında çalışır | Workers, Deno, Bun, Node.js, Lambda |
| **Next.js / Nuxt / SvelteKit / React Router / Astro** | **Full-stack**: Aynı projede hem sayfalar, SSR hem de API uç noktaları (**endpoints**) | Node.js, edge ve sunucusuz platformlar |

**Full-stack**, bir uygulamanın hem tarayıcıda çalışan ön yüzünü (**frontend**) hem de sunucuda çalışan arka yüzünü (**backend**) kapsayan geliştirme demektir.

## Kod örnekleri

### Saf Node.js: `node:http`

İlk örnek hiçbir paket kurmadan, Node.js'in kendi içindeki `node:http` modülüyle küçük bir web sunucusu kurar. Bu sunucu yalnızca tek bir adrese, `/api/selam` adresine yanıt verir; başka her adres için "Bulunamadı" der.

```js
// sunucu.mjs
import { createServer } from 'node:http' // Node.js'in yerleşik HTTP modülünden createServer'ı al

const sunucu = createServer((istek, yanit) => {               // Her istek geldiğinde bu fonksiyon çalışır
  if (istek.method === 'GET' && istek.url === '/api/selam') { // İstek GET /api/selam mı?
    yanit.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }) // Durum: 200 OK, içerik JSON
    yanit.end(JSON.stringify({ mesaj: 'Merhaba', zaman: new Date().toISOString() })) // Gövdeyi yaz ve gönder
    return                                                    // Bu istekle işimiz bitti
  }

  yanit.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }) // Başka her adres: 404
  yanit.end('Bulunamadı')
})

sunucu.listen(3000, () => {                        // 3000 numaralı kapıdan (port) bağlantı beklemeye başla
  console.log('http://localhost:3000 adresinde dinleniyor')
})
```

Kodu satır satır okuyalım:

1. `import` satırı, Node.js'in içinde hazır gelen `node:http` modülünden `createServer` adlı fonksiyonu alır.
2. `createServer`'a bir fonksiyon verilir. Node.js bu fonksiyonu her istek geldiğinde çağırır ve ona iki nesne verir: `istek` (gelen isteğin bilgileri) ve `yanit` (geri göndereceğimiz yanıt). Böyle "sonra, gerektiğinde çağrılmak üzere" başka bir koda teslim edilen fonksiyonlara **geri çağırma fonksiyonu** (**callback**) denir.
3. `if` satırı isteğin yöntemine (`GET`) ve adresine (`/api/selam`) bakar. İkisi de tutuyorsa `writeHead` ile durum kodunu (200, "başarılı") ve içeriğin türünü yazar. `JSON.stringify` bir JavaScript nesnesini JSON metnine çevirir; `end` bu metni gönderip yanıtı bitirir.
4. Eşleşmeyen her istek, `if` bloğunun altına düşer ve 404 ("bulunamadı") yanıtı alır.
5. `listen(3000, ...)` sunucuyu bilgisayarın 3000 numaralı **portundan** (**port**) dinlemeye başlatır. Port, aynı bilgisayarda çalışan farklı programların bağlantılarını ayıran bir kapı numarasıdır.

Sunucuyu bir terminalde başlatın, başka bir terminalden `curl` komutuyla ona istek gönderin. `curl`, komut satırından HTTP isteği gönderen bir araçtır:

```sh
node sunucu.mjs
# → http://localhost:3000 adresinde dinleniyor

curl http://localhost:3000/api/selam
# → {"mesaj":"Merhaba","zaman":"2026-11-28T10:00:00.000Z"}

curl http://localhost:3000/baska-bir-adres
# → Bulunamadı
```

Dikkat ederseniz `node sunucu.mjs` komutu bitmez; program siz Ctrl + C ile durdurana kadar açık kalır. Normal bir betik son satırına gelince sona erer. `listen` çağrısından sonra ise Node.js'in olay döngüsü yeni bağlantıları beklemeye devam eder; her bağlantı geldiğinde de verdiğiniz geri çağırma fonksiyonunu çalıştırır.

### Express

Aynı türden bir sunucuyu Express ile yazmak çok daha kısadır; çünkü adres ayırma, gelen JSON'u çözme ve yanıt üretme hazır gelir. Express bir npm paketidir, önce projeye kurulması gerekir:

```sh
npm install express
```

Aşağıdaki uygulama bir ürün listesi tutar ve bu liste için üç uç nokta sunar: bütün ürünleri listelemek, tek bir ürünü getirmek ve yeni ürün eklemek.

```js
// app.mjs
import express from 'express'

const app = express()      // Yeni bir Express uygulaması oluştur
app.use(express.json())    // Ara katman: gövdesi JSON olan isteklerde gövdeyi çözüp req.body'ye koy

const urunler = [{ id: 1, ad: 'Klavye' }] // Örnek veri (gerçek uygulamada veritabanında durur)

// 1. GET /api/urunler: bütün ürünleri döndür
app.get('/api/urunler', (req, res) => {
  res.json(urunler)
})

// 2. GET /api/urunler/:id: tek bir ürünü döndür (:id adresin değişken kısmıdır)
app.get('/api/urunler/:id', (req, res) => {
  const urun = urunler.find((u) => u.id === Number(req.params.id)) // id'si eşleşen ürünü ara
  if (!urun) return res.status(404).json({ hata: 'Ürün bulunamadı' }) // Yoksa 404
  res.json(urun)                                                       // Varsa ürünü gönder
})

// 3. POST /api/urunler: yeni ürün ekle
app.post('/api/urunler', (req, res) => {
  const { ad } = req.body ?? {}                    // Gövdedeki "ad" alanını al (gövde yoksa boş nesne)
  if (typeof ad !== 'string' || ad.trim() === '') { // ad bir metin değilse ya da boşsa
    return res.status(400).json({ hata: 'ad alanı zorunludur' }) // 400: hatalı istek
  }
  const yeni = { id: urunler.length + 1, ad: ad.trim() } // Yeni ürünü oluştur (baştaki/sondaki boşlukları at)
  urunler.push(yeni)                                    // Listeye ekle
  res.status(201).json(yeni)                            // 201: oluşturuldu
})

app.listen(3000, () => console.log('http://localhost:3000'))
```

Her `app.get` ya da `app.post` satırı bir **yol** (**route**) tanımlar: "bu yöntemle bu adrese gelen istek için şu fonksiyonu çalıştır". Fonksiyona verilen `req` (**request**, istek) ve `res` (**response**, yanıt) nesneleri, önceki örnekteki `istek` ve `yanit`'in Express'teki karşılıklarıdır. Express onlara `res.json()` ve `res.status()` gibi kullanışlı metotlar ekler. `:id` ile yazılan kısım adresin değişebilen bölümüdür; `/api/urunler/7` isteğinde `req.params.id` değeri `'7'` metni olur. Adresten gelen her şey metin olduğu için `Number(...)` ile sayıya çevrilip karşılaştırılır.

Sunucuyu çalıştırıp istek gönderdiğinizde şu yanıtları alırsınız:

```sh
curl http://localhost:3000/api/urunler
# → [{"id":1,"ad":"Klavye"}]

curl http://localhost:3000/api/urunler/7
# → {"hata":"Ürün bulunamadı"}          (durum kodu 404)

curl -X POST -H 'Content-Type: application/json' -d '{"ad":"  Fare "}' http://localhost:3000/api/urunler
# → {"id":2,"ad":"Fare"}                (durum kodu 201)

curl -X POST -H 'Content-Type: application/json' -d '{}' http://localhost:3000/api/urunler
# → {"hata":"ad alanı zorunludur"}      (durum kodu 400)
```

Üçüncü komuttaki `-X POST` isteğin yöntemini, `-H` bir başlığı, `-d` de gönderilecek gövdeyi belirtir.

`app.use(express.json())` satırı bir **ara katmandır**. Her istek, yol fonksiyonuna ulaşmadan önce bu ara katmandan geçer. Ara katman gövdesi JSON olan isteklerde metni çözer ve sonucu `req.body`'ye koyar. Kayıt tutma (**logging**), kullanıcının giriş yapıp yapmadığını kontrol etme ve CORS başlıkları ekleme gibi bütün isteklerde ortak olan işler de ara katmanlarla yapılır. İsteği karşılayıp yanıt üreten son fonksiyona ise **işleyici** (**handler**) denir.

### Web standardı `fetch` işleyicisi

Üçüncü yaklaşım, tarayıcıdan tanıdığınız `Request` ve `Response` nesnelerini kullanır. İşleyici bir `Request` nesnesi alır ve bir `Response` nesnesi döndürür; o kadar. Bu yazım WinterTC uyumlu çalışma zamanlarında küçük farklarla aynen çalışır:

```js
// handler.js
export default {
  async fetch(request) {                         // Her istekte çalışır, bir Response döndürmelidir
    const url = new URL(request.url)              // Adresi parçalarına ayır

    if (request.method === 'GET' && url.pathname === '/api/selam') {
      const ad = url.searchParams.get('ad') ?? 'dünya'  // ?ad=... varsa onu, yoksa 'dünya'yı al
      return Response.json({ mesaj: `Merhaba, ${ad}!` }) // JSON yanıtı oluştur
    }

    return new Response('Bulunamadı', { status: 404 })
  }
}
```

`/api/selam?ad=Ayşe` isteğine bu işleyici `{"mesaj":"Merhaba, Ayşe!"}`, `/api/selam` isteğine `{"mesaj":"Merhaba, dünya!"}` yanıtını verir. `??` operatörü, solundaki değer yoksa (`null` ya da `undefined` ise) sağındakini kullanır. Ters tırnaklarla yazılan `` `Merhaba, ${ad}!` `` ise içine değer yerleştirilebilen bir metindir; `${ad}` kısmının yerine `ad`'ın değeri gelir. Operatörler ve metinler ilerleyen bölümlerde anlatılacak.

Aynı dosyayı farklı çalışma zamanlarında şöyle başlatırsınız:

::: code-group

```sh [Cloudflare Workers]
# export default { fetch } biçimi Workers'ın modül sözdizimidir
npx wrangler dev handler.js
```

```sh [Deno]
# deno serve, export default { fetch } biçimindeki dosyayı sunar
deno serve handler.js
```

```sh [Bun]
# Bun, fetch içeren varsayılan dışa aktarımı sunucu olarak başlatır
bun run handler.js
```

```js [Deno.serve / Bun.serve]
// Aynı işleyiciyi açıkça başlatmak da mümkündür
import handler from './handler.js'

// Deno
Deno.serve(handler.fetch)

// Bun
Bun.serve({ port: 3000, fetch: handler.fetch })
```

:::

Node.js'in yerleşik `node:http` modülü bu biçimi doğrudan kabul etmez. Node.js'te aynı işleyiciyi çalıştırmak için Hono'nun `@hono/node-server` paketi gibi bir **bağdaştırıcı** (**adapter**) kullanılır; bağdaştırıcı, bir biçimde yazılmış kodu başka bir ortama uyduran ara koddur. Bununla birlikte Node.js `fetch`, `Request`, `Response` ve `URL` nesnelerini küresel olarak, yani hiçbir şey içe aktarmadan kullanılabilecek biçimde sunar.

## Client-side ve server-side karşılaştırması

| | Client-side JavaScript | Server-side JavaScript |
| --- | --- | --- |
| Nerede çalışır? | Kullanıcının cihazında, tarayıcıda | Sunucuda, bulutta, edge'de |
| Kodu kim görür? | Herkes (kaynak kodu indirilebilir) | Yalnızca siz; kullanıcı yalnızca yanıtı görür |
| Erişebildiği araçlar | DOM, BOM, `fetch`, tarayıcı depolaması, Canvas, Web Workers… | Dosya sistemi, ağ bağlantıları, diğer programlar, veritabanı sürücüleri, ortam değişkenleri |
| Küresel nesne | `window` (`globalThis`) | Node.js'te `globalThis` (eski adı `global`); ayrıca `process` |
| Çalışma ortamının sürümü | Kullanıcının tarayıcısına bağlı; siz seçemezsiniz | Siz seçersiniz (örneğin Node.js 24) |
| Modül sistemi | ES modülleri (`type="module"`) | ES modülleri; Node.js'te ayrıca eski CommonJS (`require`) |
| Güvenlik | Kod değiştirilebilir; istemciye güvenilmez | Gizli bilgiler burada kalır; son karar burada verilir |
| Performans sınırı | Kullanıcının cihazı (zayıf telefonlar dahil) | Sunucunun kaynakları; kullanıcı sayısı arttıkça sunucuyu büyütmek ya da çoğaltmak (**scaling**, ölçekleme) |
| Durum | Her kullanıcının kendi sekmesi vardır | Aynı program binlerce kullanıcıya hizmet eder; programdaki veri hepsi arasında ortaktır |

Tablonun son satırı, tarayıcıdan sunucuya geçenlerin en sık düştüğü tuzaktır.

::: warning Modül düzeyindeki değişkenler bütün isteklerde ortaktır
Tarayıcıda bir sayfadaki değişken yalnızca o sayfayı açan kullanıcıya aittir. Sunucuda ise bir dosyanın en dışında, yani **modül düzeyinde** tanımlanan bir değişken, programın o anda hizmet verdiği **bütün kullanıcılar** arasında paylaşılır.

Aşağıdaki kod iki kullanıcının, Ayşe ile Mehmet'in profil isteğinin neredeyse aynı anda geldiğini taklit ediyor. Her istek önce kullanıcının adını ortak değişkene yazar, sonra veritabanını bekliyormuş gibi 100 milisaniye bekler, sonra değişkeni okur:

```js
let aktifKullanici = null // Modül düzeyi: bütün isteklerin ortak kutusu

async function profilGoster(ad) {
  aktifKullanici = ad                                  // 1. Kullanıcıyı ortak kutuya yaz
  await new Promise((bitti) => setTimeout(bitti, 100)) // 2. Veritabanını bekliyormuş gibi yap
  console.log(`${ad} için gösterilen profil: ${aktifKullanici}`) // 3. Kutudan oku
}

profilGoster('Ayşe')
profilGoster('Mehmet')
// → Ayşe için gösterilen profil: Mehmet   ← Ayşe, Mehmet'in profilini gördü!
// → Mehmet için gösterilen profil: Mehmet
```

Ne oldu? Ayşe'nin isteği kutuya "Ayşe" yazdı ve beklemeye geçti. Sunucu boş durmaz; o beklerken Mehmet'in isteğine baktı ve kutuya "Mehmet" yazdı. 100 milisaniye sonra Ayşe'nin isteği kaldığı yerden devam etti ve kutuyu okudu, ama kutuda artık "Mehmet" vardı. `await` sözcüğü "bu iş bitene kadar bekle, bu arada başka işlere bakılabilir" demektir; Promise ve `await` ilerleyen bölümlerde anlatılacak.

Çözüm, kullanıcıya özel veriyi fonksiyonun içinde (`const kullanici = ad`), isteğe (`req`) ya da oturuma bağlı tutmaktır. Fonksiyonun içinde tanımlanan değişken her çağrıda yeniden oluşur; böylece her istek kendi kutusunu kullanır.
:::

## Güvenlik

Sunucu, uygulamanın son savunma hattıdır. İstemciden gelen hiçbir şeye güvenmez ve gizli bilgileri hiçbir zaman dışarı vermez. Bu bölüm dört temel kuralı anlatır.

### 1. Gizli bilgiler sunucuda kalır

API anahtarları, veritabanı parolaları ve imzalama anahtarları yalnızca sunucuda tutulur. Bunları kodun içine yazmak yerine **ortam değişkenlerine** koyarsınız. Ortam değişkeni, program başlatılırken ona dışarıdan verilen bir ayardır; koda `process.env` nesnesi üzerinden okunur. Geliştirme sırasında bu ayarlar genellikle projedeki `.env` adlı bir dosyada tutulur:

```sh
# .env dosyası (sürüm kontrolüne EKLENMEZ)
DB_PAROLASI=gizli123
```

Node.js 20.6'dan beri bu dosyayı ek paket kurmadan `--env-file` seçeneğiyle okuyabilirsiniz:

```sh
node --env-file=.env -e "console.log(process.env.DB_PAROLASI)"
# → gizli123
```

::: danger Gizli bilgileri koda ve istemciye koymayın
- `.env` dosyalarını sürüm kontrolüne eklemeyin; `.gitignore` dosyasına yazın. Gerçek sunucuda bu değerleri barındırma platformunun ayarlarına ya da bir **gizli bilgi yöneticisine** (**secret manager**) koyun.
- Gizli bilgileri asla istemciye giden yanıtlara, HTML'e ya da tarayıcıya gönderilen JavaScript paketine koymayın. Tarayıcıya giden her şey herkes tarafından okunabilir.
:::

### 2. Her girdiyi doğrulayın

İsteğin gövdesi, adresteki sorgu parametreleri (`?ad=...`), adresin kendisi, başlıklar ve çerezler; hepsi saldırganın istediği gibi değiştirebileceği değerlerdir. Tarayıcıdaki form doğrulaması kolayca atlanabilir. Bu yüzden her değerin türünü, uzunluğunu, biçimini ve izin verilen değerlerini **sunucuda** yeniden kontrol edin. Yukarıdaki Express örneğindeki `typeof ad !== 'string'` kontrolü bunun en basit halidir. Büyük uygulamalarda Zod, Valibot ya da JSON Schema tabanlı doğrulayıcılar bu işi düzenli hale getirir.

### 3. Girdiyi sorgunun ya da komutun metnine yapıştırmayın

Kullanıcıdan gelen bir değeri bir veritabanı sorgusunun ya da bir işletim sistemi komutunun **metnine** yapıştırmak, **enjeksiyon** (**injection**) açığı doğurur. Saldırgan, değerin içine sorgunun bir parçası gibi okunacak bir metin koyar.

Bir giriş formunun e-posta adresine göre kullanıcıyı aradığını düşünün. Saldırgan e-posta kutusuna `x' OR '1'='1` yazarsa ve kod bu metni sorguya doğrudan yapıştırırsa, sorgu şuna dönüşür:

```sql
SELECT * FROM kullanicilar WHERE eposta = 'x' OR '1'='1'
```

Saldırganın yazdığı tırnak işareti e-posta metnini erkenden kapattı ve sorguya kendi koşulunu (`OR '1'='1'`) ekledi. `'1'='1'` her zaman doğru olduğu için sorgu **bütün kullanıcıları** döndürür. Bu saldırının adı **SQL enjeksiyonudur**. Çözüm, değeri sorgu metninden ayrı göndermektir:

```js
// YANLIŞ: değer sorgu metnine yapıştırılıyor, saldırgan sorguyu değiştirebilir
await db.query(`SELECT * FROM kullanicilar WHERE eposta = '${eposta}'`)

// DOĞRU: parametreli sorgu; $1 bir yer tutucudur, değer ayrı bir listede gönderilir
await db.query('SELECT * FROM kullanicilar WHERE eposta = $1', [eposta])
```

İkinci satıra **parametreli sorgu** (**parameterized query**) denir. Veritabanı önce sorgunun kalıbını okur, değeri sonra yerine koyar ve onu her zaman yalnızca bir veri olarak görür; değerin içinde ne yazarsa yazsın sorgunun parçası olamaz.

Aynı ilke başka yerlerde de geçerlidir:

- **Komut enjeksiyonu** (**command injection**): `child_process.exec` ile kullanıcı girdisini bir kabuk komutuna eklemek, saldırganın kendi komutlarını çalıştırmasına yol açabilir. Argümanları bir liste olarak alan `execFile` ya da `spawn` fonksiyonlarını kullanın; böylece girdi hiçbir zaman komut olarak yorumlanmaz.
- **Dizin aşma** (**path traversal**): Kullanıcının verdiği bir dosya adını doğrudan kullanırsanız, `../../etc/passwd` gibi bir ad, izin verdiğiniz klasörün dışındaki dosyalara ulaşabilir (`..` "bir üst klasör" demektir). Adı `path.resolve` ile tam yola çevirin ve sonucun izin verilen klasörün içinde kalıp kalmadığını kontrol edin:

```js
import path from 'node:path'

const kok = '/srv/yuklemeler'                    // Yalnızca bu klasördeki dosyalara izin var
const tamYol = path.resolve(kok, kullanicininVerdigiAd) // Adı tam bir yola çevir

if (!tamYol.startsWith(kok + path.sep)) {        // Sonuç izinli klasörün içinde değilse
  throw new Error('İzin verilmeyen dosya yolu')   // isteği reddet
}
// 'rapor.pdf'         → /srv/yuklemeler/rapor.pdf (izinli)
// '../../etc/passwd'  → /etc/passwd              (reddedilir)
```

### 4. Bağımlılıklar da sizin kodunuzdur

npm'den kurduğunuz her paket, sunucunuzda sizin yetkilerinizle çalışır. Bir paketin içine kötü niyetli kod konursa, bu kod sizin veritabanı parolanızı okuyabilir.

- `npm audit` komutuyla, kullandığınız paketlerde bilinen güvenlik açıklarını denetleyin.
- Kilit dosyasını (`package-lock.json`) sürüm kontrolünde tutun; böylece her kurulumda tam olarak aynı sürümler gelir.
- Birkaç satırla kendiniz yazabileceğiniz işler için yeni bağımlılık eklemeyin.

Ayrıntılar: [JavaScript'in dezavantajları](./disadvantages).

::: tip Akılda tutun
Sunucuda üç kural: Gizli bilgi dışarı çıkmaz. Dışarıdan gelen hiçbir şeye güvenilmez. Dışarıdan gelen değer hiçbir zaman bir sorgunun ya da komutun metnine yapıştırılmaz.
:::

## Engellemeyen G/Ç ve olay döngüsü

**G/Ç** (**giriş/çıkış**, **I/O**, **input/output**), bir programın kendi dışındaki bir şeyle veri alışverişidir: diskten dosya okumak, veritabanına sorgu göndermek, ağ üzerinden başka bir servise istek atmak. Sunucu işlerini, zamanlarının çoğunu nasıl geçirdiklerine göre iki gruba ayırabiliriz:

- **G/Ç'ye bağlı işler** (**I/O-bound**): Zamanın çoğu beklemekle geçer: veritabanının yanıtını, diskin dosyayı okumasını, başka bir API'nin cevabını beklemek. Web sunucularının işlerinin büyük kısmı böyledir.
- **İşlemciye bağlı işler** (**CPU-bound**): Zamanın çoğu hesaplamakla geçer: görsel işleme, çok büyük bir JSON metnini çözme, şifreleme, karmaşık algoritmalar.

### İki farklı garson

Bu farkın neden önemli olduğunu yine restoran üzerinden düşünelim. Bir restoranda iki çalışma biçimi olabilir:

- **Her masaya bir garson.** Garson siparişi alır, mutfağa iletir ve yemek pişene kadar mutfağın kapısında bekler. Masa sayısı arttıkça garson sayısı da artmak zorundadır; garsonların çoğu zamanını beklemekle geçirir.
- **Tek ve hızlı bir garson.** Garson siparişi alır, mutfağa iletir ve beklemeden bir sonraki masaya geçer. Mutfak "yemek hazır" diye seslendiğinde gelip tabağı masaya götürür. Tek kişi çok sayıda masaya yetişir; yeter ki hiçbir masada uzun süre oyalanmasın.

Bazı geleneksel sunucular (örneğin klasik Apache yapılandırmaları ve eski Java sunucuları) birinci yolu izler: her istek için ayrı bir **iş parçacığı** (**thread**) ya da süreç ayırır. İş parçacığı, bir programın içinde kendi başına ilerleyen bir iş hattıdır. İstek veritabanını beklerken o iş parçacığı da boş yere bellekte bekler.

Node.js ise ikinci yolu izler. JavaScript kodunuzu **tek bir iş parçacığında** çalıştırır ve bir **olay döngüsü** (**event loop**) kullanır. Kodunuz bir dosya okumak ya da veritabanına sorgu göndermek istediğinde, Node.js bu işi işletim sistemine ya da arka planda çalışan küçük bir yardımcı iş parçacığı havuzuna (**libuv thread pool**) verir ve beklemeden sıradaki işe geçer. İş bitince sonuç olay döngüsüne bildirilir ve sizin verdiğiniz geri çağırma fonksiyonu ya da beklediğiniz Promise ile kodunuz kaldığı yerden devam eder. Bu modele **engellemeyen G/Ç** (**non-blocking I/O**) denir. Çok sayıda eşzamanlı bağlantıyı az bellekle karşılamayı sağlar.

### Engelleyen ve engellemeyen okuma

Node.js'te çoğu işin iki sürümü vardır. Aşağıdaki örnek aynı dosyayı iki yoldan okur:

```js
import { readFileSync } from 'node:fs'
import { readFile } from 'node:fs/promises'

// Engelleyen (blocking): dosya okunana kadar program başka hiçbir şey yapamaz
const ayarlar = readFileSync('./ayarlar.json', 'utf8')

// Engellemeyen (non-blocking): okuma sürerken olay döngüsü başka işlere bakabilir
const veri = await readFile('./buyuk-dosya.json', 'utf8')
```

Adının sonunda `Sync` (**synchronous**, eşzamanlı) olan `readFileSync`, dosya okunana kadar programı durdurur. Bir sunucuda bu, o sırada gelen bütün isteklerin beklemesi demektir. `readFile` ise okumayı başlatır ve hemen bir Promise döndürür; `await` bu Promise'in sonucunu beklerken olay döngüsü başka isteklere bakmaya devam eder.

::: tip Senkron API'ler ne zaman kullanılabilir?
`readFileSync` gibi senkron API'ler, sunucu başlarken yalnızca bir kez çalışan kodda (bir ayar dosyasını okumak gibi) ve tek başına çalışan komut satırı betiklerinde sorun yaratmaz. O sırada bekleyen başka kullanıcı yoktur. İstek işleyicilerinin içinde ise her zaman asenkron sürümleri kullanın.
:::

### İşlemciye bağlı işler bütün sunucuyu durdurur

Tek garson modelinin bir zayıf noktası vardır: garson bir masada uzun süre oyalanırsa, öteki bütün masalar bekler. Node.js'te de JavaScript kodunuz tek bir iş parçacığında çalıştığı için, uzun süren bir hesaplama o süre boyunca **her şeyi** durdurur. Bunu kendiniz görebilirsiniz. Aşağıdaki betik 100 milisaniye sonra çalışacak bir zamanlayıcı kurar, sonra 2 saniye boyunca durmadan hesap yapan bir döngüye girer:

```js
// blok.mjs
const baslangic = Date.now() // Başlangıç zamanını milisaniye olarak al

setTimeout(() => {           // 100 ms sonra çalışması istenen iş
  console.log(`Zamanlayıcı ${Date.now() - baslangic} ms sonra çalıştı`)
}, 100)

while (Date.now() - baslangic < 2000) {} // 2 saniye boyunca durmadan dönen "ağır hesap"
console.log('Hesap bitti')
```

```sh
node blok.mjs
# → Hesap bitti
# → Zamanlayıcı 2001 ms sonra çalıştı
```

Zamanlayıcı 100 milisaniye sonra çalışmak istedi ama 2 saniye bekledi. Çünkü olay döngüsü, `while` döngüsü bitip iş parçacığı boşalana kadar sıradaki işe geçemedi. Bir sunucuda bu zamanlayıcının yerinde, o 2 saniye içinde gelen bütün kullanıcıların istekleri olurdu.

::: warning Ağır hesapları ana iş parçacığından çıkarın
- Ağır hesaplamaları `node:worker_threads` modülüyle ayrı bir iş parçacığına taşıyın ya da ayrı bir servise, bir iş kuyruğuna verin.
- Birden çok işlemci çekirdeğini kullanmak için programın birden çok kopyasını çalıştırın (`node:cluster`, PM2 ya da birden çok konteyner).
:::

Aşağıdaki örnek, ağır bir hesabı bir **işçi iş parçacığına** (**worker thread**) taşır. Hesap olarak, kasıtlı olarak yavaş yazılmış bir Fibonacci fonksiyonu kullanıyoruz. Ana dosya işçiyi başlatır ve ona hesaplanacak sayıyı verir; işçi hesabı yapıp sonucu mesajla geri gönderir. Bu sırada ana iş parçacığı boştur ve başka isteklere bakabilir.

::: code-group

```js [ana.mjs]
import { Worker } from 'node:worker_threads'

function arkaPlandaHesapla(n) {
  return new Promise((resolve, reject) => {
    // isci.mjs dosyasını ayrı bir iş parçacığında başlat, ona n sayısını ver
    const isci = new Worker(new URL('./isci.mjs', import.meta.url), { workerData: n })
    isci.once('message', resolve) // İşçi sonucu gönderince Promise'i o sonuçla tamamla
    isci.once('error', reject)    // İşçide hata olursa Promise'i hatayla bitir
  })
}

// Ana iş parçacığı bu sırada başka istekleri işlemeye devam eder
console.log(await arkaPlandaHesapla(40)) // → 102334155
```

```js [isci.mjs]
import { parentPort, workerData } from 'node:worker_threads'

function fib(n) {                         // Fibonacci dizisinin n. sayısı (kasıtlı olarak yavaş)
  return n < 2 ? n : fib(n - 1) + fib(n - 2)
}

parentPort.postMessage(fib(workerData))   // Sonucu ana iş parçacığına gönder
```

:::

Olay döngüsünün aşamaları ve libuv'nin ayrıntıları [Node.js Runtime](./nodejs-runtime) konusunda anlatılır.

::: tip Akılda tutun
Node.js tek ve hızlı bir garson gibidir: beklemesi gereken işi başkasına bırakıp sıradakine geçer, bu yüzden çok sayıda isteğe yetişir. Ama kendisi uzun bir hesaba dalarsa bütün masalar bekler. Bekleme işlerini asenkron yapın, ağır hesapları başka bir iş parçacığına verin.
:::

## Terimler

| Türkçe | İngilizce | Açıklama |
| --- | --- | --- |
| Sunucu tarafı JavaScript | Server-side JavaScript | Sunucuda çalışan, istekleri karşılayıp yanıt üreten JavaScript. |
| Çalışma zamanı | Runtime | Kodu çalıştıran motor ve çevresindeki araçlar: Node.js, Deno, Bun. |
| Motor | Engine | JavaScript kodunu çalıştıran yazılım: V8, JavaScriptCore. |
| Konteyner | Container | Uygulamayı ihtiyaç duyduğu her şeyle paketleyen yalıtılmış çalışma ortamı. |
| İzolat | Isolate | V8'in tek bir program içinde birbirinden yalıtılmış, hafif çalışma ortamı; Workers'ın temelidir. |
| Edge | Edge | Kullanıcıya coğrafi olarak yakın veri merkezlerinde kod çalıştırma. |
| Sunucusuz | Serverless | Sunucu yönetmeden, istek geldikçe çalışan ve yüke göre çoğaltılan fonksiyonlar. |
| Yönlendirme | Routing | İsteğin yöntemine ve adresine göre doğru koda gönderilmesi. |
| Ara katman | Middleware | İstek ile son işleyici arasında, her istekte çalışan ortak fonksiyon. |
| İşleyici | Handler | Bir isteği karşılayıp yanıt üreten fonksiyon. |
| Geri çağırma fonksiyonu | Callback | Sonra çağrılmak üzere başka bir koda teslim edilen fonksiyon. |
| Port | Port | Aynı bilgisayardaki programların bağlantılarını ayıran kapı numarası. |
| Bağdaştırıcı | Adapter | Bir biçimde yazılmış kodu başka bir ortama uyduran ara kod. |
| Kimlik doğrulama / yetkilendirme | Authentication / authorization | Kullanıcının kim olduğunu / neye izni olduğunu belirlemek. |
| Nesne-ilişkisel eşleme | ORM (Object-Relational Mapping) | Veritabanı tablolarını koddaki nesnelerle eşleyen katman. |
| Ortam değişkeni | Environment variable | Programa dışarıdan verilen ayar; gizli bilgiler için kullanılır. |
| Enjeksiyon | Injection | Girdinin bir sorgu ya da komut metnine karışıp kod gibi yorumlanması. |
| Parametreli sorgu | Parameterized query | Değerlerin sorgu metninden ayrı gönderildiği güvenli sorgu. |
| Dizin aşma | Path traversal | `../` gibi ifadelerle izin verilen klasörün dışındaki dosyalara ulaşma saldırısı. |
| G/Ç | I/O (input/output) | Programın dışındaki bir şeyle (disk, ağ, veritabanı) veri alışverişi. |
| G/Ç'ye bağlı / işlemciye bağlı | I/O-bound / CPU-bound | Zamanının çoğunu beklemekle / hesaplamakla geçiren iş. |
| Engellemeyen G/Ç | Non-blocking I/O | G/Ç beklenirken programın başka işlere devam edebilmesi. |
| Olay döngüsü | Event loop | Bekleyen işlerin sonuçlarını sırayla işleyen ve programın beklerken başka işlere bakmasını sağlayan düzenek. |
| İş parçacığı | Thread | Bir programın içinde kendi başına ilerleyen iş hattı. |
| Eşzamanlılık | Concurrency | Birden çok işin aynı zaman aralığında ilerletilmesi. |

## Özet

::: tip Özet
- Server-side JavaScript, sunucuda çalışan ve istekleri karşılayıp yanıt üreten JavaScript'tir. Kod kullanıcıya gönderilmez; kullanıcı yalnızca yanıtı görür.
- Tarihçesi 1995–96'daki Netscape LiveWire'a kadar uzanır. 2009'da Node.js ile yaygınlaştı; bugün Deno, Bun ve Cloudflare Workers da vardır. WinterTC (Ecma TC55) bu ortamların ortak Web API'lerini standartlaştırır.
- API'ler, SSR, veritabanı ve kimlik doğrulama, gerçek zamanlı iletişim, kuyruklar, komut satırı ve derleme araçları sunucu tarafı JavaScript'in tipik işleridir.
- Express, Fastify, Koa, NestJS ve Hono başlıca framework'lerdir; Next.js, Nuxt ve SvelteKit full-stack çözümler sunar.
- Sunucuda modül düzeyindeki değişkenler bütün kullanıcılar arasında ortaktır; kullanıcıya özel veri isteğe bağlı tutulur.
- Gizli bilgiler sunucuda kalır, her girdi sunucuda doğrulanır, sorgular parametreli yazılır.
- Engellemeyen G/Ç modeli G/Ç'ye bağlı işlerde çok verimlidir. İşlemciye bağlı işler ise olay döngüsünü durdurur; `worker_threads` ya da ayrı süreçlerle ana iş parçacığından çıkarılır.
:::

## Kaynaklar

- [Node.js: Introduction to Node.js](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs)
- [Node.js: The Node.js Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
- [Node.js: Don't Block the Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)
- [Node.js API: worker_threads](https://nodejs.org/api/worker_threads.html)
- [Deno: HTTP Server](https://docs.deno.com/runtime/fundamentals/http_server/)
- [Bun: HTTP server](https://bun.sh/docs/api/http)
- [Cloudflare Workers: How Workers works](https://developers.cloudflare.com/workers/reference/how-workers-works/)
- [Ecma TC55 (WinterTC)](https://ecma-international.org/technical-committees/tc55/)
- [Express](https://expressjs.com/)
- [OWASP: Injection](https://owasp.org/Top10/A03_2021-Injection/)
