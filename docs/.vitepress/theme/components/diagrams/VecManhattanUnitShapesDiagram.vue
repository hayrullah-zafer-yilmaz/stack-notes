<template>
  <DiagramFrame caption="Başlangıç noktasına uzaklığı tam 1 olan bütün noktalar, her ölçüde farklı bir şekil çizer. Manhattan (L1) için bu şekil bir karo, Öklid (L2) için bir çember, en büyük fark (L∞, Chebyshev) için bir karedir. Minkowski uzaklığındaki p sayısı büyüdükçe şekil karodan çembere, çemberden kareye doğru şişer.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcc10-title vcc10-desc">
      <title id="vcc10-title">Uzaklığı 1 olan noktalar: L1, L2 ve L∞</title>
      <desc id="vcc10-desc">Ortak bir merkez etrafında üç şekil: içte köşeleri eksenlerin üzerinde olan bir karo (L1), ortada bir çember (L2), dışta kenarları eksenlere paralel bir kare (L∞). Sağda şekillerin açıklaması ve (0,6; 0,8) noktasının üç ölçüdeki uzaklığı.</desc>

      <path class="l-axis" d="M40 150 H320 M180 290 V10" />
      <path class="l-tip" d="M80 50 H280 V250 H80 Z" />
      <circle class="l-info" cx="180" cy="150" r="100" />
      <path class="l-accent" d="M180 50 L280 150 L180 250 L80 150 Z" />
      <circle class="dot" cx="240" cy="70" r="5" />
      <text class="t-xs t-mono t-start" x="288" y="70">(0.6, 0.8)</text>
      <text class="t-xs t-muted t-start" x="186" y="164">0</text>
      <text class="t-xs t-muted t-start" x="286" y="164">1</text>
      <text class="t-xs t-muted t-start" x="186" y="42">1</text>

      <rect class="n" x="360" y="30" width="340" height="240" rx="6" />
      <path class="l-accent" d="M380 66 H410" />
      <text class="t-sm t-b t-start" x="420" y="60">L1, Manhattan: karo</text>
      <text class="t-xs t-muted t-start" x="420" y="78">|x| + |y| = 1</text>
      <path class="l-info" d="M380 124 H410" />
      <text class="t-sm t-b t-start" x="420" y="118">L2, Öklid: çember</text>
      <text class="t-xs t-muted t-start" x="420" y="136">√(x² + y²) = 1</text>
      <path class="l-tip" d="M380 182 H410" />
      <text class="t-sm t-b t-start" x="420" y="176">L∞, Chebyshev: kare</text>
      <text class="t-xs t-muted t-start" x="420" y="194">en büyük fark = 1</text>
      <text class="t-xs t-start" x="380" y="230">(0.6, 0.8) noktasının uzaklığı:</text>
      <text class="t-xs t-mono t-start" x="380" y="250">L1 = 1,4</text>
      <text class="t-xs t-mono t-start" x="480" y="250">L2 = 1</text>
      <text class="t-xs t-mono t-start" x="570" y="250">L∞ = 0,8</text>
    </svg>
  </DiagramFrame>
</template>
