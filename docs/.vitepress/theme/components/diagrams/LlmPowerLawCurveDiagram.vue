<template>
  <DiagramFrame caption="Aynı kuvvet yasası (kayıp = hesap üzeri −0,5) iki farklı eksenle çizildi. Doğrusal eksende eğri başta hızla düşer, sonra neredeyse düzleşir; ne kadar daha düşeceğini gözle kestirmek zordur. Log-log eksende ise düz bir çizgidir: hesap her 10 katına çıktığında kayıp hep aynı oranda azalır. Şekil şematiktir, gerçek bir modelin ölçümü değildir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="lmd5-title lmd5-desc">
      <title id="lmd5-title">Kuvvet yasasının doğrusal ve log-log eksende görünümü</title>
      <desc id="lmd5-desc">Sol panelde doğrusal eksenlerde hızla düşüp düzleşen bir eğri, sağ panelde aynı ilişkinin log-log eksende düz bir çizgi olarak görünümü vardır. Sağ panelde 1, 10 ve 100 birim hesap noktaları eşit aralıklıdır ve kayıp her adımda aynı oranda düşer.</desc>

      <text class="t-sm t-b" x="190" y="16">Doğrusal eksen</text>
      <path class="l-axis" d="M60 36 V230 H330" />
      <path class="l-accent" d="M60.0 40.0 L60.2 45.6 L60.6 59.9 L61.5 77.7 L62.6 95.3 L64.1 110.9 L65.8 124.2 L68.0 135.4 L70.4 144.7 L73.2 152.5 L76.2 159.1 L79.7 164.8 L83.4 169.6 L87.5 173.9 L91.8 177.6 L96.6 180.8 L101.6 183.7 L107.0 186.3 L112.7 188.6 L118.7 190.7 L125.0 192.6 L131.7 194.3 L138.7 195.8 L146.0 197.3 L153.6 198.6 L161.6 199.8 L169.9 201.0 L178.5 202.0 L187.4 203.0 L196.7 203.9 L206.2 204.8 L216.2 205.6 L226.4 206.3 L237.0 207.0 L247.8 207.7 L259.1 208.3 L270.6 208.9 L282.5 209.5 L294.6 210.0 L307.2 210.5 L320.0 211.0" />
      <text class="t-xs t-muted t-start" x="74" y="70">başta hızlı düşüş</text>
      <text class="t-xs t-muted" x="250" y="188">sonra neredeyse düz</text>
      <text class="t-xs t-muted" x="60" y="246">1</text>
      <text class="t-xs t-muted" x="190" y="246">50</text>
      <text class="t-xs t-muted" x="320" y="246">100</text>
      <text class="t-xs t-muted t-end" x="52" y="40">1</text>
      <text class="t-xs t-muted t-end" x="52" y="230">0</text>
      <text class="t-sm t-muted" x="195" y="270">hesap (doğrusal)</text>
      <text class="t-sm t-muted" x="30" y="135" transform="rotate(-90 30 135)">kayıp</text>

      <text class="t-sm t-b" x="550" y="16">Log-log eksen</text>
      <path class="l-axis" d="M420 36 V230 H690" />
      <path class="l l-thin l-dash" d="M550 36 V230" />
      <path class="l l-thin l-dash" d="M420 135 H690" />
      <path class="l-accent" d="M420 40 L680 230" />
      <circle class="dot-accent" cx="420" cy="40" r="4" />
      <circle class="dot-accent" cx="550" cy="135" r="4" />
      <circle class="dot-accent" cx="680" cy="230" r="4" />
      <text class="t-xs t-accent" x="625" y="112">×10 hesap → kayıp ×0,32</text>
      <text class="t-xs t-accent t-start" x="436" y="200">aynı oranda düşüş</text>
      <text class="t-xs t-muted" x="420" y="246">1</text>
      <text class="t-xs t-muted" x="550" y="246">10</text>
      <text class="t-xs t-muted" x="680" y="246">100</text>
      <text class="t-xs t-muted t-end" x="412" y="40">1</text>
      <text class="t-xs t-muted t-end" x="412" y="135">0,32</text>
      <text class="t-xs t-muted t-end" x="412" y="230">0,1</text>
      <text class="t-sm t-muted" x="555" y="270">hesap (log ölçek)</text>
      <text class="t-sm t-muted" x="372" y="135" transform="rotate(-90 372 135)">kayıp (log ölçek)</text>
    </svg>
  </DiagramFrame>
</template>
