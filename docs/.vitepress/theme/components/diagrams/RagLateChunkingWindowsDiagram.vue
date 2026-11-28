<template>
  <DiagramFrame caption="Uzun geç parçalama: 20 token'lık bir belge, en çok 8 token alan bir modelle ve 2 token'lık örtüşmeyle üç pencerede kodlanır. Her pencerenin ilk iki token'ı yalnızca bağlam olarak modele girer; vektörleri önceki pencereden alınır. Saklanan vektörler belgeyi boşluksuz ve tekrarsız kaplar. İlk ve son pencere ise birbirini hiç görmez.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="r06f-title r06f-desc">
      <title id="r06f-title">Örtüşmeli makro pencereler</title>
      <desc id="r06f-desc">Yatay bir token ekseni, 0'dan 20'ye. Üç pencere çubuğu: 0-8 tamamı saklanır; 6-14, ilk iki token'ı yalnızca bağlam, 8-14 saklanır; 12-20, ilk iki token'ı yalnızca bağlam, 14-20 saklanır. En altta saklanan vektörler 0-8, 8-14 ve 14-20 olarak bitişik dizilir. Sağda bir not: pencere 1 ile pencere 3 birbirini görmez.</desc>

      <path class="l-axis" d="M60 30 H660" />
      <path class="l l-thin" d="M60 26 V34" />
      <path class="l l-thin" d="M240 26 V34" />
      <path class="l l-thin" d="M300 26 V34" />
      <path class="l l-thin" d="M420 26 V34" />
      <path class="l l-thin" d="M480 26 V34" />
      <path class="l l-thin" d="M660 26 V34" />
      <text class="t-xs t-muted" x="60" y="16">0</text>
      <text class="t-xs t-muted" x="240" y="16">6</text>
      <text class="t-xs t-muted" x="300" y="16">8</text>
      <text class="t-xs t-muted" x="420" y="16">12</text>
      <text class="t-xs t-muted" x="480" y="16">14</text>
      <text class="t-xs t-muted" x="660" y="16">20</text>
      <text class="t-xs t-muted t-end" x="56" y="30">token</text>

      <text class="t-xs t-b t-end" x="56" y="62">pencere 1</text>
      <rect class="n-tip" x="60" y="50" width="240" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="180" y="62">0–8 saklanır</text>

      <text class="t-xs t-b t-end" x="56" y="100">pencere 2</text>
      <rect class="n-warn" x="240" y="88" width="60" height="24" rx="4" />
      <text class="t-xs t-on-warn" x="270" y="100">bağlam</text>
      <rect class="n-tip" x="300" y="88" width="180" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="390" y="100">8–14 saklanır</text>

      <text class="t-xs t-b t-end" x="56" y="138">pencere 3</text>
      <rect class="n-warn" x="420" y="126" width="60" height="24" rx="4" />
      <text class="t-xs t-on-warn" x="450" y="138">bağlam</text>
      <rect class="n-tip" x="480" y="126" width="180" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="570" y="138">14–20 saklanır</text>

      <path class="l l-thin l-dash" d="M60 166 H660" />

      <text class="t-xs t-b t-end" x="56" y="194">sonuç</text>
      <rect class="n-tip" x="60" y="182" width="240" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="180" y="194">0–8</text>
      <rect class="n-tip" x="300" y="182" width="180" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="390" y="194">8–14</text>
      <rect class="n-tip" x="480" y="182" width="180" height="24" rx="4" />
      <text class="t-xs t-on-tip" x="570" y="194">14–20</text>
      <text class="t-xs t-muted" x="360" y="222">saklanan token vektörleri: boşluksuz ve tekrarsız; parça ortalamaları bunlardan alınır</text>

      <rect class="n-warn" x="60" y="236" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="80" y="242">yalnızca bağlam (ω = 2)</text>
      <rect class="n-tip" x="230" y="236" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="250" y="242">vektörü saklanır</text>
      <text class="t-xs t-b t-danger t-start" x="420" y="242">pencere 1 ile 3 birbirini görmez</text>
    </svg>
  </DiagramFrame>
</template>
