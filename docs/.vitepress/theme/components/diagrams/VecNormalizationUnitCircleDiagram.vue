<template>
  <DiagramFrame caption="Normalleştirme her vektörü kendi uzunluğuna böler. Yön değişmez, yalnızca uzunluk 1 olur: uzun oklar kısalır, kısa oklar uzar ve bütün uçlar yarıçapı 1 olan çemberin üzerine düşer. Bundan sonra vektörler arasında yalnızca yön farkı kalır.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="vcc14-title vcc14-desc">
      <title id="vcc14-title">Normalleştirme: bütün uçlar birim çembere</title>
      <desc id="vcc14-desc">Solda farklı uzunluklarda dört ok ve yarıçapı 1 olan bir çember. Her okun doğrultusunun çemberi kestiği nokta işaretli; kısa oklar kesikli çizgiyle çembere uzatılmış. Sağdaki kutuda (3, 4) vektörünün normalleştirilme adımları: uzunluk 5, her sayı 5'e bölünür, sonuç (0.6, 0.8) ve uzunluğu 1.</desc>
      <defs>
        <marker id="vcc14-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-info" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <path class="l-axis" d="M30 155 H360 M190 300 V10" />
      <circle class="n-ghost" cx="190" cy="155" r="80" />
      <path class="l-info" d="M190 155 L326 92" marker-end="url(#vcc14-ah)" />
      <circle class="dot-accent" cx="263" cy="121" r="5" />
      <path class="l-info" d="M190 155 L205 113" marker-end="url(#vcc14-ah)" />
      <path class="l-accent l-dash" d="M205 113 L217 80" />
      <circle class="dot-accent" cx="217" cy="80" r="5" />
      <path class="l-info" d="M190 155 L88 83" marker-end="url(#vcc14-ah)" />
      <circle class="dot-accent" cx="124" cy="109" r="5" />
      <path class="l-info" d="M190 155 L165 209" marker-end="url(#vcc14-ah)" />
      <path class="l-accent l-dash" d="M165 209 L156 228" />
      <circle class="dot-accent" cx="156" cy="228" r="5" />
      <text class="t-xs t-muted t-start" x="274" y="169">1</text>
      <text class="t-xs t-muted t-start" x="196" y="169">0</text>

      <rect class="n" x="400" y="40" width="300" height="230" rx="6" />
      <text class="t-b" x="550" y="66">(3, 4) vektörünü normalleştirmek</text>
      <text class="t-sm t-start" x="420" y="104">1. uzunluk</text>
      <text class="t-sm t-mono t-end" x="680" y="104">√(9 + 16) = 5</text>
      <text class="t-sm t-start" x="420" y="140">2. her sayıyı böl</text>
      <text class="t-sm t-mono t-end" x="680" y="140">3 ÷ 5, 4 ÷ 5</text>
      <text class="t-sm t-start" x="420" y="176">3. sonuç</text>
      <text class="t-sm t-mono t-b t-accent t-end" x="680" y="176">(0.6, 0.8)</text>
      <text class="t-sm t-start" x="420" y="212">kontrol</text>
      <text class="t-sm t-mono t-end" x="680" y="212">√(0,36 + 0,64) = 1</text>
      <text class="t-xs t-muted" x="550" y="248">yön aynı, uzunluk 1</text>
    </svg>
  </DiagramFrame>
</template>
