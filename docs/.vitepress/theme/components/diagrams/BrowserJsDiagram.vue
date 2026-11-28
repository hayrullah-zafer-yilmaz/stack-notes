<template>
  <DiagramFrame caption="Browser JavaScript = ECMAScript çekirdeği + tarayıcının sunduğu Web API'leri. Ortadaki çekirdek her ortamda aynıdır; çevresindeki API grupları tarayıcıya özgüdür ve WHATWG, W3C gibi kuruluşların standartlarıyla tanımlanır.">
    <svg viewBox="0 0 720 380" role="img" aria-labelledby="bj-title bj-desc">
      <title id="bj-title">Tarayıcıdaki JavaScript: çekirdek ve Web API'leri</title>
      <desc id="bj-desc">Dış kutu tarayıcıyı temsil eder. Ortada ECMAScript çekirdeği: değişkenler, fonksiyonlar, Object, Array, Promise, JSON, Math, Map, class. Çevresinde sekiz Web API grubu: DOM, BOM, CSSOM, ağ, depolama, grafik ve medya, worker'lar, cihaz API'leri.</desc>

      <rect class="n-strong" x="20" y="20" width="680" height="320" rx="6" />
      <text class="t-b" x="360" y="40">Tarayıcı (host ortamı)</text>

      <rect class="n-info" x="40" y="60" width="190" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="135" y="79">DOM</text>
      <text class="t-xs t-on-info" x="135" y="99">document · Element · olaylar</text>
      <rect class="n-info" x="265" y="60" width="190" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="360" y="79">BOM</text>
      <text class="t-xs t-on-info" x="360" y="99">window · location · history</text>
      <rect class="n-info" x="490" y="60" width="190" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="585" y="79">CSSOM</text>
      <text class="t-xs t-on-info" x="585" y="99">styleSheets · CSS kuralları</text>

      <rect class="n-info" x="40" y="152" width="190" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="135" y="171">Ağ</text>
      <text class="t-xs t-on-info" x="135" y="191">fetch · WebSocket · WebRTC</text>
      <rect class="n-info" x="490" y="152" width="190" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="585" y="171">Depolama</text>
      <text class="t-xs t-on-info" x="585" y="191">localStorage · IndexedDB</text>

      <rect class="n-accent" x="250" y="130" width="220" height="110" rx="6" />
      <text class="t-b t-on-accent" x="360" y="152">ECMAScript çekirdeği</text>
      <text class="t-xs t-on-accent" x="360" y="176">değişkenler · fonksiyonlar</text>
      <text class="t-xs t-on-accent" x="360" y="196">Object · Array · Promise</text>
      <text class="t-xs t-on-accent" x="360" y="216">JSON · Math · Map · class</text>

      <rect class="n-info" x="40" y="262" width="190" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="135" y="281">Grafik ve medya</text>
      <text class="t-xs t-on-info" x="135" y="301">Canvas · WebGL · Web Audio</text>
      <rect class="n-info" x="265" y="262" width="190" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="360" y="281">Worker'lar</text>
      <text class="t-xs t-on-info" x="360" y="301">Web Worker · Service Worker</text>
      <rect class="n-info" x="490" y="262" width="190" height="56" rx="6" />
      <text class="t-sm t-b t-on-info" x="585" y="281">Cihaz</text>
      <text class="t-xs t-on-info" x="585" y="301">Geolocation · Clipboard</text>

      <path class="l-info l-thin l-dash" d="M360 130 V116" />
      <path class="l-info l-thin l-dash" d="M250 185 H230" />
      <path class="l-info l-thin l-dash" d="M470 185 H490" />
      <path class="l-info l-thin l-dash" d="M360 240 V262" />
      <path class="l-info l-thin l-dash" d="M250 134 L230 116" />
      <path class="l-info l-thin l-dash" d="M470 134 L490 116" />
      <path class="l-info l-thin l-dash" d="M250 236 L230 262" />
      <path class="l-info l-thin l-dash" d="M470 236 L490 262" />

      <text class="t-sm t-b" x="360" y="362">Browser JavaScript = ECMAScript çekirdeği + Web API'leri</text>
    </svg>
  </DiagramFrame>
</template>
