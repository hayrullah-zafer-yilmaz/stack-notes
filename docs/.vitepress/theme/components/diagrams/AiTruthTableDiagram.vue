<template>
  <DiagramFrame caption="itertools.product, doğruluk tablosunun satırlarını bir karar ağacı gibi üretir. Her değişken her dalı ikiye böler: P için iki dal, Q için dört yaprak. n değişkenli bir formülün tablosunda 2ⁿ satır vardır.">
    <svg viewBox="0 0 720 345" role="img" aria-labelledby="yzd1-title yzd1-desc">
      <title id="yzd1-title">İki değişkenli doğruluk tablosunun satırları</title>
      <desc id="yzd1-desc">Kökten P = D ve P = Y diye iki dal çıkar. Her daldan Q = D ve Q = Y diye ikişer dal daha çıkar. Dört yaprak, product fonksiyonunun ürettiği dört demettir: (True, True), (True, False), (False, True) ve (False, False).</desc>

      <text class="t-xs t-muted t-start" x="12" y="40">başlangıç</text>
      <text class="t-xs t-muted t-start" x="12" y="110">değişken P</text>
      <text class="t-xs t-muted t-start" x="12" y="180">değişken Q</text>
      <text class="t-xs t-muted t-start" x="12" y="252">satırlar</text>

      <path class="l" d="M397 57 L252 93" />
      <path class="l" d="M397 57 L542 93" />
      <path class="l" d="M252 127 L180 163" />
      <path class="l" d="M252 127 L325 163" />
      <path class="l" d="M542 127 L470 163" />
      <path class="l" d="M542 127 L615 163" />
      <path class="l" d="M180 197 V232" />
      <path class="l" d="M325 197 V232" />
      <path class="l" d="M470 197 V232" />
      <path class="l" d="M615 197 V232" />

      <rect class="n-strong" x="352" y="23" width="90" height="34" rx="6" />
      <text class="t-sm" x="397" y="40">kök</text>

      <rect class="n-accent" x="202" y="93" width="100" height="34" rx="6" />
      <text class="t-sm t-on-accent" x="252" y="110">P = D</text>
      <rect class="n-accent" x="492" y="93" width="100" height="34" rx="6" />
      <text class="t-sm t-on-accent" x="542" y="110">P = Y</text>

      <rect class="n-info" x="130" y="163" width="100" height="34" rx="6" />
      <text class="t-sm t-on-info" x="180" y="180">Q = D</text>
      <rect class="n-info" x="275" y="163" width="100" height="34" rx="6" />
      <text class="t-sm t-on-info" x="325" y="180">Q = Y</text>
      <rect class="n-info" x="420" y="163" width="100" height="34" rx="6" />
      <text class="t-sm t-on-info" x="470" y="180">Q = D</text>
      <rect class="n-info" x="565" y="163" width="100" height="34" rx="6" />
      <text class="t-sm t-on-info" x="615" y="180">Q = Y</text>

      <rect class="n" x="116" y="232" width="128" height="44" rx="6" />
      <text class="t-sm t-mono" x="180" y="247">(True, True)</text>
      <text class="t-xs t-muted" x="180" y="265">1. satır</text>
      <rect class="n" x="261" y="232" width="128" height="44" rx="6" />
      <text class="t-sm t-mono" x="325" y="247">(True, False)</text>
      <text class="t-xs t-muted" x="325" y="265">2. satır</text>
      <rect class="n" x="406" y="232" width="128" height="44" rx="6" />
      <text class="t-sm t-mono" x="470" y="247">(False, True)</text>
      <text class="t-xs t-muted" x="470" y="265">3. satır</text>
      <rect class="n" x="551" y="232" width="128" height="44" rx="6" />
      <text class="t-sm t-mono" x="615" y="247">(False, False)</text>
      <text class="t-xs t-muted" x="615" y="265">4. satır</text>

      <rect class="n-tip" x="160" y="296" width="480" height="36" rx="6" />
      <text class="t-sm t-on-tip" x="400" y="314">Her yeni değişken her dalı ikiye böler: n değişken → 2ⁿ satır</text>
    </svg>
  </DiagramFrame>
</template>
