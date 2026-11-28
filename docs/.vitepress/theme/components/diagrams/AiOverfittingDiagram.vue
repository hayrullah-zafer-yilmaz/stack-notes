<template>
  <DiagramFrame caption="Aynı eğitim verisine iki model: soldaki sade model noktaların genel eğilimini yakalar ve yeni veri noktasına yakın bir tahmin yapar. Sağdaki aşırı uyumlu model her eğitim noktasından geçer, ama iki nokta arasına düşen yeni veride büyük bir hata yapar (kırmızı kesikli çizgi).">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="yzd8-title yzd8-desc">
      <title id="yzd8-title">Sade model ve aşırı uyumlu model</title>
      <desc id="yzd8-desc">İki eksen takımında aynı sekiz eğitim noktası. Solda noktaların arasından geçen düz bir çizgi ve çizgiye çok yakın bir yeni veri noktası. Sağda bütün noktalardan geçmek için sert biçimde kıvrılan bir eğri; yeni veri noktası eğriden uzakta kalır ve aradaki fark kırmızı kesikli çizgiyle gösterilir.</desc>

      <circle class="dot" cx="180" cy="18" r="5" />
      <text class="t-xs t-start" x="190" y="18">eğitim verisi</text>
      <circle class="dot-accent" cx="300" cy="18" r="5" />
      <text class="t-xs t-start" x="310" y="18">yeni veri</text>
      <path class="l-danger l-dash" d="M400 18 H424" />
      <text class="t-xs t-start" x="432" y="18">tahmin hatası</text>

      <path class="l-axis" d="M40 40 V240 H330" />
      <path class="l-accent" d="M55 214 L325 88" />
      <circle class="dot" cx="70" cy="205" r="5" />
      <circle class="dot" cx="105" cy="196" r="5" />
      <circle class="dot" cx="140" cy="170" r="5" />
      <circle class="dot" cx="175" cy="166" r="5" />
      <circle class="dot" cx="210" cy="140" r="5" />
      <circle class="dot" cx="245" cy="138" r="5" />
      <circle class="dot" cx="280" cy="110" r="5" />
      <circle class="dot" cx="310" cy="98" r="5" />
      <circle class="dot-accent" cx="192" cy="152" r="6" />
      <text class="t-b" x="185" y="262">Sade model</text>
      <text class="t-xs t-muted" x="185" y="282">eğitimde küçük hatalar, yeni veride iyi</text>

      <path class="l-axis" d="M400 40 V240 H690" />
      <path class="l-accent" d="M430 205 C445 150, 452 150, 465 196 C478 240, 490 120, 500 170 C508 210, 522 205, 535 166 C548 90, 556 60, 570 140 C582 180, 595 185, 605 138 C615 90, 628 80, 640 110 C650 135, 662 135, 670 98" />
      <circle class="dot" cx="430" cy="205" r="5" />
      <circle class="dot" cx="465" cy="196" r="5" />
      <circle class="dot" cx="500" cy="170" r="5" />
      <circle class="dot" cx="535" cy="166" r="5" />
      <circle class="dot" cx="570" cy="140" r="5" />
      <circle class="dot" cx="605" cy="138" r="5" />
      <circle class="dot" cx="640" cy="110" r="5" />
      <circle class="dot" cx="670" cy="98" r="5" />
      <path class="l-danger l-dash" d="M552 146 V98" />
      <circle class="dot-accent" cx="552" cy="152" r="6" />
      <text class="t-b" x="545" y="262">Aşırı uyumlu model</text>
      <text class="t-xs t-muted" x="545" y="282">eğitimde sıfır hata, yeni veride kötü</text>
    </svg>
  </DiagramFrame>
</template>
