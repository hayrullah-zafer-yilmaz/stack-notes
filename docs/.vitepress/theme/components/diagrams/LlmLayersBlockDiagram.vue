<template>
  <DiagramFrame caption="Bir Transformer bloğunun içi. Token vektörleri soldan sağa giden artık akışta (residual stream) ilerler. Blok iki kez akıştan bir kopya alır, önce normalleştirir, sonra işler ve sonucu akışa ekler: önce dikkat (token'lar arası bilgi), sonra ileri besleme (her token kendi başına). Blok vektörleri silip yeniden yazmaz, üzerine bir düzeltme ekler.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="lmc3-title lmc3-desc">
      <title id="lmc3-title">Transformer bloğunun iç yapısı</title>
      <desc id="lmc3-desc">Soldaki girdi kutusundan sağdaki çıktı kutusuna yatay bir artık akış çizgisi uzanır. Akıştan yukarı çıkan ilk kol normalizasyon ve dikkat kutularından geçip birinci toplama düğümünde akışa geri eklenir. İkinci kol normalizasyon ve ileri besleme kutularından geçip ikinci toplama düğümünde akışa eklenir.</desc>
      <defs>
        <marker id="lmc3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="lmc3-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-muted" x="222" y="36">1. alt katman: token'lar arası bilgi</text>
      <text class="t-xs t-muted" x="470" y="36">2. alt katman: her token ayrı işlenir</text>

      <rect class="n" x="135" y="60" width="72" height="40" rx="6" />
      <text class="t-sm t-b" x="171" y="80">Norm</text>
      <rect class="n-accent" x="222" y="60" width="90" height="40" rx="6" />
      <text class="t-sm t-b t-on-accent" x="267" y="80">Dikkat</text>

      <rect class="n" x="365" y="60" width="72" height="40" rx="6" />
      <text class="t-sm t-b" x="401" y="80">Norm</text>
      <rect class="n-info" x="452" y="60" width="128" height="40" rx="6" />
      <text class="t-sm t-b t-on-info" x="516" y="80">İleri besleme</text>

      <path class="l" d="M125 200 V80 H131" marker-end="url(#lmc3-ah)" />
      <path class="l" d="M207 80 H218" marker-end="url(#lmc3-ah)" />
      <path class="l" d="M312 80 H330 V184" marker-end="url(#lmc3-ah)" />

      <path class="l" d="M355 200 V80 H361" marker-end="url(#lmc3-ah)" />
      <path class="l" d="M437 80 H448" marker-end="url(#lmc3-ah)" />
      <path class="l" d="M580 80 H590 V184" marker-end="url(#lmc3-ah)" />

      <rect class="n" x="14" y="176" width="92" height="48" rx="6" />
      <text class="t-b" x="60" y="192">Girdi</text>
      <text class="t-xs t-muted t-mono" x="60" y="210">x</text>

      <rect class="n-tip" x="622" y="176" width="88" height="48" rx="6" />
      <text class="t-b t-on-tip" x="666" y="192">Çıktı</text>
      <text class="t-xs t-on-tip" x="666" y="210">aynı boyda</text>

      <path class="l-accent" d="M106 200 H316" />
      <circle class="n-accent" cx="330" cy="200" r="13" />
      <text class="t-b t-on-accent" x="330" y="200">+</text>
      <path class="l-accent" d="M343 200 H576" />
      <circle class="n-accent" cx="590" cy="200" r="13" />
      <text class="t-b t-on-accent" x="590" y="200">+</text>
      <path class="l-accent" d="M603 200 H618" marker-end="url(#lmc3-ah-accent)" />

      <text class="t-xs t-accent" x="230" y="186">artık akış (residual stream)</text>
      <text class="t-xs t-mono t-muted" x="330" y="236">x = x + dikkat(norm(x))</text>
      <text class="t-xs t-mono t-muted" x="590" y="236">x = x + ffn(norm(x))</text>
    </svg>
  </DiagramFrame>
</template>
