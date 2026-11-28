<template>
  <DiagramFrame caption="İki ayrıştırma biçimi. Üstte klasik düzen: algı, işlev dilimlerinden sırayla geçer ve bir dilim durursa bütün zincir durur. Altta Brooks'un 1986'da önerdiği düzen: her katman algılayıcıdan eyleyiciye kendi başına bağlanan bir davranıştır; üstteki katman gerektiğinde alttakinin sinyalini bastırır, alttakiler çalışmayı sürdürür.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="yzh1-title yzh1-desc">
      <title id="yzh1-title">Yatay işlev dilimleri ile dikey davranış katmanlarının karşılaştırması</title>
      <desc id="yzh1-desc">Solda algılayıcılar, sağda eyleyiciler için iki dikey şerit vardır. Üst bölümde algılama, modelleme, planlama, görev yürütme ve motor kontrolü kutuları soldan sağa tek bir zincir oluşturur. Alt bölümde engelden kaçma, dolaşma, keşfetme ve harita çıkarma katmanları üst üste durur; her biri algılayıcılardan eyleyicilere ayrı bir okla bağlanır.</desc>
      <defs>
        <marker id="yzh1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzh1-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="40" width="36" height="264" rx="6" />
      <text class="t-sm t-b" x="38" y="172" transform="rotate(-90 38 172)">Algılayıcılar</text>
      <rect class="n-strong" x="664" y="40" width="36" height="264" rx="6" />
      <text class="t-sm t-b" x="682" y="172" transform="rotate(-90 682 172)">Eyleyiciler</text>

      <text class="t-b" x="360" y="22">Klasik ayrıştırma: işlev dilimleri</text>

      <rect class="n" x="76" y="46" width="100" height="52" rx="6" />
      <text class="t-sm" x="126" y="72">Algılama</text>
      <rect class="n" x="193" y="46" width="100" height="52" rx="6" />
      <text class="t-sm" x="243" y="72">Modelleme</text>
      <rect class="n" x="310" y="46" width="100" height="52" rx="6" />
      <text class="t-sm" x="360" y="72">Planlama</text>
      <rect class="n" x="427" y="46" width="100" height="52" rx="6" />
      <text class="t-sm" x="477" y="64">Görev</text>
      <text class="t-sm" x="477" y="80">yürütme</text>
      <rect class="n" x="544" y="46" width="100" height="52" rx="6" />
      <text class="t-sm" x="594" y="64">Motor</text>
      <text class="t-sm" x="594" y="80">kontrolü</text>

      <path class="l" d="M56 72 H72" marker-end="url(#yzh1-ah)" />
      <path class="l" d="M176 72 H189" marker-end="url(#yzh1-ah)" />
      <path class="l" d="M293 72 H306" marker-end="url(#yzh1-ah)" />
      <path class="l" d="M410 72 H423" marker-end="url(#yzh1-ah)" />
      <path class="l" d="M527 72 H540" marker-end="url(#yzh1-ah)" />
      <path class="l" d="M644 72 H660" marker-end="url(#yzh1-ah)" />

      <text class="t-b" x="360" y="132">Brooks (1986): davranış katmanları</text>

      <rect class="n-accent" x="76" y="150" width="568" height="30" rx="6" />
      <text class="t-sm t-on-accent" x="360" y="165">Düzey 3 · harita çıkar, yol planla</text>
      <rect class="n-accent" x="76" y="190" width="568" height="30" rx="6" />
      <text class="t-sm t-on-accent" x="360" y="205">Düzey 2 · uzaktaki ulaşılabilir yerlere git (keşfet)</text>
      <rect class="n-accent" x="76" y="230" width="568" height="30" rx="6" />
      <text class="t-sm t-on-accent" x="360" y="245">Düzey 1 · bir şeye çarpmadan dolaş</text>
      <rect class="n-accent" x="76" y="270" width="568" height="30" rx="6" />
      <text class="t-sm t-on-accent" x="360" y="285">Düzey 0 · nesnelere çarpmaktan kaçın</text>

      <path class="l-accent" d="M56 165 H72" marker-end="url(#yzh1-ah-accent)" />
      <path class="l-accent" d="M56 205 H72" marker-end="url(#yzh1-ah-accent)" />
      <path class="l-accent" d="M56 245 H72" marker-end="url(#yzh1-ah-accent)" />
      <path class="l-accent" d="M56 285 H72" marker-end="url(#yzh1-ah-accent)" />
      <path class="l-accent" d="M644 165 H660" marker-end="url(#yzh1-ah-accent)" />
      <path class="l-accent" d="M644 205 H660" marker-end="url(#yzh1-ah-accent)" />
      <path class="l-accent" d="M644 245 H660" marker-end="url(#yzh1-ah-accent)" />
      <path class="l-accent" d="M644 285 H660" marker-end="url(#yzh1-ah-accent)" />

      <text class="t-xs t-muted" x="360" y="324">Üst katman alttakinin sinyalini bastırabilir; alttaki katmanlar çalışmayı sürdürür.</text>
    </svg>
  </DiagramFrame>
</template>
