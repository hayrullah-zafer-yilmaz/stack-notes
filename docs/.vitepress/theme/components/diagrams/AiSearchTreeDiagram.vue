<template>
  <DiagramFrame caption="Genişlik öncelikli aramada iki genişletmeden sonraki arama ağacı. Ev ve Fırın genişletildi; Çarşı, Park ve Fırın'ın iki çocuğu sınırda bekliyor. Park durumu ağaçta iki kez görünür: her düğüm bir duruma giden farklı bir yolu ve o yolun maliyetini taşır.">
    <svg viewBox="0 0 720 335" role="img" aria-labelledby="yzd12-title yzd12-desc">
      <title id="yzd12-title">Arama ağacı ve sınır</title>
      <desc id="yzd12-desc">Kök düğüm Ev, yol maliyeti 0. Çocukları Fırın (4), Çarşı (7) ve Park (2). Fırın'ın çocukları Park (7) ve Okul (13). Ev ve Fırın genişletilmiş düğümlerdir; Çarşı, iki Park ve Okul sınırdadır. Kesikli turuncu bir eğri iki Park düğümünü birleştirir: aynı durum, iki farklı yol.</desc>

      <path class="l" d="M360 62 L170 108" />
      <path class="l" d="M360 62 L360 108" />
      <path class="l" d="M360 62 L550 108" />
      <path class="l" d="M170 152 L100 198" />
      <path class="l" d="M170 152 L240 198" />

      <path class="l-warn l-dash" d="M100 242 C100 300, 550 300, 550 152" />
      <text class="t-xs t-warn" x="330" y="298">aynı durum (Park), iki farklı yol</text>

      <rect class="n-strong" x="305" y="18" width="110" height="44" rx="6" />
      <text class="t-sm t-b" x="360" y="33">Ev</text>
      <text class="t-xs t-muted" x="360" y="50">yol: 0 dk</text>

      <rect class="n-strong" x="115" y="108" width="110" height="44" rx="6" />
      <text class="t-sm t-b" x="170" y="123">Fırın</text>
      <text class="t-xs t-muted" x="170" y="140">yol: 4 dk</text>

      <rect class="n-info" x="305" y="108" width="110" height="44" rx="6" />
      <text class="t-sm t-on-info" x="360" y="123">Çarşı</text>
      <text class="t-xs t-on-info" x="360" y="140">yol: 7 dk</text>

      <rect class="n-info" x="495" y="108" width="110" height="44" rx="6" />
      <text class="t-sm t-on-info" x="550" y="123">Park</text>
      <text class="t-xs t-on-info" x="550" y="140">yol: 2 dk</text>

      <rect class="n-info" x="45" y="198" width="110" height="44" rx="6" />
      <text class="t-sm t-on-info" x="100" y="213">Park</text>
      <text class="t-xs t-on-info" x="100" y="230">yol: 7 dk</text>

      <rect class="n-info" x="185" y="198" width="110" height="44" rx="6" />
      <text class="t-sm t-on-info" x="240" y="213">Okul</text>
      <text class="t-xs t-on-info" x="240" y="230">yol: 13 dk</text>

      <rect class="n-strong" x="180" y="314" width="20" height="14" rx="3" />
      <text class="t-xs t-start" x="208" y="321">genişletildi</text>
      <rect class="n-info" x="330" y="314" width="20" height="14" rx="3" />
      <text class="t-xs t-start" x="358" y="321">sınırda (frontier)</text>
    </svg>
  </DiagramFrame>
</template>
