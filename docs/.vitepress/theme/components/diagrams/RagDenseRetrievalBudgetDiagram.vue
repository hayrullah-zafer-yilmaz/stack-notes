<template>
  <DiagramFrame caption="8.192 token'lık bir bağlam penceresinin paylaşımı (varsayımsal sayılar). Sistem talimatı, sohbet geçmişi, soru ve cevap payı ayrıldıktan sonra parçalara 5.532 token kalır; 512 token'lık parçalardan, kaynak etiketiyle birlikte, en fazla 10 tanesi sığar. Pencere yalnızca üst sınırı verir; kaç parçanın gerçekten yararlı olduğu ölçülerek bulunur.">
    <svg viewBox="0 0 720 220" role="img" aria-labelledby="r07b-title r07b-desc">
      <title id="r07b-title">Bağlam penceresinde token bütçesi</title>
      <desc id="r07b-desc">Soldan sağa yatay bir çubuk: küçük bir sistem talimatı dilimi, sohbet geçmişi dilimi, çok ince bir soru dilimi, on eşit parçaya bölünmüş geniş bir parçalar bölümü ve en sağda cevap payı. Parçalar bölümünün üstünde 5.532 token ve 10 çarpı 512 artı 20 yazıyor.</desc>

      <path class="l l-thin" d="M158 60 V52 H617 V60" />
      <text class="t-sm t-b t-info" x="387" y="38">parçalar: 5.532 token = 10 × (512 + 20)</text>

      <rect class="n-strong" x="20" y="70" width="33" height="50" />
      <rect class="n" x="53" y="70" width="100" height="50" />
      <text class="t-xs" x="103" y="88">geçmiş</text>
      <text class="t-xs t-muted" x="103" y="104">1.200</text>
      <rect class="n-warn" x="153" y="70" width="5" height="50" />

      <rect class="n-info" x="158.0" y="70" width="45.9" height="50" />
      <text class="t-xs t-on-info" x="180.9" y="95">p1</text>
      <rect class="n-info" x="203.9" y="70" width="45.9" height="50" />
      <text class="t-xs t-on-info" x="226.8" y="95">p2</text>
      <rect class="n-info" x="249.8" y="70" width="45.9" height="50" />
      <text class="t-xs t-on-info" x="272.8" y="95">p3</text>
      <rect class="n-info" x="295.7" y="70" width="45.9" height="50" />
      <text class="t-xs t-on-info" x="318.6" y="95">p4</text>
      <rect class="n-info" x="341.6" y="70" width="45.9" height="50" />
      <text class="t-xs t-on-info" x="364.6" y="95">p5</text>
      <rect class="n-info" x="387.5" y="70" width="45.9" height="50" />
      <text class="t-xs t-on-info" x="410.4" y="95">p6</text>
      <rect class="n-info" x="433.4" y="70" width="45.9" height="50" />
      <text class="t-xs t-on-info" x="456.3" y="95">p7</text>
      <rect class="n-info" x="479.3" y="70" width="45.9" height="50" />
      <text class="t-xs t-on-info" x="502.2" y="95">p8</text>
      <rect class="n-info" x="525.2" y="70" width="45.9" height="50" />
      <text class="t-xs t-on-info" x="548.2" y="95">p9</text>
      <rect class="n-info" x="571.1" y="70" width="45.9" height="50" />
      <text class="t-xs t-on-info" x="594.0" y="95">p10</text>

      <rect class="n-tip" x="617" y="70" width="83" height="50" />
      <text class="t-xs t-on-tip" x="658.5" y="88">cevap payı</text>
      <text class="t-xs t-on-tip" x="658.5" y="104">1.000</text>

      <path class="l l-thin" d="M36 120 V140" />
      <text class="t-xs t-start" x="20" y="150">sistem talimatı 400</text>
      <path class="l l-thin" d="M155.5 120 V162" />
      <text class="t-xs t-start" x="150" y="172">soru 60</text>

      <text class="t-xs t-muted" x="360" y="202">Pencere: 8.192 token. Parçalar 1.024 token olsaydı yalnızca 5 tanesi sığardı.</text>
    </svg>
  </DiagramFrame>
</template>
