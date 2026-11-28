<template>
  <DiagramFrame caption="Bir terimin BM25 puanına katkısının terim sıklığına (tf) göre değişimi. IDF 1 ve uzunluk düzeltmesi kapalı (b = 0) alınmıştır. Ham terim sıklığı (kesikli çizgi) sınırsız büyür; BM25 eğrileri ise k1 + 1 değerindeki tavana yaklaşır ama onu geçemez. k1 küçüldükçe tavan alçalır ve doygunluk daha erken başlar.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcf7-title vcf7-desc">
      <title id="vcf7-title">BM25 terim sıklığı doygunluğu</title>
      <desc id="vcf7-desc">Yatay eksende 0 ile 10 arasında terim sıklığı, dikey eksende 0 ile 3 arasında katkı var. Kesikli düz çizgi ham terim sıklığıdır ve tf 3 olduğunda grafiğin üstüne çıkar. Üç eğri k1 eşittir 0,5, 1,2 ve 2,0 için çizilmiştir; sırasıyla 1,5, 2,2 ve 3,0 değerindeki kesikli tavan çizgilerine yaklaşır.</desc>
      <path class="l-axis" d="M90 250 H660" />
      <path class="l-axis" d="M90 250 V20" />
      <path class="l l-thin" d="M90 250 V256" />
      <text class="t-xs t-muted" x="90" y="268">0</text>
      <path class="l l-thin" d="M202 250 V256" />
      <text class="t-xs t-muted" x="202" y="268">2</text>
      <path class="l l-thin" d="M314 250 V256" />
      <text class="t-xs t-muted" x="314" y="268">4</text>
      <path class="l l-thin" d="M426 250 V256" />
      <text class="t-xs t-muted" x="426" y="268">6</text>
      <path class="l l-thin" d="M538 250 V256" />
      <text class="t-xs t-muted" x="538" y="268">8</text>
      <path class="l l-thin" d="M650 250 V256" />
      <text class="t-xs t-muted" x="650" y="268">10</text>
      <path class="l l-thin" d="M84 250.0 H90" />
      <text class="t-xs t-muted t-end" x="78" y="250.0">0</text>
      <path class="l l-thin" d="M84 176.7 H90" />
      <text class="t-xs t-muted t-end" x="78" y="176.7">1</text>
      <path class="l l-thin" d="M84 103.3 H90" />
      <text class="t-xs t-muted t-end" x="78" y="103.3">2</text>
      <path class="l l-thin" d="M84 30.0 H90" />
      <text class="t-xs t-muted t-end" x="78" y="30.0">3</text>
      <text class="t-xs t-muted" x="370" y="288">terim sıklığı (tf)</text>
      <text class="t-xs t-muted" x="36" y="12">katkı</text>
      <path class="l l-thin l-dash" d="M90 140.0 H650" />
      <path class="l l-thin l-dash" d="M90 88.7 H650" />
      <path class="l l-thin l-dash" d="M90 30.0 H650" />
      <path class="l-warn l-dash" d="M90 250 L258 30" />
      <text class="t-xs t-warn t-start" x="266" y="36">ham tf</text>
      <path class="l-info" d="M90.0 250.0 L97.0 228.0 L104.0 213.3 L111.0 202.9 L118.0 195.0 L125.0 188.9 L132.0 184.0 L139.0 180.0 L146.0 176.7 L153.0 173.8 L160.0 171.4 L167.0 169.3 L174.0 167.5 L181.0 165.9 L188.0 164.4 L195.0 163.2 L202.0 162.0 L230.0 158.3 L258.0 155.7 L286.0 153.8 L314.0 152.2 L342.0 151.0 L370.0 150.0 L398.0 149.2 L426.0 148.5 L454.0 147.9 L482.0 147.3 L510.0 146.9 L538.0 146.5 L566.0 146.1 L594.0 145.8 L622.0 145.5 L650.0 145.2" />
      <text class="t-xs t-b t-start t-info" x="656" y="145.2">k1 = 0,5</text>
      <path class="l-accent" d="M90.0 250.0 L97.0 234.8 L104.0 222.2 L111.0 211.6 L118.0 202.5 L125.0 194.7 L132.0 187.9 L139.0 182.0 L146.0 176.7 L153.0 171.9 L160.0 167.7 L167.0 163.9 L174.0 160.4 L181.0 157.2 L188.0 154.3 L195.0 151.6 L202.0 149.2 L230.0 141.0 L258.0 134.8 L286.0 129.9 L314.0 125.9 L342.0 122.6 L370.0 119.9 L398.0 117.6 L426.0 115.6 L454.0 113.8 L482.0 112.3 L510.0 110.9 L538.0 109.7 L566.0 108.6 L594.0 107.6 L622.0 106.8 L650.0 106.0" />
      <text class="t-xs t-b t-start t-accent" x="656" y="106.0">k1 = 1,2</text>
      <path class="l-tip" d="M90.0 250.0 L97.0 237.1 L104.0 225.6 L111.0 215.3 L118.0 206.0 L125.0 197.6 L132.0 190.0 L139.0 183.0 L146.0 176.7 L153.0 170.8 L160.0 165.4 L167.0 160.4 L174.0 155.7 L181.0 151.4 L188.0 147.3 L195.0 143.5 L202.0 140.0 L230.0 127.8 L258.0 118.0 L286.0 110.0 L314.0 103.3 L342.0 97.7 L370.0 92.9 L398.0 88.7 L426.0 85.0 L454.0 81.8 L482.0 78.9 L510.0 76.3 L538.0 74.0 L566.0 71.9 L594.0 70.0 L622.0 68.3 L650.0 66.7" />
      <text class="t-xs t-b t-start t-tip" x="656" y="66.7">k1 = 2,0</text>
      <text class="t-xs t-muted t-start" x="96" y="22.0">tavan 3,0</text>
      <text class="t-xs t-muted t-start" x="96" y="80.7">tavan 2,2</text>
      <text class="t-xs t-muted t-start" x="96" y="132.0">tavan 1,5</text>
    </svg>
  </DiagramFrame>
</template>
