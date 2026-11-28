<template>
  <DiagramFrame caption="Sayfadaki dört sorunun k değerine göre ortalama duyarlılığı (recall@k) ve bağlama giren yaklaşık token sayısı. k'yı 3'ten 4'e çıkarmak iki parçayı daha yakalıyor; 4'ten sonra duyarlılık 0,75'te kalıyor, çünkü s4'ün parçası listede hiç yok. Token maliyeti ise k ile doğrusal artmaya devam ediyor. Parça başına 150 token varsayımsaldır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r13e-title r13e-desc">
      <title id="r13e-title">k büyüdükçe duyarlılık ve duyarlılık tavanı</title>
      <desc id="r13e-desc">Beş çubuklu bir grafik. k eşittir 1, 2 ve 3 için ortalama duyarlılık 0,38; k eşittir 4 ve 5 için 0,75. Çubukların altında bağlama giren token sayısı 150'den 750'ye kadar artıyor. 0,75 düzeyinde kesik bir çizgi duyarlılık tavanını, 1,00 düzeyinde kesik bir çizgi ideal değeri gösteriyor.</desc>

      <path class="l-axis" d="M70 240 H690" />
      <path class="l l-thin" d="M70 40 V240" />
      <text class="t-xs t-muted t-end" x="62" y="240">0</text>
      <text class="t-xs t-muted t-end" x="62" y="140">0,50</text>
      <text class="t-xs t-muted t-end" x="62" y="40">1,00</text>

      <path class="l l-thin l-dash" d="M70 40 H690" />
      <text class="t-xs t-muted t-end" x="690" y="30">ideal: her sorunun parçası bulunur</text>

      <path class="l-warn l-dash" d="M70 90 H690" />
      <text class="t-xs t-b t-warn t-end" x="690" y="80">tavan 0,75: s4'ün parçası hiç getirilmedi</text>

      <rect class="n-info" x="100" y="165" width="80" height="75" rx="4" />
      <text class="t-sm t-b" x="140" y="152">0,38</text>
      <rect class="n-info" x="220" y="165" width="80" height="75" rx="4" />
      <text class="t-sm t-b" x="260" y="152">0,38</text>
      <rect class="n-info" x="340" y="165" width="80" height="75" rx="4" />
      <text class="t-sm t-b" x="380" y="152">0,38</text>
      <rect class="n-accent" x="460" y="90" width="80" height="150" rx="4" />
      <text class="t-sm t-b t-on-accent" x="500" y="110">0,75</text>
      <rect class="n-accent" x="580" y="90" width="80" height="150" rx="4" />
      <text class="t-sm t-b t-on-accent" x="620" y="110">0,75</text>

      <text class="t-sm t-b" x="140" y="258">k = 1</text>
      <text class="t-sm t-b" x="260" y="258">k = 2</text>
      <text class="t-sm t-b" x="380" y="258">k = 3</text>
      <text class="t-sm t-b" x="500" y="258">k = 4</text>
      <text class="t-sm t-b" x="620" y="258">k = 5</text>

      <text class="t-xs t-muted" x="140" y="278">150 token</text>
      <text class="t-xs t-muted" x="260" y="278">300 token</text>
      <text class="t-xs t-muted" x="380" y="278">450 token</text>
      <text class="t-xs t-muted" x="500" y="278">600 token</text>
      <text class="t-xs t-muted" x="620" y="278">750 token</text>
    </svg>
  </DiagramFrame>
</template>
