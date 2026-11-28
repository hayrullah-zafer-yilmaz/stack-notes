<template>
  <DiagramFrame caption="Tek bir tahminin kaybı, modelin doğru token'a verdiği olasılığın eksi logaritmasıdır. Doğru token'a 1 olasılık veren model hiç ceza almaz. Olasılık küçüldükçe ceza hızla büyür ve 0'a yaklaşırken sınırsız artar. Noktalar, oyuncak modelin 'kedi' sonrasındaki tahminlerini ve 13 token'a eşit olasılık veren tekdüze tahmini gösterir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="lmf2-title lmf2-desc">
      <title id="lmf2-title">Tek bir tahminin kaybı: −ln p eğrisi</title>
      <desc id="lmf2-desc">Yatay eksende doğru token'a verilen olasılık p, 0'dan 1'e. Dikey eksende kayıp. Eğri solda çok yüksekten başlayıp p = 1'de sıfıra iner. İşaretli noktalar: tekdüze tahmin p = 1/13 için kayıp 2,565; mama p = 0,167 için 1,792; uyudu p = 0,333 için 1,099; süt p = 0,5 için 0,693; p = 1 için 0.</desc>

      <path class="l-axis" d="M90 24 V270 H686" />
      <path class="l l-thin" d="M86 270 H90" />
      <text class="t-xs t-muted t-end" x="82" y="270">0</text>
      <path class="l l-thin" d="M86 203.3 H90" />
      <text class="t-xs t-muted t-end" x="82" y="203.3">1</text>
      <path class="l l-thin" d="M86 136.7 H90" />
      <text class="t-xs t-muted t-end" x="82" y="136.7">2</text>
      <path class="l l-thin" d="M86 70 H90" />
      <text class="t-xs t-muted t-end" x="82" y="70">3</text>
      <text class="t-xs t-muted" x="90" y="284">0</text>
      <text class="t-xs t-muted" x="237.5" y="284">0,25</text>
      <text class="t-xs t-muted" x="385" y="284">0,5</text>
      <text class="t-xs t-muted" x="532.5" y="284">0,75</text>
      <text class="t-xs t-muted" x="680" y="284">1</text>
      <text class="t-sm t-muted" x="385" y="306">doğru token'a verilen olasılık p</text>
      <text class="t-sm t-muted" x="28" y="150" transform="rotate(-90 28 150)">kayıp = −ln p</text>
      <path class="l-accent" d="M106.1 29.9 L109.1 41.2 L112 50.7 L115 59.1 L117.9 66.6 L120.9 73.3 L123.8 79.4 L126.8 84.9 L129.7 90.1 L132.7 94.9 L135.6 99.3 L138.6 103.5 L141.5 107.4 L144.5 111.2 L147.4 114.7 L150.4 118 L153.3 121.2 L156.3 124.2 L159.2 127.1 L162.2 129.9 L165.1 132.6 L168.1 135.2 L171 137.6 L174 140 L176.9 142.3 L179.9 144.5 L182.8 146.7 L185.8 148.8 L188.7 150.8 L191.7 152.8 L194.6 154.7 L197.6 156.5 L200.5 158.3 L203.5 160.1 L206.4 161.8 L209.4 163.5 L221.2 169.8 L233 175.5 L244.8 180.8 L256.6 185.7 L268.4 190.2 L280.2 194.5 L292 198.5 L303.8 202.3 L315.6 205.9 L327.4 209.3 L339.2 212.5 L351 215.6 L362.8 218.6 L374.6 221.4 L386.4 224.1 L398.2 226.7 L410 229.2 L421.8 231.6 L433.6 233.9 L445.4 236.2 L457.2 238.4 L469 240.5 L480.8 242.5 L492.6 244.5 L504.4 246.4 L516.2 248.3 L528 250.1 L539.8 251.9 L551.6 253.6 L563.4 255.3 L575.2 257 L587 258.6 L598.8 260.1 L610.6 261.7 L622.4 263.1 L634.2 264.6 L646 266 L657.8 267.4 L669.6 268.8 L680 270" />
      <circle class="dot-accent" cx="135.4" cy="99" r="4" />
      <text class="t-sm t-b t-start" x="145.4" y="67">tekdüze tahmin</text>
      <text class="t-xs t-muted t-start" x="145.4" y="82">p = 1/13, kayıp 2,565</text>
      <circle class="dot-accent" cx="188.3" cy="150.5" r="4" />
      <text class="t-sm t-b t-start" x="198.3" y="118.5">mama</text>
      <text class="t-xs t-muted t-start" x="198.3" y="133.5">p = 0,167, kayıp 1,792</text>
      <circle class="dot-accent" cx="286.7" cy="196.8" r="4" />
      <text class="t-sm t-b t-start" x="296.7" y="164.8">uyudu</text>
      <text class="t-xs t-muted t-start" x="296.7" y="179.8">p = 0,333, kayıp 1,099</text>
      <circle class="dot-accent" cx="385" cy="223.8" r="4" />
      <text class="t-sm t-b t-start" x="395" y="191.8">süt</text>
      <text class="t-xs t-muted t-start" x="395" y="206.8">p = 0,5, kayıp 0,693</text>
      <circle class="dot-accent" cx="680" cy="270" r="4" />
      <text class="t-sm t-b t-end" x="676" y="230">kesin ve doğru</text>
      <text class="t-xs t-muted t-end" x="676" y="245">p = 1, kayıp 0</text>
      <text class="t-xs t-danger t-start" x="117.7" y="32">p → 0 iken kayıp sonsuza gider</text>
    </svg>
  </DiagramFrame>
</template>
