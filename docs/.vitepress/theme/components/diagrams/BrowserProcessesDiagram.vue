<template>
  <DiagramFrame caption="Chromium'un çok süreçli mimarisi. Tarayıcı süreci her şeyi yönetir; her site kendi renderer sürecinde, sandbox içinde çalışır. JavaScript, HTML ayrıştırma, stil, yerleşim ve boyama aynı ana iş parçacığını paylaşır. Süreçler birbirleriyle IPC üzerinden konuşur.">
    <svg viewBox="0 0 720 400" role="img" aria-labelledby="bp-title bp-desc">
      <title id="bp-title">Çok süreçli tarayıcı mimarisi</title>
      <desc id="bp-desc">En üstte tarayıcı süreci. Altında a.com ve b.com için iki ayrı renderer süreci; her birinde ana iş parçacığı, compositor ve raster iş parçacıkları var. En altta GPU süreci, ağ servisi ve yardımcı süreçler.</desc>
      <defs>
        <marker id="bp-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="20" width="680" height="60" rx="6" />
      <text class="t-b" x="360" y="42">Tarayıcı süreci (browser process)</text>
      <text class="t-sm t-muted" x="360" y="62">Arayüz, sekmeler, gezinme, izinler ve diğer süreçlerin yönetimi</text>

      <path class="l" d="M185 82 V118" marker-start="url(#bp-ah)" marker-end="url(#bp-ah)" />
      <text class="t-xs t-muted t-start" x="194" y="100">IPC</text>
      <path class="l" d="M535 82 V118" marker-start="url(#bp-ah)" marker-end="url(#bp-ah)" />
      <text class="t-xs t-muted t-start" x="544" y="100">IPC</text>

      <rect class="n-info" x="20" y="120" width="330" height="170" rx="6" />
      <text class="t-b t-on-info" x="185" y="140">Renderer süreci · a.com</text>
      <text class="t-sm t-on-info" x="185" y="160">Sandbox içinde · Blink + V8</text>
      <rect class="n-accent" x="36" y="176" width="298" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="185" y="194">Ana iş parçacığı (main thread)</text>
      <text class="t-xs t-on-accent" x="185" y="214">HTML · JavaScript · stil · layout · paint</text>
      <rect class="n-plain" x="36" y="242" width="144" height="36" rx="6" />
      <text class="t-sm" x="108" y="260">Compositor</text>
      <rect class="n-plain" x="190" y="242" width="144" height="36" rx="6" />
      <text class="t-xs" x="262" y="260">Raster iş parçacıkları</text>

      <rect class="n-info" x="370" y="120" width="330" height="170" rx="6" />
      <text class="t-b t-on-info" x="535" y="140">Renderer süreci · b.com</text>
      <text class="t-sm t-on-info" x="535" y="160">Sandbox içinde · Blink + V8</text>
      <rect class="n-accent" x="386" y="176" width="298" height="56" rx="6" />
      <text class="t-sm t-b t-on-accent" x="535" y="194">Ana iş parçacığı (main thread)</text>
      <text class="t-xs t-on-accent" x="535" y="214">HTML · JavaScript · stil · layout · paint</text>
      <rect class="n-plain" x="386" y="242" width="144" height="36" rx="6" />
      <text class="t-sm" x="458" y="260">Compositor</text>
      <rect class="n-plain" x="540" y="242" width="144" height="36" rx="6" />
      <text class="t-xs" x="612" y="260">Raster iş parçacıkları</text>

      <path class="l l-thin l-dash" d="M126 290 V318" marker-end="url(#bp-ah)" />
      <path class="l l-thin l-dash" d="M300 290 V318" marker-end="url(#bp-ah)" />
      <path class="l l-thin l-dash" d="M420 290 V318" marker-end="url(#bp-ah)" />
      <path class="l l-thin l-dash" d="M600 290 V318" marker-end="url(#bp-ah)" />

      <rect class="n" x="20" y="320" width="213" height="60" rx="6" />
      <text class="t-b" x="126" y="340">GPU süreci</text>
      <text class="t-sm t-muted" x="126" y="360">Ekrana çizim, kompozisyon</text>

      <rect class="n" x="253" y="320" width="213" height="60" rx="6" />
      <text class="t-b" x="360" y="340">Ağ servisi</text>
      <text class="t-sm t-muted" x="360" y="360">HTTP, önbellek, çerezler</text>

      <rect class="n" x="487" y="320" width="213" height="60" rx="6" />
      <text class="t-b" x="593" y="340">Yardımcı süreçler</text>
      <text class="t-sm t-muted" x="593" y="360">Ses, veri çözme, eklentiler</text>
    </svg>
  </DiagramFrame>
</template>
