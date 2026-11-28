<template>
  <DiagramFrame caption="MinHash imzası 14 kovaya, her kova 8 satıra bölündüğünde (FineWeb'in ayarı), iki belgenin aday çift olarak yakalanma olasılığı benzerliklerine göre bir S eğrisi çizer. Benzerliği 0,5 olan çiftlerin yalnızca %5'i, 0,8 olanların %92'si yakalanır. Değerler 1 − (1 − s^8)^14 formülünden hesaplanmıştır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="lmn6-title lmn6-desc">
      <title id="lmn6-title">LSH kovalarıyla aday olma olasılığı</title>
      <desc id="lmn6-desc">Yatay eksen iki belgenin Jaccard benzerliği, dikey eksen aday çift olarak yakalanma olasılığıdır. Eğri 0,5 benzerliğe kadar sıfıra yakın kalır, 0,6 ile 0,8 arasında hızla yükselir ve 0,9'da neredeyse 1'e ulaşır. İşaretli noktalar: 0,5'te 0,05; 0,6'da 0,21; 0,7'de 0,56; 0,8'de 0,92; 0,9'da 1,00.</desc>

      <path class="l-accent" d="M90.0 280.0 L101.2 280.0 L112.4 280.0 L123.6 280.0 L134.8 280.0 L146.0 280.0 L157.2 280.0 L168.4 280.0 L179.6 280.0 L190.8 280.0 L202.0 280.0 L213.2 280.0 L224.4 280.0 L235.6 279.9 L246.8 279.9 L258.0 279.8 L269.2 279.6 L280.4 279.4 L291.6 279.1 L302.8 278.5 L314.0 277.8 L325.2 276.8 L336.4 275.3 L347.6 273.4 L358.8 270.7 L370.0 267.2 L381.2 262.6 L392.4 256.8 L403.6 249.5 L414.8 240.4 L426.0 229.3 L437.2 216.2 L448.4 200.9 L459.6 183.6 L470.8 164.7 L482.0 144.5 L493.2 124.0 L504.4 104.2 L515.6 86.0 L526.8 70.5 L538.0 58.3 L549.2 49.8 L560.4 44.4 L571.6 41.7 L582.8 40.5 L594.0 40.1 L605.2 40.0 L616.4 40.0 L627.6 40.0 L638.8 40.0 L650.0 40.0" />
      <circle class="dot-accent" cx="370.0" cy="267.2" r="4" />
      <text class="t-xs t-b t-end" x="362.0" y="257.2">0,05</text>
      <circle class="dot-accent" cx="426.0" cy="229.3" r="4" />
      <text class="t-xs t-b t-end" x="418.0" y="219.3">0,21</text>
      <circle class="dot-accent" cx="482.0" cy="144.5" r="4" />
      <text class="t-xs t-b t-end" x="474.0" y="134.5">0,56</text>
      <circle class="dot-accent" cx="538.0" cy="58.3" r="4" />
      <text class="t-xs t-b t-start" x="548.0" y="72.3">0,92</text>
      <circle class="dot-accent" cx="594.0" cy="40.1" r="4" />
      <text class="t-xs t-b t-end" x="586.0" y="30.1">1,00</text>
      <text class="t-xs t-muted" x="90.0" y="296">0</text>
      <text class="t-xs t-muted" x="146.0" y="296">0,1</text>
      <text class="t-xs t-muted" x="202.0" y="296">0,2</text>
      <text class="t-xs t-muted" x="258.0" y="296">0,3</text>
      <text class="t-xs t-muted" x="314.0" y="296">0,4</text>
      <text class="t-xs t-muted" x="370.0" y="296">0,5</text>
      <text class="t-xs t-muted" x="426.0" y="296">0,6</text>
      <text class="t-xs t-muted" x="482.0" y="296">0,7</text>
      <text class="t-xs t-muted" x="538.0" y="296">0,8</text>
      <text class="t-xs t-muted" x="594.0" y="296">0,9</text>
      <text class="t-xs t-muted" x="650.0" y="296">1</text>
      <text class="t-xs t-muted t-end" x="82" y="280.0">0</text>
      <text class="t-xs t-muted t-end" x="82" y="220.0">0,25</text>
      <path class="l l-thin l-dash" d="M90 220.0 H650" />
      <text class="t-xs t-muted t-end" x="82" y="160.0">0,5</text>
      <path class="l l-thin l-dash" d="M90 160.0 H650" />
      <text class="t-xs t-muted t-end" x="82" y="100.0">0,75</text>
      <path class="l l-thin l-dash" d="M90 100.0 H650" />
      <text class="t-xs t-muted t-end" x="82" y="40.0">1</text>
      <path class="l l-thin l-dash" d="M90 40.0 H650" />
      <path class="l-axis" d="M90 280 H650" />
      <path class="l-axis" d="M90 40 V280" />
      <path class="l-warn l-dash" d="M510 40 V280" />
      <text class="t-xs t-warn t-start" x="516" y="266">hedef ≈ 0,75</text>
      <text class="t-sm t-muted" x="370" y="318">Jaccard benzerliği</text>
      <text class="t-sm t-muted" x="22" y="160" transform="rotate(-90 22 160)">aday olma olasılığı</text>
    </svg>
  </DiagramFrame>
</template>
