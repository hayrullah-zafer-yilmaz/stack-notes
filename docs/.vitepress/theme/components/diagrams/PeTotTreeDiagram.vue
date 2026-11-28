<template>
  <DiagramFrame caption="Sayfadaki Python simülasyonunun ilk katmanından bir kesit: 1, 5, 7, 9 ile ilk adımda 31 aday çıkar; burada beşi görülüyor. Kaba sezgi hepsine aynı puanı (0,5) verdiği için ışın genişliği 1 olan arama ilk adayı seçer ve çıkmaza girer. Işın genişliği 5 olunca doğru dal da sınırda kalır ve sonraki adımlarda kesin değerlendirmelerle 24'e ulaşılır.">
    <svg viewBox="0 0 720 350" role="img" aria-labelledby="ped7-title ped7-desc">
      <title id="ped7-title">24 oyunu için bir düşünce ağacı kesiti</title>
      <desc id="ped7-desc">Kökte 1 5 7 9. Altında beş aday durum, hepsinin puanı 0,5: 1 + 5 = 6 kalan 6 7 9; 5 − 1 = 4 kalan 4 7 9; 1 + 7 = 8 kalan 5 8 9; 7 − 1 = 6 kalan 5 6 9; 9 − 1 = 8 kalan 5 7 8. Işın genişliği 1 olunca ilk aday seçilir ve 6 7 9 ile 24 yapılamaz. Işın genişliği 5 olunca 7 − 1 = 6 dalı da kalır: ardından 9 − 5 = 4 kalan 4 6 kesin, sonra 4 × 6 = 24.</desc>

      <rect class="n-strong" x="300" y="16" width="120" height="36" rx="6" />
      <text class="t-sm t-b t-mono" x="360" y="34">1 5 7 9</text>

      <path class="l l-thin" d="M360 52 L84 98" />
      <path class="l l-thin" d="M360 52 L220 98" />
      <path class="l l-thin" d="M360 52 L356 98" />
      <path class="l-accent" d="M360 52 L492 98" />
      <path class="l l-thin" d="M360 52 L628 98" />

      <rect class="n-warn" x="20" y="98" width="128" height="52" rx="5" />
      <text class="t-xs t-mono t-on-warn" x="84" y="116">1 + 5 = 6</text>
      <text class="t-xs t-mono t-on-warn" x="84" y="134">kalan 6 7 9 · 0,5</text>

      <rect class="n" x="156" y="98" width="128" height="52" rx="5" />
      <text class="t-xs t-mono" x="220" y="116">5 − 1 = 4</text>
      <text class="t-xs t-mono" x="220" y="134">kalan 4 7 9 · 0,5</text>

      <rect class="n" x="292" y="98" width="128" height="52" rx="5" />
      <text class="t-xs t-mono" x="356" y="116">1 + 7 = 8</text>
      <text class="t-xs t-mono" x="356" y="134">kalan 5 8 9 · 0,5</text>

      <rect class="n-accent" x="428" y="98" width="128" height="52" rx="5" />
      <text class="t-xs t-mono t-on-accent" x="492" y="116">7 − 1 = 6</text>
      <text class="t-xs t-mono t-on-accent" x="492" y="134">kalan 5 6 9 · 0,5</text>

      <rect class="n" x="564" y="98" width="128" height="52" rx="5" />
      <text class="t-xs t-mono" x="628" y="116">9 − 1 = 8</text>
      <text class="t-xs t-mono" x="628" y="134">kalan 5 7 8 · 0,5</text>

      <path class="l-dash l" d="M16 164 H696" />
      <text class="t-xs t-muted t-start" x="20" y="178">b = 1: yalnızca ilk aday kalır</text>
      <text class="t-xs t-muted t-end" x="696" y="178">b = 5: beş adayın hepsi sınırda kalır</text>

      <path class="l-danger" d="M84 150 V206" />
      <rect class="n-danger" x="20" y="206" width="128" height="52" rx="5" />
      <text class="t-xs t-on-danger" x="84" y="224">6 7 9 ile</text>
      <text class="t-xs t-on-danger" x="84" y="242">24 yapılamaz</text>

      <path class="l-accent" d="M492 150 V206" />
      <rect class="n-tip" x="428" y="206" width="128" height="52" rx="5" />
      <text class="t-xs t-mono t-on-tip" x="492" y="224">9 − 5 = 4</text>
      <text class="t-xs t-mono t-on-tip" x="492" y="242">kalan 4 6 · kesin</text>

      <path class="l-accent" d="M492 258 V290" />
      <rect class="n-tip" x="428" y="290" width="128" height="40" rx="5" />
      <text class="t-sm t-b t-mono t-on-tip" x="492" y="310">4 × 6 = 24</text>
    </svg>
  </DiagramFrame>
</template>
