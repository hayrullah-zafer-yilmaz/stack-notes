<template>
  <DiagramFrame caption="İki model aynı yapıyı öğrenebilir ama onu uzaya farklı bir yönelimle yerleştirir. Her modelin içinde kedi köpeğe, araba otobüse yakındır; döndürme komşulukları korur. Ama A'daki kedi vektörü ile B'deki kedi vektörü bambaşka yönlere bakar; bu yüzden iki modelin vektörleri birbiriyle karşılaştırılamaz.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="vcb15-title vcb15-desc">
      <title id="vcb15-title">Aynı yapı, farklı yönelim: iki modelin uzayı</title>
      <desc id="vcb15-desc">İki eksen takımı yan yana. Solda model A: kedi ve köpek sağ üstte birbirine yakın, araba ve otobüs sol altta birbirine yakın. Sağda model B: aynı dört nokta aynı aralıklarla, ama bütün şekil 130 derece dönmüş; kedi ve köpek sol üstte, araba ve otobüs sağ altta. Yakın çiftler her iki panelde kesikli çizgilerle bağlıdır.</desc>
      <text class="t-sm t-b" x="185" y="28">Model A</text>
      <text class="t-xs t-muted" x="185" y="46">asıl yönelim</text>
      <path class="l-axis" d="M45 165 H325" />
      <path class="l-axis" d="M185 280 V65" />
      <path class="l-tip l-dash" d="M285 140 L245 90" />
      <path class="l-tip l-dash" d="M155 265 L90 230" />
      <circle class="dot-accent" cx="285" cy="140" r="6" />
      <text class="t-xs t-start" x="295" y="140">kedi</text>
      <circle class="dot-accent" cx="245" cy="90" r="6" />
      <text class="t-xs t-start" x="255" y="90">köpek</text>
      <circle class="dot-accent" cx="155" cy="265" r="6" />
      <text class="t-xs t-start" x="165" y="265">araba</text>
      <circle class="dot-accent" cx="90" cy="230" r="6" />
      <text class="t-xs t-start" x="100" y="230">otobüs</text>
      <text class="t-sm t-b" x="530" y="28">Model B</text>
      <text class="t-xs t-muted" x="530" y="46">aynı yapı, 130 derece dönmüş</text>
      <path class="l-axis" d="M390 165 H670" />
      <path class="l-axis" d="M530 280 V65" />
      <path class="l-tip l-dash" d="M447 104 L434 167" />
      <path class="l-tip l-dash" d="M626 124 L641 196" />
      <circle class="dot" cx="447" cy="104" r="6" />
      <text class="t-xs t-start" x="457" y="104">kedi</text>
      <circle class="dot" cx="434" cy="167" r="6" />
      <text class="t-xs t-start" x="444" y="167">köpek</text>
      <circle class="dot" cx="626" cy="124" r="6" />
      <text class="t-xs t-start" x="636" y="124">araba</text>
      <circle class="dot" cx="641" cy="196" r="6" />
      <text class="t-xs t-start" x="651" y="196">otobüs</text>
    </svg>
  </DiagramFrame>
</template>
