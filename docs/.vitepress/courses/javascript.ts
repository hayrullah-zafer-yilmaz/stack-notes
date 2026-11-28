import type { Course } from './types'

export const javascript: Course = {
  slug: 'javascript',
  title: 'JavaScript',
  titleLang: 'en',
  mark: 'JS',
  summary: 'Dilin temellerinden çalışma zamanına kadar JavaScript.',
  chapters: [
    {
      no: 1,
      slug: '01-introduction',
      title: "JavaScript'e Giriş",
      summary:
        'JavaScript’in ne olduğu, nereden geldiği, ECMAScript standardı, sürümler, çalıştığı ortamlar, motorlar ve çalışma zamanları.',
      topics: [
        {
          slug: 'what-is-javascript',
          title: 'JavaScript nedir?',
          summary: 'Dilin tanımı, temel nitelikleri ve web’deki yeri.'
        },
        {
          slug: 'history',
          title: "JavaScript'in tarihçesi",
          summary: '1995’teki 10 günlük prototipten bugünkü yıllık standarda.'
        },
        {
          slug: 'why-javascript',
          title: 'JavaScript neden geliştirilmiştir?',
          summary: 'Statik web’in sorunları ve Netscape’in “yapıştırıcı dil” fikri.'
        },
        {
          slug: 'use-cases',
          title: "JavaScript'in kullanım alanları",
          summary: 'Tarayıcıdan sunucuya, mobilden gömülü sistemlere.'
        },
        {
          slug: 'features',
          title: "JavaScript'in özellikleri",
          summary: 'Dinamik tipler, prototipler, birinci sınıf fonksiyonlar, olay döngüsü.'
        },
        {
          slug: 'advantages',
          title: "JavaScript'in avantajları",
          summary: 'Her yerde çalışması, tek dille full-stack ve dev ekosistem.'
        },
        {
          slug: 'disadvantages',
          title: "JavaScript'in dezavantajları",
          summary: 'Tip zorlaması, tek iş parçacığı, güvenlik ve bağımlılık riskleri.'
        },
        {
          slug: 'javascript-and-ecmascript',
          title: 'JavaScript ve ECMAScript ilişkisi',
          summary: 'Standart ile uygulama arasındaki fark ve isim meselesi.'
        },
        {
          slug: 'what-is-ecmascript',
          title: 'ECMAScript nedir?',
          summary: 'ECMA-262, TC39 ve önerilerin aşama süreci.'
        },
        {
          slug: 'es5-es6-and-beyond',
          title: 'ES5, ES6 ve sonrası',
          summary: 'ES5’ten ES2026’ya her sürümle gelen özellikler.'
        },
        {
          slug: 'versions',
          title: 'JavaScript sürümleri',
          summary: 'Netscape sürümleri, ECMAScript baskıları, uyumluluk ve Baseline.'
        },
        {
          slug: 'vanilla-javascript',
          title: 'Vanilla JavaScript',
          summary: 'Kütüphanesiz, saf JavaScript ve ne zaman tercih edilmeli.'
        },
        {
          slug: 'client-side-javascript',
          title: 'Client-Side JavaScript',
          summary: 'Kullanıcının cihazında çalışan kod, CSR/SSR ve güvenlik sınırları.'
        },
        {
          slug: 'server-side-javascript',
          title: 'Server-Side JavaScript',
          summary: 'Sunucuda JavaScript: Node.js, Deno, Bun ve edge.'
        },
        {
          slug: 'browser-javascript',
          title: 'Browser JavaScript',
          summary: 'ECMAScript çekirdeği + Web API’leri: DOM, BOM ve dahası.'
        },
        {
          slug: 'javascript-and-html',
          title: 'JavaScript ve HTML ilişkisi',
          summary: 'DOM ağacı, script yükleme stratejileri ve olaylar.'
        },
        {
          slug: 'javascript-and-css',
          title: 'JavaScript ve CSS ilişkisi',
          summary: 'CSSOM, stil değiştirme yolları ve render hattı.'
        },
        {
          slug: 'javascript-and-typescript',
          title: 'JavaScript ve TypeScript ilişkisi',
          summary: 'Tipli üst küme, derleme, tip silme ve yerleşik destek.'
        },
        {
          slug: 'javascript-vs-java',
          title: 'JavaScript ve Java arasındaki farklar',
          summary: 'İsim benzerliğinin hikayesi ve iki dilin ayrıştığı noktalar.'
        },
        {
          slug: 'environments',
          title: 'JavaScript çalışma ortamları',
          summary: 'Tarayıcılar, sunucu çalışma zamanları, edge, mobil, masaüstü, gömülü.'
        },
        {
          slug: 'javascript-engine',
          title: 'JavaScript Engine',
          summary: 'Ayrıştırma, bytecode, JIT katmanları, gizli sınıflar ve çöp toplama.'
        },
        {
          slug: 'javascript-runtime',
          title: 'JavaScript Runtime',
          summary: 'Motor + host API’leri + olay döngüsü; call stack ve kuyruklar.'
        },
        {
          slug: 'browser-runtime',
          title: 'Browser Runtime',
          summary: 'Çok süreçli tarayıcı mimarisi, ana iş parçacığı ve render fırsatları.'
        },
        {
          slug: 'nodejs-runtime',
          title: 'Node.js Runtime',
          summary: 'V8 + libuv mimarisi, olay döngüsü fazları, modüller ve sürüm takvimi.'
        }
      ]
    },
    {
      no: 2,
      slug: '02-basic-syntax',
      title: 'JavaScript Temel Sözdizimi',
      summary:
        'Bir JavaScript programının yapı taşları: deyimler, ifadeler, bildirimler, adlar, yorumlar, noktalı virgül, ayraçlar, katı mod ve kodun çalışma sırası.',
      topics: [
        {
          slug: 'what-is-syntax',
          title: 'Sözdizimi (Syntax) nedir?',
          summary: 'Dilin yazım kuralları, dilbilgisi benzetmesi ve motorun kodu nasıl okuduğu.'
        },
        {
          slug: 'statement',
          title: 'Deyim (Statement)',
          summary: 'Bir işi yaptıran en küçük tam komut; deyim türleri ve program akışı.'
        },
        {
          slug: 'expression',
          title: 'İfade (Expression)',
          summary: 'Bir değer üreten her kod parçası; ifade türleri ve ifade deyimleri.'
        },
        {
          slug: 'declaration',
          title: 'Bildirim (Declaration)',
          summary: 'Ad tanıtan yapılar: var, let, const, function, class ve import.'
        },
        {
          slug: 'identifier',
          title: 'Tanımlayıcı (Identifier)',
          summary: 'Değişken, fonksiyon ve sınıf adlarının kuralları ve adlandırma gelenekleri.'
        },
        {
          slug: 'keyword',
          title: 'Anahtar sözcük (Keyword)',
          summary: 'Dilin kendine ayırdığı sözcükler ve her birinin görevi.'
        },
        {
          slug: 'reserved-words',
          title: 'Ayrılmış sözcükler (Reserved Words)',
          summary: 'Ad olarak kullanılamayan sözcükler, bağlama göre ayrılanlar ve istisnalar.'
        },
        {
          slug: 'comments',
          title: 'Yorum satırları (Comments)',
          summary: 'Yorumların amacı, türleri ve iyi yorum yazma ilkeleri.'
        },
        {
          slug: 'single-line-comments',
          title: 'Tek satırlık yorumlar (Single-line Comments)',
          summary: '// ile başlayan yorumlar, kullanım yerleri ve özel işaretler.'
        },
        {
          slug: 'multi-line-comments',
          title: 'Çok satırlı yorumlar (Multi-line Comments)',
          summary: '/* */ blokları, iç içe yazma sorunu ve JSDoc.'
        },
        {
          slug: 'semicolon',
          title: 'Noktalı virgül (Semicolon)',
          summary: 'Deyim sonlandırıcı, boş deyim, for başlığı ve yazım tarzları.'
        },
        {
          slug: 'asi',
          title: 'Otomatik noktalı virgül ekleme (ASI)',
          summary: 'Motorun noktalı virgülü kendisi eklediği kurallar ve tehlikeli durumlar.'
        },
        {
          slug: 'case-sensitivity',
          title: 'Büyük-küçük harf duyarlılığı (Case Sensitivity)',
          summary: 'myVar ile myvar neden farklı adlardır; harf düzeninin her yere etkisi.'
        },
        {
          slug: 'whitespace',
          title: 'Boşluk karakterleri (Whitespace)',
          summary: 'Boşluk, sekme ve satır sonu; motorun gözünde ne zaman önemli olduğu.'
        },
        {
          slug: 'code-blocks',
          title: 'Kod blokları (Code Blocks)',
          summary: 'Deyimleri gruplayan bloklar ve blok kapsamı.'
        },
        {
          slug: 'curly-braces',
          title: 'Süslü parantezler (Curly Braces)',
          summary: '{ } işaretinin blok, nesne, fonksiyon gövdesi ve şablon gibi anlamları.'
        },
        {
          slug: 'parentheses',
          title: 'Parantezler (Parentheses)',
          summary: '( ) işaretinin gruplama, çağırma, parametre ve koşul görevleri.'
        },
        {
          slug: 'square-brackets',
          title: 'Köşeli parantezler (Square Brackets)',
          summary: '[ ] işaretinin dizi, erişim, hesaplanan ad ve yapı bozma görevleri.'
        },
        {
          slug: 'escape-characters',
          title: 'Kaçış karakterleri (Escape Characters)',
          summary: 'Ters eğik çizgiyle yazılan özel karakterler ve Unicode kaçışları.'
        },
        {
          slug: 'strict-mode',
          title: 'Katı mod (Strict Mode)',
          summary: 'Katı modun değiştirdiği kurallar, yakaladığı hatalar ve gerekçesi.'
        },
        {
          slug: 'use-strict',
          title: '"use strict" yönergesi',
          summary: 'Yönergenin yazılışı, yeri, kapsamı ve kendiliğinden açıldığı durumlar.'
        },
        {
          slug: 'script-structure',
          title: 'Betik yapısı (Script Structure)',
          summary: 'Bir JavaScript dosyasının bölümleri; klasik betik ve modül farkı.'
        },
        {
          slug: 'execution-order',
          title: 'Çalışma sırası (Execution Order)',
          summary: 'Kodun hangi sırayla çalıştığı: ayrıştırma, yukarı taşıma ve olaylar.'
        }
      ]
    }
  ]
}
