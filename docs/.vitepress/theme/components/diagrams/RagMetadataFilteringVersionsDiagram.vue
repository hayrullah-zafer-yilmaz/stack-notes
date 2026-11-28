<template>
  <DiagramFrame caption="Sayfadaki üç sürümün geçerlilik aralıkları. v1 2023 başından 2025 sonuna, v2 2026 başından bu yana yürürlükte; v3 2027'de başlayacak bir taslak. 4 Aralık 2026'da sorulan bir soru için doğru sürüm v2, 2024 ortasını soran bir soru için v1'dir. Taslak hiçbir tarihte cevaba kaynak olmaz. Vektör araması bu aralıkları bilmez; filtreyi üst veri sağlar.">
    <svg viewBox="0 0 720 230" role="img" aria-labelledby="r08j-title r08j-desc">
      <title id="r08j-title">Sürümlerin geçerlilik aralıkları ve tarih filtresi</title>
      <desc id="r08j-desc">2023'ten 2028'e uzanan bir zaman ekseni. Üç yatay çubuk: v1, 2023 başından 2025 sonuna, haftada bir gün; v2, 2026 başından itibaren açık uçlu, haftada iki gün; v3, 2027'den itibaren kesikli çizilmiş bir taslak. İki dikey kesikli çizgi: 1 Haziran 2024 çizgisi v1'i, 4 Aralık 2026 çizgisi v2'yi keser.</desc>

      <path class="l-axis" d="M100 190 H660" />
      <path class="l l-thin" d="M100 190 V196" />
      <text class="t-xs t-muted" x="100" y="208">2023</text>
      <path class="l l-thin" d="M210 190 V196" />
      <text class="t-xs t-muted" x="210" y="208">2024</text>
      <path class="l l-thin" d="M320 190 V196" />
      <text class="t-xs t-muted" x="320" y="208">2025</text>
      <path class="l l-thin" d="M430 190 V196" />
      <text class="t-xs t-muted" x="430" y="208">2026</text>
      <path class="l l-thin" d="M540 190 V196" />
      <text class="t-xs t-muted" x="540" y="208">2027</text>
      <path class="l l-thin" d="M650 190 V196" />
      <text class="t-xs t-muted" x="650" y="208">2028</text>

      <text class="t-sm t-b t-end" x="90" y="74">v1</text>
      <rect class="n-info" x="100" y="60" width="330" height="28" rx="3" />
      <text class="t-xs t-b t-on-info" x="265" y="74">yürürlükte · haftada bir gün</text>

      <text class="t-sm t-b t-end" x="90" y="114">v2</text>
      <rect class="n-tip" x="430" y="100" width="230" height="28" rx="3" />
      <text class="t-xs t-b t-on-tip" x="545" y="114">yürürlükte · haftada iki gün →</text>

      <text class="t-sm t-b t-end" x="90" y="154">v3</text>
      <rect class="n-ghost" x="540" y="140" width="120" height="28" rx="3" />
      <text class="t-xs t-b" x="600" y="154">taslak · üç gün</text>

      <path class="l-accent l-dash" d="M256 40 V184" />
      <text class="t-xs t-b t-accent" x="256" y="30">2024-06-01 → v1</text>
      <path class="l-accent l-dash" d="M532 40 V184" />
      <text class="t-xs t-b t-accent" x="532" y="30">bugün (2026-12-04) → v2</text>
    </svg>
  </DiagramFrame>
</template>
