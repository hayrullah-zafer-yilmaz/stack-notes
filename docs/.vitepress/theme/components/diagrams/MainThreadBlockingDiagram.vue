<template>
  <DiagramFrame caption="Ana iş parçacığının engellenmesi. Üstte 400 ms süren tek parça bir görev, 100. milisaniyede gelen tıklamayı 300 ms bekletir; bu sürede ekran da güncellenemez. Altta aynı iş 50 ms'lik parçalara bölünmüştür; tıklama parçaların arasında hemen işlenir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="mb-title mb-desc">
      <title id="mb-title">Uzun görev ile parçalara bölünmüş görevin karşılaştırması</title>
      <desc id="mb-desc">İki zaman çizelgesi, 0 ile 500 milisaniye arası. Üstte tek bir 400 milisaniyelik görev; tıklama 100. milisaniyede gelir ama 400. milisaniyede işlenir. Altta görev 50 milisaniyelik parçalara bölünmüş; tıklama 100. milisaniyede hemen işlenir.</desc>
      <defs>
        <marker id="mb-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="16" y="80">Tek parça</text>
      <path class="l-accent" d="M220 30 V56" marker-end="url(#mb-ah)" />
      <text class="t-xs t-accent" x="220" y="20">Tıklama (100. ms)</text>
      <rect class="n-danger" x="120" y="60" width="400" height="40" rx="4" />
      <text class="t-sm t-b t-on-danger" x="320" y="80">Uzun görev: 400 ms</text>
      <rect class="n-accent" x="522" y="60" width="40" height="40" rx="4" />
      <text class="t-xs t-on-accent" x="542" y="80">İşle</text>
      <text class="t-sm t-danger" x="370" y="118">Kullanıcı 300 ms bekler; ekran bu sürede güncellenmez</text>

      <text class="t-sm t-b t-start" x="16" y="190">Parçalı</text>
      <path class="l-accent" d="M220 140 V166" marker-end="url(#mb-ah)" />
      <text class="t-xs t-accent" x="220" y="130">Tıklama (100. ms)</text>
      <rect class="n-warn" x="120" y="170" width="46" height="40" rx="4" />
      <rect class="n-warn" x="170" y="170" width="46" height="40" rx="4" />
      <rect class="n-accent" x="220" y="170" width="20" height="40" rx="4" />
      <rect class="n-warn" x="244" y="170" width="46" height="40" rx="4" />
      <rect class="n-warn" x="294" y="170" width="46" height="40" rx="4" />
      <rect class="n-warn" x="344" y="170" width="46" height="40" rx="4" />
      <rect class="n-warn" x="394" y="170" width="46" height="40" rx="4" />
      <rect class="n-warn" x="444" y="170" width="46" height="40" rx="4" />
      <rect class="n-warn" x="494" y="170" width="46" height="40" rx="4" />
      <text class="t-xs t-on-warn" x="143" y="190">50 ms</text>
      <text class="t-xs t-on-warn" x="193" y="190">50 ms</text>
      <text class="t-xs t-on-warn" x="267" y="190">50 ms</text>
      <text class="t-xs t-on-warn" x="317" y="190">50 ms</text>
      <text class="t-xs t-on-warn" x="367" y="190">50 ms</text>
      <text class="t-xs t-on-warn" x="417" y="190">50 ms</text>
      <text class="t-xs t-on-warn" x="467" y="190">50 ms</text>
      <text class="t-xs t-on-warn" x="517" y="190">50 ms</text>
      <text class="t-sm t-tip" x="370" y="228">Tıklama parçaların arasında hemen işlenir</text>

      <path class="l-axis" d="M120 252 H620" />
      <path class="l l-thin" d="M120 248 V256 M220 248 V256 M320 248 V256 M420 248 V256 M520 248 V256 M620 248 V256" />
      <text class="t-xs t-muted" x="120" y="270">0 ms</text>
      <text class="t-xs t-muted" x="220" y="270">100</text>
      <text class="t-xs t-muted" x="320" y="270">200</text>
      <text class="t-xs t-muted" x="420" y="270">300</text>
      <text class="t-xs t-muted" x="520" y="270">400</text>
      <text class="t-xs t-muted" x="620" y="270">500 ms</text>
    </svg>
  </DiagramFrame>
</template>
