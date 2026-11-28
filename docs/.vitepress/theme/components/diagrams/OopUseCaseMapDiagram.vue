<template>
  <DiagramFrame caption="OOP'nin kullanım alanları haritası. Üstteki üç işaret bir projede ne kadar çok varsa, OOP o kadar iyi oturur. Solda bu işaretlerin güçlü olduğu alanlar ve .NET dünyasındaki örnek teknolojiler, sağda uzun ömürlü durumun olmadığı ve başka biçimlerin daha uygun düştüğü işler var.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="opc3-title opc3-desc">
      <title id="opc3-title">OOP'nin iyi oturduğu ve zorlama kaçtığı alanlar</title>
      <desc id="opc3-desc">Üstte üç işaret: uzun ömürlü ve değişen durum, aynı işin birçok çeşidi, uzun yaşayan kod ve büyük ekip. Sol bölge OOP iyi oturur başlığını taşır ve beş kutu içerir: kurumsal uygulama ve web arka ucu (ASP.NET Core), karmaşık iş alanı (alan güdümlü tasarım), masaüstü ve mobil arayüz (WPF, .NET MAUI), oyun ve simülasyon (Unity), kütüphane ve framework (Stream gibi soyut sınıflar). Sağ bölge zorlama kaçar başlığını taşır: veri dönüşümü ve rapor için LINQ zinciri, küçük betik için üst düzey deyimler, yoğun sayısal hesap için diziler ve struct.</desc>
      <defs>
        <marker id="opc3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="20" width="220" height="40" rx="20" />
      <text class="t-sm t-on-accent" x="130" y="40">uzun ömürlü, değişen durum</text>
      <rect class="n-accent" x="250" y="20" width="220" height="40" rx="20" />
      <text class="t-sm t-on-accent" x="360" y="40">aynı işin birçok çeşidi</text>
      <rect class="n-accent" x="480" y="20" width="220" height="40" rx="20" />
      <text class="t-sm t-on-accent" x="590" y="40">uzun yaşayan kod, büyük ekip</text>

      <path class="l" d="M230 60 V90" marker-end="url(#opc3-ah)" />
      <text class="t-xs t-muted t-start" x="240" y="76">işaretler güçlü</text>
      <path class="l l-dash" d="M580 60 V90" marker-end="url(#opc3-ah)" />
      <text class="t-xs t-muted t-start" x="590" y="76">işaretler zayıf</text>

      <rect class="n-tip" x="20" y="96" width="420" height="248" rx="10" />
      <text class="t-b t-on-tip" x="230" y="118">OOP iyi oturur</text>

      <rect class="n" x="36" y="136" width="188" height="56" rx="6" />
      <text class="t-sm t-b" x="130" y="154">Kurumsal, web arka ucu</text>
      <text class="t-xs t-muted" x="130" y="174">ASP.NET Core</text>

      <rect class="n" x="236" y="136" width="188" height="56" rx="6" />
      <text class="t-sm t-b" x="330" y="154">Karmaşık iş alanı</text>
      <text class="t-xs t-muted" x="330" y="174">alan güdümlü tasarım</text>

      <rect class="n" x="36" y="204" width="188" height="56" rx="6" />
      <text class="t-sm t-b" x="130" y="222">Masaüstü, mobil arayüz</text>
      <text class="t-xs t-muted" x="130" y="242">WPF, .NET MAUI</text>

      <rect class="n" x="236" y="204" width="188" height="56" rx="6" />
      <text class="t-sm t-b" x="330" y="222">Oyun, simülasyon</text>
      <text class="t-xs t-muted" x="330" y="242">Unity, C# betikleri</text>

      <rect class="n" x="136" y="272" width="188" height="56" rx="6" />
      <text class="t-sm t-b" x="230" y="290">Kütüphane, framework</text>
      <text class="t-xs t-muted" x="230" y="310">soyut sınıflar, Stream</text>

      <rect class="n-warn" x="460" y="96" width="240" height="248" rx="10" />
      <text class="t-b t-on-warn" x="580" y="118">Zorlama kaçar</text>

      <rect class="n" x="476" y="136" width="208" height="56" rx="6" />
      <text class="t-sm t-b" x="580" y="154">Veri dönüşümü, rapor</text>
      <text class="t-xs t-muted" x="580" y="174">daha uygun: LINQ zinciri</text>

      <rect class="n" x="476" y="204" width="208" height="56" rx="6" />
      <text class="t-sm t-b" x="580" y="222">Küçük betik</text>
      <text class="t-xs t-muted" x="580" y="242">daha uygun: üst düzey deyimler</text>

      <rect class="n" x="476" y="272" width="208" height="56" rx="6" />
      <text class="t-sm t-b" x="580" y="290">Yoğun sayısal hesap</text>
      <text class="t-xs t-muted" x="580" y="310">daha uygun: diziler, struct</text>
    </svg>
  </DiagramFrame>
</template>
