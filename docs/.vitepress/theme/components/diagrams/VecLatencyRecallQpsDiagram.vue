<template>
  <DiagramFrame caption="ANN-Benchmarks tarzı bir duyarlılık–verim grafiğinin nasıl okunacağı (şematik çizim, gerçek ölçüm değildir). Her nokta bir indeksin bir ayarıdır (örneğin farklı efSearch ya da nprobe değerleri). Yatay eksen duyarlılık, dikey eksen saniyedeki sorgu sayısıdır ve logaritmiktir. Sağ üste yakın eğri daha iyidir: aynı duyarlılıkta daha çok sorgu karşılar. Kesikli çizgi, 0,95 duyarlılıkta iki indeksin verimini karşılaştırır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcg15-title vcg15-desc">
      <title id="vcg15-title">Duyarlılık–verim eğrisi nasıl okunur</title>
      <desc id="vcg15-desc">Yatay ekseni duyarlılık (0,5 ile 1,0), dikey ekseni saniyedeki sorgu sayısı (100 ile 100.000, logaritmik) olan şematik grafik. İki eğri sağa doğru alçalır; A eğrisi B'nin üstündedir. 0,95 duyarlılıkta dikey kesikli çizgi A'nın B'den daha fazla sorgu karşıladığını gösterir. Sağ üst köşede "daha iyi" yazan bir ok var.</desc>
      <defs>
        <marker id="vcg15-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-tip" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>
      <path class="l-axis" d="M90 30 V240 H610" />
      <path class="l l-thin l-dash" d="M90 240 H610" />
      <text class="t-xs t-muted t-end" x="82" y="240">100</text>
      <path class="l l-thin l-dash" d="M90 170 H610" />
      <text class="t-xs t-muted t-end" x="82" y="170">1.000</text>
      <path class="l l-thin l-dash" d="M90 100 H610" />
      <text class="t-xs t-muted t-end" x="82" y="100">10.000</text>
      <path class="l l-thin l-dash" d="M90 30 H610" />
      <text class="t-xs t-muted t-end" x="82" y="30">100.000</text>
      <text class="t-xs t-muted" x="90" y="254">0,5</text>
      <text class="t-xs t-muted" x="192" y="254">0,6</text>
      <text class="t-xs t-muted" x="294" y="254">0,7</text>
      <text class="t-xs t-muted" x="396" y="254">0,8</text>
      <text class="t-xs t-muted" x="498" y="254">0,9</text>
      <text class="t-xs t-muted" x="600" y="254">1,0</text>
      <text class="t-xs t-muted" x="345" y="274">duyarlılık@10</text>
      <text class="t-xs t-muted t-start" x="20" y="16">sorgu / saniye (logaritmik)</text>
      <path class="l-accent" d="M212 58 L376 76 L478 94 L539 116 L574 139 L590 162" />
      <circle class="n-accent" cx="212" cy="58" r="4" />
      <circle class="n-accent" cx="376" cy="76" r="4" />
      <circle class="n-accent" cx="478" cy="94" r="4" />
      <circle class="n-accent" cx="539" cy="116" r="4" />
      <circle class="n-accent" cx="574" cy="139" r="4" />
      <circle class="n-accent" cx="590" cy="162" r="4" />
      <text class="t-xs t-b t-start" x="220" y="46">indeks A</text>
      <path class="l-info" d="M141 79 L294 103 L416 128 L498 152 L549 177 L580 202" />
      <circle class="n-info" cx="141" cy="79" r="4" />
      <circle class="n-info" cx="294" cy="103" r="4" />
      <circle class="n-info" cx="416" cy="128" r="4" />
      <circle class="n-info" cx="498" cy="152" r="4" />
      <circle class="n-info" cx="549" cy="177" r="4" />
      <circle class="n-info" cx="580" cy="202" r="4" />
      <text class="t-xs t-b t-start" x="149" y="67">indeks B</text>
      <path class="l-warn l-dash" d="M549 30 V240" />
      <text class="t-xs t-warn t-end" x="543" y="230">0,95</text>
      <path class="l-tip" d="M630 150 L690 60" marker-end="url(#vcg15-ah)" />
      <text class="t-xs t-b t-tip" x="672" y="166">daha iyi</text>
    </svg>
  </DiagramFrame>
</template>
