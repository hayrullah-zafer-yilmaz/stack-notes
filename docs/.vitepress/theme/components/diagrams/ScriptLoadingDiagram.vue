<template>
  <DiagramFrame caption="Beş yükleme stratejisinin zaman çizelgesi. Üst şerit ana iş parçacığıdır (HTML ayrıştırma ve script çalıştırma), alt şerit ağdır (indirme). Klasik script ayrıştırmayı indirme boyunca durdurur; defer ve module ayrıştırma bitince sırayla çalışır; async indirme biter bitmez, ayrıştırmayı keserek çalışır.">
    <svg viewBox="0 0 720 400" role="img" aria-labelledby="sl-title sl-desc">
      <title id="sl-title">Script yükleme stratejileri zaman çizelgesi</title>
      <desc id="sl-desc">Klasik, defer, async, module ve async module script için HTML ayrıştırma, indirme ve çalıştırma çubukları. Defer ve module ayrıştırmayı hiç durdurmaz; klasik ve async durdurur.</desc>
      <defs>
        <marker id="sl-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-info" x="240" y="16" width="14" height="14" rx="3" />
      <text class="t-sm t-start" x="262" y="23">HTML ayrıştırma</text>
      <rect class="n-warn" x="400" y="16" width="14" height="14" rx="3" />
      <text class="t-sm t-start" x="422" y="23">İndirme (ağ)</text>
      <rect class="n-accent" x="540" y="16" width="14" height="14" rx="3" />
      <text class="t-sm t-start" x="562" y="23">Çalıştırma</text>

      <text class="t-sm t-mono t-start" x="20" y="77">&lt;script&gt;</text>
      <rect class="n-info" x="240" y="70" width="70" height="14" rx="3" />
      <rect class="n-accent" x="410" y="70" width="50" height="14" rx="3" />
      <rect class="n-info" x="460" y="70" width="230" height="14" rx="3" />
      <rect class="n-warn" x="310" y="90" width="100" height="14" rx="3" />
      <text class="t-xs t-danger" x="360" y="77">ayrıştırma durur</text>

      <text class="t-sm t-mono t-start" x="20" y="139">&lt;script defer&gt;</text>
      <rect class="n-info" x="240" y="132" width="300" height="14" rx="3" />
      <rect class="n-accent" x="540" y="132" width="50" height="14" rx="3" />
      <rect class="n-warn" x="310" y="152" width="100" height="14" rx="3" />

      <text class="t-sm t-mono t-start" x="20" y="201">&lt;script async&gt;</text>
      <rect class="n-info" x="240" y="194" width="170" height="14" rx="3" />
      <rect class="n-accent" x="410" y="194" width="50" height="14" rx="3" />
      <rect class="n-info" x="460" y="194" width="130" height="14" rx="3" />
      <rect class="n-warn" x="310" y="214" width="100" height="14" rx="3" />

      <text class="t-sm t-mono t-start" x="20" y="263">&lt;script type="module"&gt;</text>
      <rect class="n-info" x="240" y="256" width="300" height="14" rx="3" />
      <rect class="n-accent" x="540" y="256" width="50" height="14" rx="3" />
      <rect class="n-warn" x="310" y="276" width="140" height="14" rx="3" />
      <text class="t-xs t-muted t-start" x="458" y="283">modül + import'lar</text>

      <text class="t-sm t-mono t-start" x="20" y="325">&lt;script type="module" async&gt;</text>
      <rect class="n-info" x="240" y="318" width="210" height="14" rx="3" />
      <rect class="n-accent" x="450" y="318" width="50" height="14" rx="3" />
      <rect class="n-info" x="500" y="318" width="130" height="14" rx="3" />
      <rect class="n-warn" x="310" y="338" width="140" height="14" rx="3" />

      <path class="l" d="M240 374 H700" marker-end="url(#sl-ah)" />
      <text class="t-xs t-muted t-start" x="240" y="388">zaman</text>
      <text class="t-xs t-muted t-end" x="700" y="388">ayrıştırma biter → DOMContentLoaded</text>
    </svg>
  </DiagramFrame>
</template>
