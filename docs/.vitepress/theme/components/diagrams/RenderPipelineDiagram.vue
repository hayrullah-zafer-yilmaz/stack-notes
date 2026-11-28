<template>
  <DiagramFrame caption="Bir karenin (frame) üretim hattı. Değiştirdiğiniz CSS özelliği hattın hangi aşamadan itibaren yeniden çalışacağını belirler: geometri değişirse Layout'tan, yalnızca renk değişirse Paint'ten, transform ve opacity değişirse yalnızca Composite aşamasından. Stil yazdıktan sonra offsetHeight gibi bir geometri değeri okumak Layout'u o anda zorla çalıştırır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="rp-title rp-desc">
      <title id="rp-title">Tarayıcı render hattı</title>
      <desc id="rp-desc">JavaScript, Style, Layout, Paint ve Composite aşamaları soldan sağa. Altında üç şerit: geometri özellikleri Layout, Paint ve Composite'i; renk özellikleri Paint ve Composite'i; transform ve opacity yalnızca Composite'i tetikler.</desc>
      <defs>
        <marker id="rp-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="rp-ah-danger" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-danger" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-danger l-dash" d="M74 56 C 74 26, 364 26, 364 54" marker-end="url(#rp-ah-danger)" />
      <text class="t-xs t-danger" x="219" y="22">offsetHeight gibi bir okuma Layout'u hemen zorlar</text>

      <rect class="n-accent" x="15" y="58" width="118" height="60" rx="6" />
      <text class="t-b t-on-accent" x="74" y="80">JavaScript</text>
      <text class="t-xs t-on-accent" x="74" y="100">olay, rAF, DOM</text>

      <rect class="n" x="160" y="58" width="118" height="60" rx="6" />
      <text class="t-b" x="219" y="80">Style</text>
      <text class="t-xs t-muted" x="219" y="100">stil hesaplama</text>

      <rect class="n" x="305" y="58" width="118" height="60" rx="6" />
      <text class="t-b" x="364" y="80">Layout</text>
      <text class="t-xs t-muted" x="364" y="100">geometri (reflow)</text>

      <rect class="n" x="450" y="58" width="118" height="60" rx="6" />
      <text class="t-b" x="509" y="80">Paint</text>
      <text class="t-xs t-muted" x="509" y="100">boyama (repaint)</text>

      <rect class="n-tip" x="595" y="58" width="118" height="60" rx="6" />
      <text class="t-b t-on-tip" x="654" y="80">Composite</text>
      <text class="t-xs t-on-tip" x="654" y="100">katman birleştirme</text>

      <path class="l" d="M133 88 H157" marker-end="url(#rp-ah)" />
      <path class="l" d="M278 88 H302" marker-end="url(#rp-ah)" />
      <path class="l" d="M423 88 H447" marker-end="url(#rp-ah)" />
      <path class="l" d="M568 88 H592" marker-end="url(#rp-ah)" />

      <text class="t-xs t-muted t-start" x="15" y="150">Değişen özellik</text>
      <text class="t-xs t-muted t-start" x="305" y="150">Yeniden çalışan aşamalar</text>
      <path class="l l-thin" d="M15 162 H713" />

      <text class="t-sm t-mono t-start" x="15" y="186">width, top, margin, font-size</text>
      <rect class="n-danger" x="305" y="174" width="408" height="24" rx="4" />
      <text class="t-sm t-on-danger" x="509" y="186">Layout → Paint → Composite (en pahalı)</text>

      <text class="t-sm t-mono t-start" x="15" y="226">color, background, box-shadow</text>
      <rect class="n-warn" x="450" y="214" width="263" height="24" rx="4" />
      <text class="t-sm t-on-warn" x="581" y="226">Paint → Composite</text>

      <text class="t-sm t-mono t-start" x="15" y="266">transform, opacity</text>
      <rect class="n-tip" x="595" y="254" width="118" height="24" rx="4" />
      <text class="t-sm t-on-tip" x="654" y="266">Composite</text>
    </svg>
  </DiagramFrame>
</template>
