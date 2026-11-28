<template>
  <DiagramFrame caption="Aynı on cümle çiftinin iki farklı modelden aldığı temsili kosinüs skorları. Dolu noktalar anlamca aynı olan çiftler, boş noktalar farklı olan çiftlerdir. Model A'da skorlar geniş bir aralığa yayılır ve iyi eşik 0,66 civarındadır. Model B'de bütün skorlar 0,78 ile 0,94 arasına sıkışır ve iyi eşik 0,88 civarındadır. Bir modelde seçilen eşik başka bir modele taşınamaz.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vcc17-title vcc17-desc">
      <title id="vcc17-title">Eşik modele özeldir</title>
      <desc id="vcc17-desc">İki yatay skor ekseni, 0'dan 1'e. Üstteki Model A ekseninde noktalar 0,32 ile 0,85 arasına yayılmış, kesikli eşik çizgisi 0,66'da. Alttaki Model B ekseninde noktalar 0,78 ile 0,94 arasında toplanmış, eşik çizgisi 0,88'de. Dolu noktalar eşleşen çiftler, boş noktalar eşleşmeyen çiftler.</desc>

      <text class="t-sm t-b t-start" x="20" y="60">Model A</text>
      <path class="l-axis" d="M60 110 H660" />
      <path class="l l-thin" d="M60 106 V114" />
      <text class="t-xs t-muted" x="60" y="128">0</text>
      <path class="l l-thin" d="M210 106 V114" />
      <text class="t-xs t-muted" x="210" y="128">0,25</text>
      <path class="l l-thin" d="M360 106 V114" />
      <text class="t-xs t-muted" x="360" y="128">0,5</text>
      <path class="l l-thin" d="M510 106 V114" />
      <text class="t-xs t-muted" x="510" y="128">0,75</text>
      <path class="l l-thin" d="M660 106 V114" />
      <text class="t-xs t-muted" x="660" y="128">1</text>
      <circle class="dot-accent" cx="552" cy="96" r="5" />
      <circle class="dot-accent" cx="522" cy="96" r="5" />
      <circle class="dot-accent" cx="486" cy="96" r="5" />
      <circle class="dot-accent" cx="570" cy="96" r="5" />
      <circle class="dot" cx="504" cy="124" r="5" />
      <circle class="dot" cx="540" cy="124" r="5" />
      <circle class="dot" cx="390" cy="124" r="5" />
      <circle class="dot" cx="252" cy="124" r="5" />
      <circle class="dot-accent" cx="474" cy="96" r="5" />
      <circle class="dot-accent" cx="456" cy="96" r="5" />
      <path class="l-warn l-dash" d="M456 76 V140" />
      <text class="t-xs t-warn t-start" x="462" y="72">eşik 0,66</text>
      <text class="t-sm t-b t-start" x="20" y="170">Model B</text>
      <path class="l-axis" d="M60 220 H660" />
      <path class="l l-thin" d="M60 216 V224" />
      <text class="t-xs t-muted" x="60" y="238">0</text>
      <path class="l l-thin" d="M210 216 V224" />
      <text class="t-xs t-muted" x="210" y="238">0,25</text>
      <path class="l l-thin" d="M360 216 V224" />
      <text class="t-xs t-muted" x="360" y="238">0,5</text>
      <path class="l l-thin" d="M510 216 V224" />
      <text class="t-xs t-muted" x="510" y="238">0,75</text>
      <path class="l l-thin" d="M660 216 V224" />
      <text class="t-xs t-muted" x="660" y="238">1</text>
      <circle class="dot-accent" cx="618" cy="206" r="5" />
      <circle class="dot-accent" cx="606" cy="206" r="5" />
      <circle class="dot-accent" cx="600" cy="206" r="5" />
      <circle class="dot-accent" cx="624" cy="206" r="5" />
      <circle class="dot" cx="594" cy="234" r="5" />
      <circle class="dot" cx="612" cy="234" r="5" />
      <circle class="dot" cx="570" cy="234" r="5" />
      <circle class="dot" cx="528" cy="234" r="5" />
      <circle class="dot-accent" cx="600" cy="206" r="5" />
      <circle class="dot-accent" cx="588" cy="206" r="5" />
      <path class="l-warn l-dash" d="M588 186 V250" />
      <text class="t-xs t-warn t-start" x="594" y="182">eşik 0,88</text>
      <circle class="dot-accent" cx="430" cy="264" r="5" />
      <text class="t-xs t-start" x="442" y="264">anlamca aynı çift</text>
      <circle class="dot" cx="560" cy="264" r="5" />
      <text class="t-xs t-start" x="572" y="264">farklı çift</text>
    </svg>
  </DiagramFrame>
</template>
