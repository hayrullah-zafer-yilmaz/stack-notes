<template>
  <DiagramFrame caption="Tek dille full-stack: aynı dil ve aynı paket ekosistemi tarayıcıda, sunucuda, mobilde, masaüstünde ve edge'de kullanılır. Doğrulama gibi ortak kod tek bir modülde yazılıp her yerde paylaşılabilir.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="fs-title fs-desc">
      <title id="fs-title">Tek dille full-stack geliştirme</title>
      <desc id="fs-desc">Üstte JavaScript ve npm. Altında beş hedef: tarayıcı, sunucu, mobil, masaüstü, edge. En altta tarayıcı, sunucu ve mobil tarafından paylaşılan ortak doğrulama modülü.</desc>
      <defs>
        <marker id="fs-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="fs-ah-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-accent" x="20" y="16" width="680" height="46" rx="6" />
      <text class="t-b t-on-accent" x="360" y="39">Tek dil, tek ekosistem: JavaScript (+ TypeScript) ve npm</text>

      <path class="l" d="M82 62 V98" marker-end="url(#fs-ah)" />
      <path class="l" d="M221 62 V98" marker-end="url(#fs-ah)" />
      <path class="l" d="M360 62 V98" marker-end="url(#fs-ah)" />
      <path class="l" d="M499 62 V98" marker-end="url(#fs-ah)" />
      <path class="l" d="M638 62 V98" marker-end="url(#fs-ah)" />

      <rect class="n" x="20" y="100" width="124" height="68" rx="6" />
      <text class="t-b" x="82" y="124">Tarayıcı</text>
      <text class="t-sm t-muted" x="82" y="146">React, Vue</text>

      <rect class="n" x="159" y="100" width="124" height="68" rx="6" />
      <text class="t-b" x="221" y="124">Sunucu</text>
      <text class="t-sm t-muted" x="221" y="146">Node.js, Bun</text>

      <rect class="n" x="298" y="100" width="124" height="68" rx="6" />
      <text class="t-b" x="360" y="124">Mobil</text>
      <text class="t-sm t-muted" x="360" y="146">React Native</text>

      <rect class="n" x="437" y="100" width="124" height="68" rx="6" />
      <text class="t-b" x="499" y="124">Masaüstü</text>
      <text class="t-sm t-muted" x="499" y="146">Electron</text>

      <rect class="n" x="576" y="100" width="124" height="68" rx="6" />
      <text class="t-b" x="638" y="124">Edge</text>
      <text class="t-sm t-muted" x="638" y="146">Workers</text>

      <path class="l-tip l-dash" d="M82 168 L230 206" marker-end="url(#fs-ah-tip)" />
      <path class="l-tip l-dash" d="M221 168 L300 206" marker-end="url(#fs-ah-tip)" />
      <path class="l-tip l-dash" d="M360 168 L380 206" marker-end="url(#fs-ah-tip)" />

      <rect class="n-tip" x="160" y="208" width="400" height="46" rx="6" />
      <text class="t-sm t-b t-mono t-on-tip" x="360" y="224">ortak/dogrula.js</text>
      <text class="t-xs t-on-tip" x="360" y="242">Aynı doğrulama kodu istemcide, sunucuda ve mobilde</text>
    </svg>
  </DiagramFrame>
</template>
