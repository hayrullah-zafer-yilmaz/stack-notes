<template>
  <DiagramFrame caption="Yaş (yıl) ve aylık gelir (TL) aynı vektörde ham haliyle durursa, gelir farkları binlerle, yaş farkları birlerle ölçülür. Solda yaş ekseni pratikte kaybolur: 28 yaş farkı olan Y, hedefin hemen yanında görünür. Sağda her özellik kendi ortalaması ve standart sapmasıyla ölçeklenmiştir; iki özellik eşit söz sahibi olur ve en yakın müşteri X'tir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcc8-title vcc8-desc">
      <title id="vcc8-title">Öklid uzaklığı ve ölçek farkı</title>
      <desc id="vcc8-desc">Solda ham birimlerle çizilmiş beş müşteri: hepsi tek bir yatay çizgi üzerinde, Y hedefin hemen yanında. Sağda ölçeklenmiş özelliklerle aynı beş müşteri iki boyuta yayılmış; X hedefe yakın, Y uzakta.</desc>

      <text class="t-b" x="190" y="22">Ham birimler</text>
      <text class="t-xs t-muted" x="190" y="42">1 yıl ile 1 TL aynı ağırlıkta</text>
      <path class="l-axis" d="M60 250 H320 M60 250 V70" />
      <text class="t-xs t-muted" x="190" y="270">aylık gelir (TL): 20.000 … 75.000</text>
      <text class="t-xs t-muted t-start" x="66" y="78">yaş (fark görünmez)</text>
      <circle class="dot-accent" cx="155" cy="170" r="6" />
      <circle class="dot" cx="211" cy="170" r="6" />
      <circle class="dot" cx="159" cy="170" r="6" />
      <circle class="dot" cx="296" cy="170" r="6" />
      <circle class="dot" cx="107" cy="170" r="6" />
      <text class="t-sm t-b t-accent t-end" x="150" y="148">hedef</text>
      <text class="t-sm t-b" x="211" y="148">X</text>
      <text class="t-sm t-b t-start" x="166" y="194">Y</text>
      <text class="t-sm t-b" x="296" y="148">Z</text>
      <text class="t-sm t-b" x="107" y="148">W</text>
      <rect class="n-warn" x="70" y="206" width="240" height="30" rx="6" />
      <text class="t-xs t-on-warn" x="190" y="221">en yakını Y sanılır: uzaklık 1.000</text>

      <path class="n-ghost" d="M370 14 V290" />

      <text class="t-b" x="550" y="22">Ölçeklenmiş özellikler</text>
      <text class="t-xs t-muted" x="550" y="42">(değer − ortalama) ÷ standart sapma</text>
      <path class="l-axis" d="M420 250 H690 M420 250 V60" />
      <text class="t-xs t-muted" x="555" y="270">ölçekli gelir</text>
      <text class="t-xs t-muted t-start" x="426" y="66">ölçekli yaş</text>
      <path class="l-tip l-dash" d="M496 200 L561 195" />
      <path class="l-warn l-dash" d="M496 200 L501 70" />
      <circle class="dot-accent" cx="496" cy="200" r="6" />
      <text class="t-sm t-b t-accent t-end" x="486" y="186">hedef</text>
      <circle class="dot" cx="561" cy="195" r="6" />
      <text class="t-sm t-b" x="561" y="177">X</text>
      <circle class="dot" cx="501" cy="70" r="6" />
      <text class="t-sm t-b t-start" x="513" y="70">Y</text>
      <circle class="dot" cx="659" cy="130" r="6" />
      <text class="t-sm t-b" x="659" y="112">Z</text>
      <circle class="dot" cx="441" cy="228" r="6" />
      <text class="t-sm t-b" x="441" y="210">W</text>
      <text class="t-xs t-tip" x="528" y="218">0,88</text>
      <text class="t-xs t-warn t-start" x="506" y="135">2,28</text>
    </svg>
  </DiagramFrame>
</template>
