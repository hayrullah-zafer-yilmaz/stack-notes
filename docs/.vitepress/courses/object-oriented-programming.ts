import type { Course } from './types'

export const objectOrientedProgramming: Course = {
  slug: 'object-oriented-programming',
  title: 'Nesne Yönelimli Programlama',
  mark: 'OOP',
  summary: 'Sınıflar, nesneler ve iyi yazılım tasarımının temelleri; örnekler C# ile.',
  chapters: [
    {
      no: 1,
      slug: '01-introduction',
      title: "Nesne Yönelimli Programlamaya Giriş",
      summary:
        "Programlama paradigmaları, OOP'nin ne olduğu, tarihçesi, neden ortaya çıktığı, amaçları, güçlü ve zayıf yanları, kullanım alanları, diğer paradigmalarla karşılaştırması, sınıf ve prototip tabanlı yaklaşımlar.",
      topics: [
        {
          slug: 'programming-paradigms',
          title: 'Programlama paradigmaları (Programming Paradigms)',
          summary: 'Paradigma nedir, neden birden çok paradigma vardır ve diller onları nasıl karıştırır.'
        },
        {
          slug: 'imperative-programming',
          title: 'Buyurgan programlama (Imperative Programming)',
          summary: 'Bilgisayara adım adım ne yapacağını söyleyen, durumu değiştiren programlar.'
        },
        {
          slug: 'procedural-programming',
          title: 'Prosedürel programlama (Procedural Programming)',
          summary: 'Programı yeniden kullanılabilir prosedürlere bölmek; veri ve fonksiyonların ayrılığı.'
        },
        {
          slug: 'declarative-programming',
          title: 'Bildirimsel programlama (Declarative Programming)',
          summary: 'Nasıl değil ne istendiğini yazmak: SQL, LINQ ve yapılandırma dilleri.'
        },
        {
          slug: 'functional-programming',
          title: 'Fonksiyonel programlama (Functional Programming)',
          summary: 'Saf fonksiyonlar, değişmezlik ve fonksiyonları değer olarak kullanmak.'
        },
        {
          slug: 'object-oriented-programming',
          title: 'Nesne yönelimli programlama (Object-Oriented Programming)',
          summary: 'Veriyi ve davranışı nesnelerde birleştirmek; sınıf, nesne ve dört temel ilke.'
        },
        {
          slug: 'history',
          title: "OOP'nin tarihçesi (History of OOP)",
          summary: "Simula'dan Smalltalk'a, C++'tan Java ve C#'a nesne yönelimli dillerin yolculuğu."
        },
        {
          slug: 'why-oop',
          title: "OOP'nin ortaya çıkış nedenleri (Why OOP Emerged)",
          summary: 'Büyüyen yazılımların karmaşıklığı ve prosedürel programlamanın sınırları.'
        },
        {
          slug: 'goals',
          title: "OOP'nin amaçları (Goals of OOP)",
          summary: 'Gerçek dünyayı modellemek, karmaşıklığı yönetmek, yeniden kullanmak ve değişime açık olmak.'
        },
        {
          slug: 'advantages',
          title: "OOP'nin avantajları (Advantages of OOP)",
          summary: 'Kapsülleme, yeniden kullanım, bakım kolaylığı ve ekip çalışmasına uygunluk.'
        },
        {
          slug: 'disadvantages',
          title: "OOP'nin dezavantajları (Disadvantages of OOP)",
          summary: 'Fazla soyutlama, derin kalıtım zincirleri, paylaşılan durum ve performans maliyeti.'
        },
        {
          slug: 'use-cases',
          title: "OOP'nin kullanım alanları (Use Cases of OOP)",
          summary: 'Kurumsal uygulamalar, oyunlar, arayüzler, mobil ve web arka uçlarında OOP.'
        },
        {
          slug: 'paradigm-comparison',
          title: 'OOP ve diğer paradigmaların karşılaştırılması (Comparing OOP with Other Paradigms)',
          summary: 'Aynı problemi prosedürel, fonksiyonel ve nesne yönelimli çözmek; ne zaman hangisi.'
        },
        {
          slug: 'class-based-programming',
          title: 'Sınıf tabanlı programlama (Class-Based Programming)',
          summary: 'Nesneleri sınıf adı verilen kalıplardan üretmek; C#, Java ve C++ yaklaşımı.'
        },
        {
          slug: 'prototype-based-programming',
          title: 'Prototip tabanlı programlama (Prototype-Based Programming)',
          summary: 'Sınıf olmadan, var olan nesnelerden yeni nesneler türetmek; Self ve JavaScript.'
        }
      ]
    },
    {
      no: 2,
      slug: '02-core-concepts',
      title: 'OOP Temel Kavramları',
      summary:
        'Nesne, sınıf ve örnek; alanlar, özellikler, nitelikler ve metotlar; yapıcı ve yıkıcı metotlar; durum, davranış, kimlik ve referans; nesnelerin oluşturulması, başlatılması, yaşam döngüsü ve bileşimi.',
      topics: [
        {
          slug: 'object',
          title: 'Nesne (Object)',
          summary: 'Durumu, davranışı ve kimliği olan, programın çalışan parçası.'
        },
        {
          slug: 'class',
          title: 'Sınıf (Class)',
          summary: 'Nesnelerin hangi verileri ve davranışları taşıyacağını tanımlayan kalıp.'
        },
        {
          slug: 'instance',
          title: 'Örnek (Instance)',
          summary: 'Bir sınıftan üretilmiş somut nesne; sınıf ile örnek arasındaki fark.'
        },
        {
          slug: 'field',
          title: 'Alan (Field)',
          summary: 'Nesnenin verisini tutan değişkenler; erişim belirleyiciler ve readonly alanlar.'
        },
        {
          slug: 'property',
          title: 'Özellik (Property)',
          summary: 'Alanlara denetimli erişim: get, set, init ve otomatik özellikler.'
        },
        {
          slug: 'attribute',
          title: 'Nitelik (Attribute)',
          summary: "Genel OOP'de nesnenin verisi, C#'ta ise koda eklenen üst veri: iki anlamın farkı."
        },
        {
          slug: 'method',
          title: 'Metot (Method)',
          summary: 'Nesnenin davranışını tanımlayan fonksiyonlar; parametreler, dönüş değerleri ve aşırı yükleme.'
        },
        {
          slug: 'constructor',
          title: 'Yapıcı metot (Constructor)',
          summary: 'Nesne oluşturulurken çalışan metot; varsayılan, parametreli ve birincil yapıcılar.'
        },
        {
          slug: 'destructor',
          title: 'Yıkıcı metot (Destructor)',
          summary: "Nesnenin sonu: C#'ta sonlandırıcılar, IDisposable ve using ile kaynakları serbest bırakmak."
        },
        {
          slug: 'state',
          title: 'Durum (State)',
          summary: 'Bir nesnenin belli bir andaki verileri; geçerli ve geçersiz durumlar.'
        },
        {
          slug: 'behavior',
          title: 'Davranış (Behavior)',
          summary: 'Nesnenin neler yapabildiği; metotların durumu nasıl değiştirdiği.'
        },
        {
          slug: 'identity',
          title: 'Kimlik (Identity)',
          summary: 'Bir nesneyi diğerlerinden ayıran şey; eşitlik ve aynılık farkı.'
        },
        {
          slug: 'reference',
          title: 'Referans (Reference)',
          summary: 'Nesneye erişmenin yolu: referans tipleri, değer tipleri ve null.'
        },
        {
          slug: 'object-instantiation',
          title: 'Nesne örnekleme (Object Instantiation)',
          summary: 'new ile bellekte nesne oluşturmak; örneklemenin adımları.'
        },
        {
          slug: 'object-initialization',
          title: 'Nesne başlatma (Object Initialization)',
          summary: 'Yeni nesneye ilk değerlerini vermek: yapıcılar, nesne başlatıcılar ve required üyeler.'
        },
        {
          slug: 'object-lifecycle',
          title: 'Nesne yaşam döngüsü (Object Lifecycle)',
          summary: 'Oluşturma, kullanım, erişilemez hale gelme ve çöp toplama.'
        },
        {
          slug: 'object-composition',
          title: 'Nesne bileşimi (Object Composition)',
          summary: 'Nesneleri başka nesnelerden kurmak; sahip olma ilişkisi ve kalıtıma karşı bileşim.'
        }
      ]
    },
    {
      no: 3,
      slug: '03-class-structure',
      title: 'Sınıf Yapısı',
      summary:
        'Sınıfların bildirimi ve üyeleri; örnek ve statik özellikler ve metotlar; soyut, somut, taban, türetilmiş, iç içe, anonim, mühürlü, kısmi, genel, değişmez ve değiştirilebilir sınıflar; sınıfın sorumluluğu ve tasarımı.',
      topics: [
        {
          slug: 'class-declaration',
          title: 'Sınıf bildirimi ve tanımı (Class Declaration and Definition)',
          summary: "Bir sınıfı derleyiciye tanıtmanın sözdizimi; bildirim ile tanım farkı, C++'taki ön bildirim ve C#'ta sınıfların nerede bildirilebileceği."
        },
        {
          slug: 'class-expression',
          title: 'Sınıf ifadesi (Class Expression)',
          summary: "JavaScript'te sınıfı bir değer gibi üretmek; adlı ve adsız sınıf ifadeleri, karışımlar ve C#'ta neden karşılığı olmadığı."
        },
        {
          slug: 'class-members',
          title: 'Sınıf üyeleri (Class Members)',
          summary: 'Bir sınıfın içinde bulunabilecek bütün üye türleri; veri ve davranış, örnek ve statik eksenleri, dizinleyiciler, operatörler ve olaylar.'
        },
        {
          slug: 'class-properties',
          title: 'Sınıf özellikleri (Class Properties)',
          summary: "Özellik sözcüğünün dillere göre anlamı; C#'ta saklanan, hesaplanan ve tembel özellikler, dizinleyiciler ve hangi verinin dışarıya açılacağı."
        },
        {
          slug: 'class-fields',
          title: 'Sınıf alanları (Class Fields)',
          summary: "Sınıf gövdesinde bildirilen alanlar; JavaScript'in genel ve # ile özel alanları, TypeScript'in private'ı ve C# alanlarıyla karşılaştırma."
        },
        {
          slug: 'instance-properties',
          title: 'Örnek özellikleri (Instance Properties)',
          summary: "Her nesnede ayrı tutulan veriler; bellekteki yerleşim, sabit ve dinamik nesne şekli, Python ve JavaScript'te çalışma anında eklenen özellikler."
        },
        {
          slug: 'static-properties',
          title: 'Statik özellikler (Static Properties)',
          summary: 'Sınıfa ait, bütün nesnelerin paylaştığı veriler; genel sınıflarda her kapalı tür için ayrı değer, küresel durum tuzakları ve iş parçacığı güvenliği.'
        },
        {
          slug: 'class-methods',
          title: 'Sınıf metotları (Class Methods)',
          summary: "Sınıf metodu teriminin dillere göre anlamı: Python'da classmethod, Smalltalk ve Ruby'de sınıf tarafı, C#'ta statik metotlar ve statik soyut arayüz üyeleri."
        },
        {
          slug: 'instance-methods',
          title: 'Örnek metotları (Instance Methods)',
          summary: 'Bir nesne üzerinde çağrılan metotlar; gizli this parametresi, null alıcı, metodu temsilciye bağlamak ve genişletme metotları.'
        },
        {
          slug: 'static-methods',
          title: 'Statik metotlar (Static Methods)',
          summary: 'Nesne gerektirmeyen metotlar; örnek üyelerine erişememe, yardımcı sınıflar, fabrika metotları, statik lambdalar ve test edilebilirlik.'
        },
        {
          slug: 'abstract-class',
          title: 'Soyut sınıf (Abstract Class)',
          summary: 'Doğrudan örneklenemeyen, eksik bırakılmış sınıflar; soyut üyeler, korumalı yapıcı ve ortak kodu tek yerde toplamak.'
        },
        {
          slug: 'concrete-class',
          title: 'Somut sınıf (Concrete Class)',
          summary: 'Bütün üyeleri tamamlanmış, örneklenebilen sınıflar; soyut üyeleri uygulama zorunluluğu ve somut sınıflara bağımlılığın maliyeti.'
        },
        {
          slug: 'base-class',
          title: 'Taban sınıf (Base Class)',
          summary: 'Başka sınıfların türediği sınıf; ortak üyeler, protected ve virtual ile türetilmeye açık tasarım ve System.Object.'
        },
        {
          slug: 'derived-class',
          title: 'Türetilmiş sınıf (Derived Class)',
          summary: 'Taban sınıftan türeyen sınıf; neyin miras kalıp neyin kalmadığı, yapıcıların çalışma sırası, yukarı ve aşağı dönüşüm.'
        },
        {
          slug: 'nested-class',
          title: 'İç içe sınıf ve iç sınıf (Nested Class and Inner Class)',
          summary: "Bir sınıfın içinde tanımlanan sınıflar; C#'ta dış sınıfın özel üyelerine erişim, Java'nın dış nesneye bağlı iç sınıfları ve ne zaman kullanılacakları."
        },
        {
          slug: 'anonymous-class',
          title: 'Anonim sınıf (Anonymous Class)',
          summary: "Adı olmayan sınıflar: Java'nın anonim sınıfları, C#'ın anonim türleri, JavaScript'in adsız sınıfları ve lambdaların onların yerini alması."
        },
        {
          slug: 'sealed-class',
          title: 'Mühürlü sınıf ve final sınıf (Sealed Class and Final Class)',
          summary: "Türetilmeye kapalı sınıflar; C#'ta sealed, Java'da final, Java 17'nin izin listeli sealed sınıfları ve sınıfları varsayılan olarak mühürlemek."
        },
        {
          slug: 'partial-class',
          title: 'Kısmi sınıf (Partial Class)',
          summary: 'Bir sınıfı birden çok parçaya ve dosyaya bölmek; kod üreteçleri, kısmi metotlar ve kısmi özellikler.'
        },
        {
          slug: 'generic-class',
          title: 'Genel sınıf (Generic Class)',
          summary: "Tür parametresi alan sınıflar; tür kısıtları, her kapalı tür için ayrı kod ve veri, Java'nın tür silmesiyle farkı."
        },
        {
          slug: 'immutable-class',
          title: 'Değişmez sınıf (Immutable Class)',
          summary: 'Oluşturulduktan sonra durumu değişmeyen sınıflar; readonly, init, record, with ifadesi ve sığ değişmezlik tuzağı.'
        },
        {
          slug: 'mutable-class',
          title: 'Değiştirilebilir sınıf (Mutable Class)',
          summary: 'Durumu zaman içinde değişen sınıflar; ne zaman doğru seçim oldukları, takma ad sorunları ve değişikliği denetim altında tutmak.'
        },
        {
          slug: 'class-responsibility',
          title: 'Sınıfın sorumluluğu (Class Responsibility)',
          summary: 'Bir sınıfın bildikleri ve yaptıkları; CRC kartları, bilgi uzmanı ilkesi ve tek sorumluluğa ilk bakış.'
        },
        {
          slug: 'class-design',
          title: 'Sınıf tasarımı (Class Design)',
          summary: 'İyi bir sınıfı tasarlamanın adımları: ad, dışarıya açık yüzey, değişmezler, değişmezlik, kalıtıma açıklık ve bir kontrol listesi.'
        }
      ]
    },
    {
      no: 4,
      slug: '04-object-structure',
      title: 'Nesne Yapısı',
      summary:
        'Nesnelerin oluşturulması ve üyeleri; eşitlik ve karşılaştırma; kopyalama, sığ ve derin kopya; serileştirme; değiştirilebilirlik, dondurma ve mühürleme; iç içe, anonim, tekil ve birinci sınıf nesneler.',
      topics: [
        {
          slug: 'object-creation',
          title: 'Nesne oluşturma (Object Creation)',
          summary: "Bir nesnenin ortaya çıkabileceği yollar; new dışında fabrika metotları, Type ile çalışma anında oluşturma, yapıcıyı atlayan oluşturma, Python'ın __new__ ve __init__ ayrımı ve oluşturmanın maliyeti."
        },
        {
          slug: 'object-properties-and-methods',
          title: 'Nesnenin özellikleri ve metotları (Object Properties and Methods)',
          summary: "Bir nesnenin üyelerini çalışma anında görmek ve kullanmak; C#'ta yansıma, Python'da vars ve getattr, JavaScript'te kendi ve kalıtılmış özellikler ve özellik tanımlayıcıları."
        },
        {
          slug: 'object-equality',
          title: 'Nesne eşitliği (Object Equality)',
          summary: "Eşitliği doğru tanımlamak; Equals sözleşmesi, IEquatable, kalıtımda simetri sorunu, IEqualityComparer, kayan noktalı sayılar ve Java, Python ve JavaScript'te eşitlik."
        },
        {
          slug: 'object-comparison',
          title: 'Nesne karşılaştırma (Object Comparison)',
          summary: 'Nesneleri sıralamak; IComparable ve IComparer, CompareTo sözleşmesi, birden çok anahtarla sıralama, kültüre duyarlı metin karşılaştırma ve Türkçedeki İ sorunu.'
        },
        {
          slug: 'object-cloning',
          title: 'Nesne kopyalama (Object Cloning)',
          summary: "Bir nesnenin kopyasını üretmek; ICloneable'ın belirsizliği, MemberwiseClone, kayıtların with ifadesi, Java'nın clone metodu, Python'ın copy modülü ve JavaScript'in structuredClone'u."
        },
        {
          slug: 'shallow-copy',
          title: 'Sığ kopya (Shallow Copy)',
          summary: 'Yalnızca en üstteki nesneyi kopyalamak; referansların paylaşılması, değer türü alanlar, koleksiyon kopyaları ve sığ kopyanın yettiği durumlar.'
        },
        {
          slug: 'deep-copy',
          title: 'Derin kopya (Deep Copy)',
          summary: 'Nesne çizgesini bütünüyle kopyalamak; elle derin kopya, döngüler ve paylaşılan parçalar, serileştirmeyle kopyalamanın sınırları ve maliyeti.'
        },
        {
          slug: 'object-serialization',
          title: 'Nesne serileştirme (Object Serialization)',
          summary: 'Nesneyi metne ya da baytlara çevirmek; System.Text.Json, neyin yazıldığı, adlandırma, döngüler, çok biçimli türler ve kaynak üretimi.'
        },
        {
          slug: 'object-deserialization',
          title: 'Ters serileştirme (Object Deserialization)',
          summary: 'Metinden ya da baytlardan nesne kurmak; yapıcının seçilmesi, eksik ve fazla alanlar, tür uyuşmazlıkları, geçerli durumun korunması ve güvenilmeyen veri.'
        },
        {
          slug: 'object-mutability',
          title: 'Nesnenin değiştirilebilirliği ve değişmezliği (Object Mutability and Immutability)',
          summary: "Değişmezliğin nesne ve referans düzeyindeki anlamı; readonly, const ve final'ın neyi kilitlediği, kurulduktan sonra değişmez hale gelen nesneler ve gözlemlenebilir değişmezlik."
        },
        {
          slug: 'object-freezing',
          title: 'Nesne dondurma (Object Freezing)',
          summary: "Tek bir nesneyi değişikliğe kapatmak; JavaScript'te Object.freeze, sığ ve derin dondurma, katı modda hata, Ruby, Python ve C#'taki karşılıkları."
        },
        {
          slug: 'object-sealing',
          title: 'Nesne mühürleme (Object Sealing)',
          summary: "Nesnenin özellik kümesini sabitlemek; JavaScript'te Object.seal ve Object.preventExtensions, üç kilit düzeyi ve mühürlü sınıftan farkı."
        },
        {
          slug: 'nested-objects',
          title: 'İç içe nesneler (Nested Objects)',
          summary: 'Başka nesneleri taşıyan nesneler; iç içe nesne başlatıcıları, null güvenli gezinme, iç içe değişmez nesneleri güncellemek ve uzun erişim zincirleri.'
        },
        {
          slug: 'anonymous-objects',
          title: 'Anonim nesneler (Anonymous Objects)',
          summary: "Adı olmayan nesneler; bir değişkene atanmayan geçici nesneler, JavaScript ve Python'da sınıfsız nesneler ve C#'ta anonim nesnelerin JSON ve API'lerde kullanımı."
        },
        {
          slug: 'singleton-objects',
          title: 'Tekil nesneler (Singleton Objects)',
          summary: "Programda tek örneği olan nesneler; Kotlin ve Scala'nın object bildirimi, modül düzeyindeki nesneler, C#'ta tek örnekli sınıflar ve .NET'teki hazır tekil nesneler."
        },
        {
          slug: 'first-class-objects',
          title: 'Birinci sınıf nesneler (First-Class Objects)',
          summary: 'Değer gibi saklanabilen, aktarılabilen ve döndürülebilen nesneler; fonksiyonların, metotların ve sınıfların dillere göre birinci sınıf olup olmadığı.'
        }
      ]
    },
    {
      no: 5,
      slug: '05-constructors',
      title: 'Yapıcı Metotlar',
      summary:
        'Yapıcıların türleri ve birlikte çalışması; varsayılan, parametreli, birincil ve ikincil, kopyalama, özel ve statik yapıcılar; aşırı yükleme ve zincirleme, kalıtım, çalışma sırası ve yapıcı enjeksiyonu.',
      topics: [
        {
          slug: 'default-constructor',
          title: 'Varsayılan ve parametresiz yapıcı (Default and No-Argument Constructor)',
          summary: "Derleyicinin verdiği yapıcı ile sizin yazdığınız parametresiz yapıcının farkı; struct'larda parametresiz yapıcı, new() kısıtı, serileştiricilerin ve ORM'lerin beklentisi, Java ve C++'taki karşılıkları."
        },
        {
          slug: 'parameterized-constructor',
          title: 'Parametreli yapıcı (Parameterized Constructor)',
          summary: 'Nesneyi ihtiyaç duyduğu verilerle kurmak; koruma ifadeleri ve hazır doğrulama yardımcıları, çok parametre sorunu, parametre nesneleri ve yapıcı parametresi ile required özellik arasındaki seçim.'
        },
        {
          slug: 'constructor-overloading',
          title: 'Yapıcı aşırı yükleme ve zincirleme (Constructor Overloading and Chaining)',
          summary: "Birden çok yapıcı yazmak ve birbirine bağlamak; this ile zincirleme, belirsiz çağrılar, isteğe bağlı parametreler, teleskop yapıcılar ve Java, C++ ve Swift'teki zincirleme kuralları."
        },
        {
          slug: 'primary-constructor',
          title: 'Birincil ve ikincil yapıcılar (Primary and Secondary Constructors)',
          summary: "Kotlin ve Scala'nın birincil ve ikincil yapıcıları; C# 12 birincil yapıcılarının sınıf, struct ve kayıtlardaki farkları, yakalanan parametreler ve ek yapıcıların zorunlu zinciri."
        },
        {
          slug: 'copy-constructor',
          title: 'Kopyalama yapıcısı (Copy Constructor)',
          summary: "Aynı türden bir nesneyi alıp kopyasını kuran yapıcı; C++'ta örtük kopyalama yapıcısı ve üç, beş ve sıfır kuralları, C# kayıtlarının ürettiği kopyalama yapıcısı ve Java'da clone yerine kopyalama yapıcısı."
        },
        {
          slug: 'private-constructor',
          title: 'Özel yapıcı (Private Constructor)',
          summary: 'Dışarıdan çağrılamayan yapıcılar; örneklenmemesi gereken sınıflar, fabrika metotlarına ve tekil nesnelere giden tek kapı, iç içe türlerden erişim, protected ve internal yapıcılar.'
        },
        {
          slug: 'static-constructor',
          title: 'Statik yapıcı (Static Constructor)',
          summary: "Sınıfı bir kez hazırlayan yapıcı; ne zaman çalıştığı, beforefieldinit, genel türlerde her kapalı tür için ayrı çalışması, iş parçacığı güvenliği, Java'nın statik blokları ve modül başlatıcıları."
        },
        {
          slug: 'constructor-inheritance',
          title: 'Yapıcı ve kalıtım (Constructor Inheritance)',
          summary: "Yapıcıların neden kalıtılmadığı ve taban yapıcının nasıl çağrıldığı; örtük base çağrısı, korumalı yapıcılar, C++'ta yapıcı devralma, Python'da super().__init__ ve Java'nın super kuralları."
        },
        {
          slug: 'constructor-execution-order',
          title: 'Yapıcının çalışma sırası (Constructor Execution Order)',
          summary: "Bir nesne kurulurken neyin hangi sırayla çalıştığı; C#, Java ve C++ arasındaki farklar, kurulum sırasında sanal çağrılar, kurulumun ortasında istisna ve this'in erken sızması."
        },
        {
          slug: 'constructor-injection',
          title: 'Yapıcı enjeksiyonu (Constructor Injection)',
          summary: "Bağımlılıkları yapıcı parametresi olarak almak; new yerine parametre, bağımlılıkları elle bağlamak, .NET'in DI kapsayıcısının yapıcı seçmesi ve parametreleri çoğalan yapıcılar."
        }
      ]
    }
  ]
}
