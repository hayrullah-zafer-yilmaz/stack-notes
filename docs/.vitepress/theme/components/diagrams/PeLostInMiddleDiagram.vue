<template>
  <DiagramFrame caption="Liu ve arkadaşlarının (2023) ölçümünden üç nokta: GPT-3.5-Turbo'ya 20 belge verilip bir soru soruldu ve cevabı içeren belgenin yeri değiştirildi. Belge başta olduğunda doğruluk %75,8, ortada (10. sırada) %53,8, sonda %63,2 oldu. Kesikli çizgi, modele hiç belge verilmediğinde ölçülen %56,1'dir: bilgi ortadayken model, belgesiz halinden bile kötü sonuç verdi.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="peb8-title peb8-desc">
      <title id="peb8-title">Ortada kaybolma: cevabın yerine göre doğruluk</title>
      <desc id="peb8-desc">Yatay eksende cevabı içeren belgenin 20 belge arasındaki sırası, dikey eksende yüzde doğruluk. Üç nokta bir U biçimi çizer: 1. sırada yüzde 75,8, 10. sırada yüzde 53,8, 20. sırada yüzde 63,2. Yüzde 56,1 hizasında yatay kesikli bir çizgi belgesiz doğruluğu gösterir.</desc>

      <path class="l-axis" d="M90 30 V240 H650" />
      <text class="t-xs t-muted t-end" x="82" y="40">%80</text>
      <text class="t-xs t-muted t-end" x="82" y="90">%70</text>
      <text class="t-xs t-muted t-end" x="82" y="140">%60</text>
      <text class="t-xs t-muted t-end" x="82" y="190">%50</text>
      <text class="t-xs t-muted t-end" x="82" y="240">%40</text>
      <path class="l l-thin l-dash" d="M90 90 H650" />
      <path class="l l-thin l-dash" d="M90 140 H650" />
      <path class="l l-thin l-dash" d="M90 190 H650" />

      <path class="l-warn l-dash" d="M90 159.5 H650" />
      <text class="t-xs t-warn t-end" x="646" y="150">belgesiz: %56,1</text>

      <path class="l-accent" d="M130 61 L357 171 L610 124" />
      <circle class="dot-accent" cx="130" cy="61" r="5" />
      <circle class="dot-accent" cx="357" cy="171" r="5" />
      <circle class="dot-accent" cx="610" cy="124" r="5" />
      <text class="t-sm t-b t-accent" x="130" y="44">%75,8</text>
      <text class="t-sm t-b t-accent" x="357" y="192">%53,8</text>
      <text class="t-sm t-b t-accent" x="610" y="106">%63,2</text>

      <text class="t-xs t-muted" x="130" y="256">1. belge</text>
      <text class="t-xs t-muted" x="357" y="256">10. belge</text>
      <text class="t-xs t-muted" x="610" y="256">20. belge</text>
      <text class="t-xs t-muted" x="370" y="276">cevabı içeren belgenin sırası (20 belge arasında)</text>
    </svg>
  </DiagramFrame>
</template>
