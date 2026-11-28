<template>
  <DiagramFrame caption="64 katmanlı bir zincirde kontrol noktası aralığına göre en yüksek bellek (saklanan ara sonuç sayısı). Aralık k iken bellek kabaca 64/k + k olur: k küçükse çok kontrol noktası, k büyükse uzun parçalar yer kaplar. En düşük nokta k = √64 = 8'dedir. Kontrol noktalı her seçenekte süre yaklaşık 1,33 kattır, çünkü bir ileri geçiş fazladan yapılır.">
    <svg viewBox="0 0 720 330" role="img" aria-labelledby="lmp4-title lmp4-desc">
      <title id="lmp4-title">Kontrol noktası aralığına göre bellek</title>
      <desc id="lmp4-desc">Altı dikey çubuk. Hepsini sakla 64, her 2 katmanda bir 34, her 4 katmanda bir 20, her 8 katmanda bir 16, her 16 katmanda bir 20, her 32 katmanda bir 34. Çubuklar U biçimi çizer ve en kısa çubuk 8 aralığındadır. Altlarında süre değerleri yazar: ilki 1,00x, diğerleri 1,33x.</desc>

      <text class="t-xs t-muted" x="400" y="22">64 katmanlı model: aralık büyüdükçe bellek önce azalır, sonra yeniden artar</text>

      <path class="l-axis" d="M90 44 V260 H700" />
      <text class="t-xs t-muted" x="56" y="152" transform="rotate(-90 56 152)">bellek (ara sonuç sayısı)</text>

      <rect class="n-info" x="122" y="68" width="56" height="192" />
      <text class="t-sm t-b" x="150" y="56">64</text>
      <rect class="n" x="222" y="158" width="56" height="102" />
      <text class="t-sm t-b" x="250" y="146">34</text>
      <rect class="n" x="322" y="200" width="56" height="60" />
      <text class="t-sm t-b" x="350" y="188">20</text>
      <rect class="n-tip" x="422" y="212" width="56" height="48" />
      <text class="t-sm t-b t-tip" x="450" y="200">16</text>
      <rect class="n" x="522" y="200" width="56" height="60" />
      <text class="t-sm t-b" x="550" y="188">20</text>
      <rect class="n" x="622" y="158" width="56" height="102" />
      <text class="t-sm t-b" x="650" y="146">34</text>

      <text class="t-xs" x="150" y="276">hepsini</text>
      <text class="t-xs" x="150" y="290">sakla</text>
      <text class="t-xs" x="250" y="276">her 2</text>
      <text class="t-xs" x="250" y="290">katmanda</text>
      <text class="t-xs" x="350" y="276">her 4</text>
      <text class="t-xs" x="350" y="290">katmanda</text>
      <text class="t-xs t-b" x="450" y="276">her 8</text>
      <text class="t-xs t-b" x="450" y="290">katmanda</text>
      <text class="t-xs" x="550" y="276">her 16</text>
      <text class="t-xs" x="550" y="290">katmanda</text>
      <text class="t-xs" x="650" y="276">her 32</text>
      <text class="t-xs" x="650" y="290">katmanda</text>

      <text class="t-xs t-muted" x="150" y="312">süre 1,00x</text>
      <text class="t-xs t-muted" x="250" y="312">süre 1,33x</text>
      <text class="t-xs t-muted" x="350" y="312">süre 1,33x</text>
      <text class="t-xs t-muted" x="450" y="312">süre 1,33x</text>
      <text class="t-xs t-muted" x="550" y="312">süre 1,33x</text>
      <text class="t-xs t-muted" x="650" y="312">süre 1,33x</text>
    </svg>
  </DiagramFrame>
</template>
