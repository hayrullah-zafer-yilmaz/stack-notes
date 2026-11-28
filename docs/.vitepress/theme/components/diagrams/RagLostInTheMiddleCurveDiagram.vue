<template>
  <DiagramFrame caption="Liu ve arkadaşlarının (2023) ölçümü: GPT-3.5-Turbo'ya 20 belge ve bir soru verildi, cevabı içeren belgenin yeri değiştirildi. Doğruluk başta en yüksek, ortada en düşük, sonda yeniden yükseliyor. Alttaki kesik çizgi modele hiç belge verilmediğindeki doğruluk; 10. ve 15. sırada model bunun da altında kaldı. Üstteki kesik çizgi, modele yalnızca cevabı içeren belge verildiğindeki doğruluk.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r09k-title r09k-desc">
      <title id="r09k-title">Ortada kaybolma: cevabın yerine göre doğruluk, beş ölçüm noktası</title>
      <desc id="r09k-desc">Yatay eksende cevabı içeren belgenin 20 belge arasındaki sırası, dikey eksende yüzde doğruluk. Beş nokta: 1. sırada 75,8, 5. sırada 57,2, 10. sırada 53,8, 15. sırada 55,4, 20. sırada 63,2. Yüzde 56,1 hizasında belgesiz doğruluğu gösteren kesik çizgi, yüzde 88,3 hizasında yalnızca altın belgenin verildiği durumu gösteren kesik çizgi.</desc>

      <text class="t-xs t-muted t-end" x="92" y="250.0">%40</text>
      <path class="l l-thin" d="M100 208.0 H640" />
      <text class="t-xs t-muted t-end" x="92" y="208.0">%50</text>
      <path class="l l-thin" d="M100 166.0 H640" />
      <text class="t-xs t-muted t-end" x="92" y="166.0">%60</text>
      <path class="l l-thin" d="M100 124.0 H640" />
      <text class="t-xs t-muted t-end" x="92" y="124.0">%70</text>
      <path class="l l-thin" d="M100 82.0 H640" />
      <text class="t-xs t-muted t-end" x="92" y="82.0">%80</text>
      <path class="l l-thin" d="M100 40.0 H640" />
      <text class="t-xs t-muted t-end" x="92" y="40.0">%90</text>
      <path class="l-axis" d="M100 34 V250 H640" />

      <path class="l l-dash" d="M100 182.4 H640" />
      <text class="t-xs t-muted t-end" x="636" y="196.4">belgesiz: %56,1</text>
      <path class="l-tip l-dash" d="M100 47.1 H640" />
      <text class="t-xs t-tip t-start" x="108" y="61.1">yalnızca cevabı içeren belge: %88,3</text>

      <path class="l-accent" d="M100.0 99.6 L213.7 177.8 L355.8 192.0 L497.9 185.3 L640.0 152.6" />
      <circle class="dot-accent" cx="100.0" cy="99.6" r="5" />
      <circle class="dot-accent" cx="213.7" cy="177.8" r="5" />
      <circle class="dot-accent" cx="355.8" cy="192.0" r="5" />
      <circle class="dot-accent" cx="497.9" cy="185.3" r="5" />
      <circle class="dot-accent" cx="640.0" cy="152.6" r="5" />
      <text class="t-xs t-b t-accent" x="100.0" y="85.6">75,8</text>
      <text class="t-xs t-b t-accent" x="213.7" y="193.8">57,2</text>
      <text class="t-xs t-b t-accent" x="355.8" y="222.0">53,8</text>
      <text class="t-xs t-b t-accent" x="497.9" y="201.3">55,4</text>
      <text class="t-xs t-b t-accent" x="640.0" y="138.6">63,2</text>

      <text class="t-xs t-muted" x="100.0" y="266">1</text>
      <text class="t-xs t-muted" x="213.7" y="266">5</text>
      <text class="t-xs t-muted" x="355.8" y="266">10</text>
      <text class="t-xs t-muted" x="497.9" y="266">15</text>
      <text class="t-xs t-muted" x="640.0" y="266">20</text>
      <text class="t-xs t-muted" x="370" y="286">cevabı içeren belgenin sırası (20 belge)</text>
    </svg>
  </DiagramFrame>
</template>
