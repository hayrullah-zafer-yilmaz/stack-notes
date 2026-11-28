# StackNotes

Bölüm bölüm ilerleyen Türkçe eğitim notları (JavaScript ve Yapay Zeka; ardından OOP ve Python). [VitePress](https://vitepress.dev/) ile kurulmuştur. Görsel tasarım, [DESIGN.md biçimine](https://github.com/google-labs-code/design.md) göre yazılmış [`DESIGN.md`](../DESIGN.md) dosyasını izler.

English: [README.md](../README.md)

## Gereksinimler

- Node.js 20 ya da üstü (`.nvmrc` Node.js 24 sürümünü belirtir)
- npm

## Başlarken

```sh
npm install
npm run docs:dev
```

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run docs:dev` | Geliştirme sunucusunu başlatır; değişiklikler anında yansır |
| `npm run docs:build` | Siteyi `docs/.vitepress/dist` klasörüne derler |
| `npm run docs:preview` | Derlenen siteyi yerelde önizler |

## Yayına alma

`main` dalına yapılan her push siteyi derler ve GitHub Pages'te https://hayrullah-zafer-yilmaz.github.io/stack-notes/ adresinde yayınlar (`.github/workflows/deploy.yml`). Depo ayarlarında Pages kaynağı **GitHub Actions** olmalıdır.

Site orada `/stack-notes/` alt yolunda çalıştığı için iş akışı `SITE_BASE=/stack-notes/` ile derler. Yerelde bu değişken tanımlı değildir ve site `/` altında açılır. Pages derlemesini kendi makinenizde denemek için değişkeni iki komutta da verin:

```bash
SITE_BASE=/stack-notes/ npm run docs:build
SITE_BASE=/stack-notes/ npm run docs:preview
```

Tema kodu alt yolu hiçbir yere sabit yazmaz: bağlantılar `withBase()` ile, sayfa yolları da eğitim verisiyle karşılaştırılmadan önce `progressKey()` ile oluşturulur.

## Klasör yapısı

```text
.
├─ docs/
│  ├─ .vitepress/
│  │  ├─ config.mts
│  │  ├─ courses/
│  │  │  ├─ types.ts
│  │  │  ├─ javascript.ts
│  │  │  ├─ object-oriented-programming.ts
│  │  │  ├─ artificial-intelligence.ts
│  │  │  └─ index.ts
│  │  └─ theme/
│  │     ├─ index.ts
│  │     ├─ Layout.vue
│  │     ├─ components/
│  │     │  └─ diagrams/
│  │     └─ styles/
│  ├─ public/
│  ├─ javascript/
│  │  ├─ index.md
│  │  ├─ 01-introduction/
│  │  └─ 02-basic-syntax/
│  ├─ object-oriented-programming/
│  │  ├─ index.md
│  │  ├─ 01-introduction/
│  │  ├─ 02-core-concepts/
│  │  ├─ 03-class-structure/
│  │  ├─ 04-object-structure/
│  │  └─ 05-constructors/
│  ├─ artificial-intelligence/
│  │  ├─ index.md
│  │  ├─ 03-fundamentals/
│  │  ├─ 10-large-language-models/
│  │  ├─ 15-prompt-engineering/
│  │  ├─ 16-embeddings-and-vector-databases/
│  │  └─ 17-retrieval-augmented-generation/
│  └─ index.md
├─ assets/
├─ DESIGN.md
├─ .editorconfig
├─ .nvmrc
└─ package.json
```

- `DESIGN.md`: DESIGN.md biçiminde tasarım sistemi (token'lar ve kurallar)
- `docs/.vitepress/config.mts`: site ayarları ve üst menü; eğitim kenar çubukları `courses/` klasöründen üretilir
- `docs/.vitepress/courses/`: eğitim verisi (bölümler ve konular); kenar çubuğu, bölüm listeleri ve sayfa üstü satırının tek kaynağı
- `docs/.vitepress/theme/`: tasarım token'ları, düzen yuvaları ve bileşenlerle genişletilmiş varsayılan tema
- `docs/.vitepress/theme/components/diagrams/`: Vue bileşeni olarak yazılmış SVG şekiller; dosya adıyla otomatik kaydedilir
- `docs/public/`: sitenin kökünden sunulan statik dosyalar (sitenin `logo.svg` ve `favicon.svg` dosyaları)
- `assets/`: site dışında kullanmak için logo: yalnızca işaret, yani noktalı "S" içeren lime kare (`logo.svg`; 1024px `logo.png`, 512px ve 128px şeffaf PNG'ler) ve tam yazı logosu, yani kareyi izleyen kalın Inter "tack" ile lime italik "Notes", harfler vektöre çevrilmiş (`wordmark.svg`; 256px yüksekliğinde `wordmark.png`, 128px ve 64px şeffaf PNG'ler)
- `docs/javascript/`: JavaScript eğitimi; her bölüm bir klasör, her konu bir sayfa
- `docs/object-oriented-programming/`: Nesne Yönelimli Programlama eğitimi (C# örnekleriyle, `dotnet run dosya.cs` ile çalışır)
- `docs/artificial-intelligence/`: Yapay Zeka eğitimi (Python örnekleriyle); bölümler sırayla değil aşama aşama yayımlanıyor (şimdilik 3, 10, 15, 16 ve 17) ve eğitim planındaki numaralarını korur

## Yeni eğitim bölümü ekleme

Yazım ve şekil kurallarının tamamı için [`CONTRIBUTING.md`](../CONTRIBUTING.md) dosyasına bakın.

1. Bölümü ve konularını `docs/.vitepress/courses/` altındaki eğitim dosyasına (`javascript.ts`, `object-oriented-programming.ts`, `artificial-intelligence.ts`) ekleyin.
2. `docs/<eğitim>/<NN-ad>/index.md` dosyasını `<ChapterTopics course="<eğitim>" chapter="<NN-ad>" />` ile oluşturun.
3. Her konu için mevcut konu sayfalarıyla aynı yapıda bir Markdown dosyası oluşturun.

Yeni bir eğitim eklemek için `docs/.vitepress/courses/` altında eğitim dosyasını oluşturun, `courses/index.ts` içindeki `courses` dizisine ekleyin ve `docs/<eğitim>/index.md` sayfasını oluşturun.

Sitenin içeriği Türkçedir. Klasör ve dosya adları ise İngilizce, küçük harfli ve tirelidir (`02-basic-syntax/what-is-syntax.md`); bu yüzden adresler de İngilizcedir. Eğitim klasörleri, veri dosyaları ve `slug` değerleri kısaltma değil, eğitimin tam İngilizce adıdır (`object-oriented-programming`, `artificial-intelligence`).
