<template>
  <DiagramFrame caption="RRF'de bir belgenin sırasına göre aldığı payın, birinci sıradaki paya oranı. k = 1 iken pay hızla düşer: 10. sıradaki belge birincinin yaklaşık beşte birini alır ve sonucu listelerin tepesi belirler. k = 60 iken eğri neredeyse düzdür: 20. sıra bile birincinin dörtte üçünden fazlasını alır, bu yüzden birden çok listede görünmek tek bir listede birinci olmaktan değerli hale gelir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcf10-title vcf10-desc">
      <title id="vcf10-title">RRF payının sıraya göre düşüşü, k = 1 ve k = 60</title>
      <desc id="vcf10-desc">Yatay eksende 1 ile 20 arasında sıra, dikey eksende birinci sıraya göre oran var. k eşittir 1 eğrisi 1'den başlayıp 20. sırada 0,1'e iner. k eşittir 60 eğrisi 1'den başlayıp 20. sırada yaklaşık 0,76'ya iner.</desc>
      <path class="l-axis" d="M90 250 H660" />
      <path class="l-axis" d="M90 250 V30" />
      <path class="l l-thin" d="M90 250 V256" />
      <text class="t-xs t-muted" x="90" y="268">1</text>
      <path class="l l-thin" d="M206 250 V256" />
      <text class="t-xs t-muted" x="206" y="268">5</text>
      <path class="l l-thin" d="M351 250 V256" />
      <text class="t-xs t-muted" x="351" y="268">10</text>
      <path class="l l-thin" d="M496 250 V256" />
      <text class="t-xs t-muted" x="496" y="268">15</text>
      <path class="l l-thin" d="M641 250 V256" />
      <text class="t-xs t-muted" x="641" y="268">20</text>
      <path class="l l-thin" d="M84 250 H90" />
      <text class="t-xs t-muted t-end" x="78" y="250">0</text>
      <path class="l l-thin" d="M84 200 H90" />
      <text class="t-xs t-muted t-end" x="78" y="200">0,25</text>
      <path class="l l-thin" d="M84 150 H90" />
      <text class="t-xs t-muted t-end" x="78" y="150">0,5</text>
      <path class="l l-thin" d="M84 100 H90" />
      <text class="t-xs t-muted t-end" x="78" y="100">0,75</text>
      <path class="l l-thin" d="M84 50 H90" />
      <text class="t-xs t-muted t-end" x="78" y="50">1</text>
      <text class="t-xs t-muted" x="375" y="288">belgenin listedeki sırası</text>
      <text class="t-xs t-muted t-start" x="20" y="16">birinci sıraya göre pay</text>
      <path class="l-warn" d="M90 50.0 L119 116.7 L148 150.0 L177 170.0 L206 183.3 L235 192.9 L264 200.0 L293 205.6 L322 210.0 L351 213.6 L380 216.7 L409 219.2 L438 221.4 L467 223.3 L496 225.0 L525 226.5 L554 227.8 L583 228.9 L612 230.0 L641 231.0" />
      <circle class="dot" cx="90" cy="50.0" r="3" />
      <circle class="dot" cx="119" cy="116.7" r="3" />
      <circle class="dot" cx="206" cy="183.3" r="3" />
      <circle class="dot" cx="351" cy="213.6" r="3" />
      <circle class="dot" cx="641" cy="231.0" r="3" />
      <text class="t-sm t-b t-start t-warn" x="651" y="231.0">k = 1</text>
      <path class="l-accent" d="M90 50.0 L119 53.2 L148 56.3 L177 59.4 L206 62.3 L235 65.2 L264 67.9 L293 70.6 L322 73.2 L351 75.7 L380 78.2 L409 80.6 L438 82.9 L467 85.1 L496 87.3 L525 89.5 L554 91.6 L583 93.6 L612 95.6 L641 97.5" />
      <circle class="dot" cx="90" cy="50.0" r="3" />
      <circle class="dot" cx="119" cy="53.2" r="3" />
      <circle class="dot" cx="206" cy="62.3" r="3" />
      <circle class="dot" cx="351" cy="75.7" r="3" />
      <circle class="dot" cx="641" cy="97.5" r="3" />
      <text class="t-sm t-b t-start t-accent" x="651" y="97.5">k = 60</text>
    </svg>
  </DiagramFrame>
</template>
