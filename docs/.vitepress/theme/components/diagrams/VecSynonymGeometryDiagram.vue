<template>
  <DiagramFrame caption="Solda seyrek temsil: araba ve otomobil ayrı eksenlerdir ve vektörleri birbirine diktir; aralarındaki benzerlik, kedi ile arabanınkinden farksızdır. Sağda yoğun temsil: üç sözcük aynı boyutları paylaşır; araba ile otomobil arasındaki açı çok küçük, kedi ise başka bir yöndedir. Okların yönü benzerliği, aralarındaki açı farkı gösterir.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vca8-title vca8-desc">
      <title id="vca8-title">Eşanlamlılar: seyrek ve yoğun vektörlerde</title>
      <desc id="vca8-desc">İki panel. Sol panelde iki dik eksen: yatay araba, dikey otomobil. Araba vektörü yatay, otomobil vektörü dikey; aralarında doksan derecelik açı işareti ve benzerlik sıfır notu var. Sağ panelde ortak bir başlangıç noktasından üç ok çıkar: araba ve otomobil okları neredeyse üst üste, aralarında küçük bir açı; kedi oku başka yöne gider.</desc>
      <defs>
        <marker id="vca8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vca8-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vca8-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="180" y="22">Seyrek: her sözcük kendi ekseninde</text>
      <path class="l-axis" d="M70 230 H320" />
      <path class="l-axis" d="M70 230 V50" />
      <text class="t-xs t-muted t-end" x="320" y="248">"araba" boyutu</text>
      <text class="t-xs t-muted t-start" x="78" y="50">"otomobil" boyutu</text>
      <path class="l-accent" d="M70 230 H270" marker-end="url(#vca8-aha)" />
      <path class="l-accent" d="M70 230 V90" marker-end="url(#vca8-aha)" />
      <path class="l l-thin" d="M70 206 H94 V230" />
      <text class="t-sm t-b t-accent" x="240" y="214">araba</text>
      <text class="t-sm t-b t-accent t-start" x="80" y="110">otomobil</text>
      <text class="t-sm t-warn t-start" x="120" y="170">açı 90°, benzerlik 0</text>

      <path class="l l-thin l-dash" d="M360 20 V260" />

      <text class="t-sm t-b" x="540" y="22">Yoğun: ortak boyutlar</text>
      <circle class="dot" cx="430" cy="220" r="4" />
      <path class="l-accent" d="M430 220 L670 120" marker-end="url(#vca8-aha)" />
      <path class="l-accent" d="M430 220 L664 96" marker-end="url(#vca8-aha)" />
      <path class="l-warn" d="M430 220 L520 60" marker-end="url(#vca8-ahw)" />
      <path class="l l-thin" d="M520 183 A100 100 0 0 0 517 172" />
      <text class="t-sm t-b t-accent t-end" x="700" y="140">araba</text>
      <text class="t-sm t-b t-accent t-end" x="700" y="84">otomobil</text>
      <text class="t-sm t-b t-warn t-start" x="530" y="60">kedi</text>
      <text class="t-xs t-tip t-start" x="540" y="200">küçük açı: benzerlik ≈ 1</text>
      <text class="t-xs t-warn t-start" x="390" y="110">büyük açı:</text>
      <text class="t-xs t-warn t-start" x="390" y="126">benzerlik ≈ 0</text>
    </svg>
  </DiagramFrame>
</template>
