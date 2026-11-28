<template>
  <DiagramFrame caption="Manhattan uzaklığı, ızgara biçimindeki sokaklarda bir kavşaktan ötekine yürüyen birinin aldığı yoldur: binaların içinden geçemez, yalnızca yatay ve dikey gidebilir. a (1, 2) ile b (4, 6) arasında 3 blok sağa, 4 blok yukarı yürümek gerekir; hangi merdiven yolunu seçerseniz seçin toplam 7 bloktur. Kesikli düz çizgi ise Öklid uzaklığıdır: 5.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="vcc9-title vcc9-desc">
      <title id="vcc9-title">Manhattan uzaklığı: ızgarada yürümek</title>
      <desc id="vcc9-desc">Bloklardan oluşan bir şehir ızgarası. a (1, 2) kavşağından b (4, 6) kavşağına iki yol çizili: biri önce 3 blok sağa sonra 4 blok yukarı, diğeri merdiven biçiminde; ikisi de 7 blok. Aradan geçen kesikli düz çizgi 5 birim. Sağdaki kutuda hesaplar.</desc>

      <path class="n" d="M 115 255 h 30 v 30 h -30 zM 115 215 h 30 v 30 h -30 zM 115 175 h 30 v 30 h -30 zM 115 135 h 30 v 30 h -30 zM 115 95 h 30 v 30 h -30 zM 115 55 h 30 v 30 h -30 zM 155 255 h 30 v 30 h -30 zM 155 215 h 30 v 30 h -30 zM 155 175 h 30 v 30 h -30 zM 155 135 h 30 v 30 h -30 zM 155 95 h 30 v 30 h -30 zM 155 55 h 30 v 30 h -30 zM 195 255 h 30 v 30 h -30 zM 195 215 h 30 v 30 h -30 zM 195 175 h 30 v 30 h -30 zM 195 135 h 30 v 30 h -30 zM 195 95 h 30 v 30 h -30 zM 195 55 h 30 v 30 h -30 zM 235 255 h 30 v 30 h -30 zM 235 215 h 30 v 30 h -30 zM 235 175 h 30 v 30 h -30 zM 235 135 h 30 v 30 h -30 zM 235 95 h 30 v 30 h -30 zM 235 55 h 30 v 30 h -30 zM 275 255 h 30 v 30 h -30 zM 275 215 h 30 v 30 h -30 zM 275 175 h 30 v 30 h -30 zM 275 135 h 30 v 30 h -30 zM 275 95 h 30 v 30 h -30 zM 275 55 h 30 v 30 h -30 zM 315 255 h 30 v 30 h -30 zM 315 215 h 30 v 30 h -30 zM 315 175 h 30 v 30 h -30 zM 315 135 h 30 v 30 h -30 zM 315 95 h 30 v 30 h -30 zM 315 55 h 30 v 30 h -30 z" />
      <path class="l-accent" d="M 150 210 H 270 V 50" />
      <path class="l-info" d="M 150 210 V 170 H 190 V 130 H 230 V 90 H 270 V 50" />
      <path class="l-warn l-dash" d="M 150 210 L 270 50" />
      <circle class="dot-accent" cx="150" cy="210" r="7" />
      <circle class="dot-accent" cx="270" cy="50" r="7" />
      <text class="t-sm t-mono t-b t-end" x="100" y="210">a (1, 2)</text>
      <text class="t-sm t-mono t-b t-start" x="280" y="30">b (4, 6)</text>

      <rect class="n-plain" x="370" y="40" width="330" height="230" rx="6" />
      <text class="t-b" x="535" y="66">Aynı iki nokta, iki uzaklık</text>
      <path class="l-accent" d="M386 104 H416" />
      <text class="t-sm t-start" x="424" y="104">sağa, sonra yukarı</text>
      <text class="t-sm t-mono t-end" x="680" y="104">3 + 4 = 7</text>
      <path class="l-info" d="M386 140 H416" />
      <text class="t-sm t-start" x="424" y="140">merdiven yolu</text>
      <text class="t-sm t-mono t-end" x="680" y="140">1 + 1 + ... = 7</text>
      <path class="l-warn l-dash" d="M386 176 H416" />
      <text class="t-sm t-start" x="424" y="176">düz çizgi (Öklid)</text>
      <text class="t-sm t-mono t-end" x="680" y="176">√(9 + 16) = 5</text>
      <text class="t-xs t-muted" x="535" y="216">Manhattan: |4 − 1| + |6 − 2| = 7</text>
      <text class="t-xs t-muted" x="535" y="240">Kısa yolların hepsi aynı uzunluktadır.</text>
    </svg>
  </DiagramFrame>
</template>
