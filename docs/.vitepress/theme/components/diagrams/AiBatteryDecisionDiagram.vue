<template>
  <DiagramFrame caption="Pil %30 iken verilen karar. Kare düğüm ajanın seçimidir, yuvarlak düğüm şansın. Önce temizlemenin beklenen faydası 0,7 × 10 + 0,3 × (−50) = −8, önce şarj olmanınki kesin olarak 5'tir; ajan şarjı seçer. Pil bitme olasılığı 0,05'e inerse temizlemenin beklenen faydası 7 olur ve karar tersine döner.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="yzh12-title yzh12-desc">
      <title id="yzh12-title">Pil durumuna göre beklenen fayda karar ağacı</title>
      <desc id="yzh12-desc">Soldaki kare karar düğümünden iki dal çıkar. Üst dal, önce temizle seçeneğidir ve bir şans düğümüne gider; şans düğümünden 0,7 olasılıkla artı 10, 0,3 olasılıkla eksi 50 sonucuna dallar çıkar ve beklenen fayda eksi 8 yazar. Alt dal, önce şarj ol seçeneğidir ve kesin artı 5 sonucuna gider; bu dal vurgulanmıştır.</desc>
      <defs>
        <marker id="yzh12-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzh12-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="30" y="132" width="120" height="56" rx="4" />
      <text class="t-b" x="90" y="152">Pil %30</text>
      <text class="t-xs t-muted" x="90" y="172">karar</text>

      <path class="l" d="M150 150 L330 92" marker-end="url(#yzh12-ah)" />
      <text class="t-sm t-start" x="180" y="96">Önce temizle</text>

      <circle class="n-info" cx="360" cy="86" r="28" />
      <text class="t-xs t-on-info" x="360" y="86">şans</text>
      <text class="t-xs t-muted" x="360" y="134">BF = 0,7 × 10 + 0,3 × (−50) = −8</text>

      <path class="l" d="M388 78 L516 52" marker-end="url(#yzh12-ah)" />
      <text class="t-xs t-muted" x="450" y="52">0,7</text>
      <path class="l" d="M386 96 L516 120" marker-end="url(#yzh12-ah)" />
      <text class="t-xs t-muted" x="452" y="122">0,3</text>

      <rect class="n-tip" x="520" y="30" width="180" height="40" rx="6" />
      <text class="t-sm t-on-tip" x="610" y="50">+10 · oda temiz</text>
      <rect class="n-danger" x="520" y="100" width="180" height="40" rx="6" />
      <text class="t-sm t-on-danger" x="610" y="120">−50 · yolda kaldı</text>

      <path class="l-accent" d="M150 172 L516 240" marker-end="url(#yzh12-ah-accent)" />
      <text class="t-sm t-start t-accent" x="250" y="222">Önce şarj ol</text>

      <rect class="n-accent" x="520" y="220" width="180" height="40" rx="6" />
      <text class="t-sm t-b t-on-accent" x="610" y="240">+5 · geç ama kesin</text>
      <text class="t-xs t-accent" x="610" y="278">BF = 5 → seçilir</text>
    </svg>
  </DiagramFrame>
</template>
