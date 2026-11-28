<template>
  <DiagramFrame caption="Kosinüs benzerliği iki ok arasındaki açıya bakar. Aynı yöne bakan oklar için 1, dik oklar için 0, tam ters yöne bakan oklar için −1 çıkar. İlk panelde e oku a'nın iki katı uzunluktadır ama yönü aynıdır; kosinüs uzunluğa bakmadığı için sonuç yine 1'dir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcc3-title vcc3-desc">
      <title id="vcc3-title">Açıya göre kosinüs benzerliği</title>
      <desc id="vcc3-desc">Dört panel. Her panelde a (3, 4) oku ve ikinci bir ok var. Aynı yön: e (6, 8), kosinüs 1. Küçük açı: b (4, 3), kosinüs 0,96, açı yaklaşık 16 derece. Dik: c (−4, 3), kosinüs 0. Zıt yön: d (−3, −4), kosinüs −1.</desc>
      <defs>
        <marker id="vcc3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcc3-ahi" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="90" y="22">Aynı yön</text>
      <text class="t-xs t-mono t-muted" x="90" y="44">a (3, 4) · e (6, 8)</text>
      <path class="l-axis" d="M15 155 H165 M90 65 V230" />
      <path class="l-info" d="M90 155 L150 75" marker-end="url(#vcc3-ahi)" />
      <path class="l-accent" d="M90 155 L123 111" marker-end="url(#vcc3-ah)" />
      <text class="t-sm t-b t-accent" x="100" y="113">a</text>
      <text class="t-sm t-b t-info" x="158" y="65">e</text>
      <text class="t-sm t-b" x="90" y="258">cos = 1</text>
      <text class="t-xs t-muted" x="90" y="278">açı 0°</text>
      <path class="n-ghost" d="M180 12 V284" />
      <text class="t-b" x="270" y="22">Küçük açı</text>
      <text class="t-xs t-mono t-muted" x="270" y="44">a (3, 4) · b (4, 3)</text>
      <path class="l-axis" d="M195 155 H345 M270 65 V230" />
      <path class="l-accent" d="M270 155 L318 91" marker-end="url(#vcc3-ah)" />
      <path class="l-info" d="M270 155 L334 107" marker-end="url(#vcc3-ahi)" />
      <text class="t-sm t-b t-accent" x="326" y="81">a</text>
      <text class="t-sm t-b t-info" x="344" y="99">b</text>
      <text class="t-sm t-b" x="270" y="258">cos = 0,96</text>
      <text class="t-xs t-muted" x="270" y="278">açı ≈ 16°</text>
      <path class="n-ghost" d="M360 12 V284" />
      <text class="t-b" x="450" y="22">Dik</text>
      <text class="t-xs t-mono t-muted" x="450" y="44">a (3, 4) · c (−4, 3)</text>
      <path class="l-axis" d="M375 155 H525 M450 65 V230" />
      <path class="l-accent" d="M450 155 L498 91" marker-end="url(#vcc3-ah)" />
      <path class="l-info" d="M450 155 L386 107" marker-end="url(#vcc3-ahi)" />
      <text class="t-sm t-b t-accent" x="506" y="81">a</text>
      <text class="t-sm t-b t-info" x="376" y="99">c</text>
      <text class="t-sm t-b" x="450" y="258">cos = 0</text>
      <text class="t-xs t-muted" x="450" y="278">açı 90°</text>
      <path class="n-ghost" d="M540 12 V284" />
      <text class="t-b" x="630" y="22">Zıt yön</text>
      <text class="t-xs t-mono t-muted" x="630" y="44">a (3, 4) · d (−3, −4)</text>
      <path class="l-axis" d="M555 155 H705 M630 65 V230" />
      <path class="l-accent" d="M630 155 L678 91" marker-end="url(#vcc3-ah)" />
      <path class="l-info" d="M630 155 L582 219" marker-end="url(#vcc3-ahi)" />
      <text class="t-sm t-b t-accent" x="686" y="81">a</text>
      <text class="t-sm t-b t-info" x="574" y="229">d</text>
      <text class="t-sm t-b" x="630" y="258">cos = −1</text>
      <text class="t-xs t-muted" x="630" y="278">açı 180°</text>
    </svg>
  </DiagramFrame>
</template>
