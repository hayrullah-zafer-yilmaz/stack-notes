<template>
  <DiagramFrame caption="Gruplama parantezi ağacın şeklini değiştirir: solda * işlemi + işleminin alt dalıdır ve önce hesaplanır; sağda parantez + işlemini * işleminin altına indirir. Parantezin kendisi ağaçta ayrı bir düğüm olarak kalmaz; yalnızca hangi işlemin hangisinin içinde olduğunu belirler.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="e4-title e4-desc">
      <title id="e4-title">Gruplamanın sözdizimi ağacına etkisi</title>
      <desc id="e4-desc">Solda 2 + 3 * 4 ifadesinin ağacı: kökte artı, sol çocuk 2, sağ çocuk çarpı; çarpının çocukları 3 ve 4. Sonuç 14. Sağda (2 + 3) * 4 ifadesinin ağacı: kökte çarpı, sol çocuk artı, sağ çocuk 4; artının çocukları 2 ve 3. Sonuç 20.</desc>

      <path class="l l-dash l-thin" d="M360 16 V284" />

      <rect class="n-plain" x="60" y="16" width="240" height="36" rx="6" />
      <text class="t t-mono t-b" x="180" y="34">2 + 3 * 4</text>

      <path class="l" d="M180 114 L100 150" />
      <path class="l" d="M180 114 L260 150" />
      <path class="l" d="M260 184 L210 220" />
      <path class="l" d="M260 184 L310 220" />

      <rect class="n-accent" x="156" y="80" width="48" height="34" rx="6" />
      <text class="t t-mono t-b t-on-accent" x="180" y="97">+</text>
      <rect class="n" x="76" y="150" width="48" height="34" rx="6" />
      <text class="t t-mono" x="100" y="167">2</text>
      <rect class="n-strong" x="236" y="150" width="48" height="34" rx="6" />
      <text class="t t-mono t-b" x="260" y="167">*</text>
      <rect class="n" x="186" y="220" width="48" height="34" rx="6" />
      <text class="t t-mono" x="210" y="237">3</text>
      <rect class="n" x="286" y="220" width="48" height="34" rx="6" />
      <text class="t t-mono" x="310" y="237">4</text>

      <text class="t-sm" x="180" y="276">önce 3 * 4 = 12, sonra 2 + 12 → 14</text>

      <rect class="n-plain" x="420" y="16" width="240" height="36" rx="6" />
      <text class="t t-mono t-b" x="540" y="34">(2 + 3) * 4</text>

      <path class="l" d="M540 114 L460 150" />
      <path class="l" d="M540 114 L620 150" />
      <path class="l" d="M460 184 L410 220" />
      <path class="l" d="M460 184 L510 220" />

      <rect class="n-accent" x="516" y="80" width="48" height="34" rx="6" />
      <text class="t t-mono t-b t-on-accent" x="540" y="97">*</text>
      <rect class="n-strong" x="436" y="150" width="48" height="34" rx="6" />
      <text class="t t-mono t-b" x="460" y="167">+</text>
      <rect class="n" x="596" y="150" width="48" height="34" rx="6" />
      <text class="t t-mono" x="620" y="167">4</text>
      <rect class="n" x="386" y="220" width="48" height="34" rx="6" />
      <text class="t t-mono" x="410" y="237">2</text>
      <rect class="n" x="486" y="220" width="48" height="34" rx="6" />
      <text class="t t-mono" x="510" y="237">3</text>

      <text class="t-sm" x="540" y="276">önce 2 + 3 = 5, sonra 5 * 4 → 20</text>
    </svg>
  </DiagramFrame>
</template>
