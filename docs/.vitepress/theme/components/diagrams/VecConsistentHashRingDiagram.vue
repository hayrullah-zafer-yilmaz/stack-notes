<template>
  <DiagramFrame caption="Tutarlı karma halkası. Parçalar ve belge kimlikleri aynı karma fonksiyonuyla bir çemberin üstüne yerleştirilir; her belge, saat yönünde ilerleyince karşılaştığı ilk parçaya aittir. Halkaya p4 eklendiğinde yalnızca p1 ile p4 arasındaki yaydaki belgeler (vurgulu iki nokta) yer değiştirir, gerisi yerinde kalır. Karmanın parça sayısına göre kalanını almak ise belgelerin çoğunu taşır.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="vch8-title vch8-desc">
      <title id="vch8-title">Tutarlı karma halkasına yeni parça eklemek</title>
      <desc id="vch8-desc">İki çember. Soldaki çemberde dört parça noktası, p0, p1, p2 ve p3, ve on belge noktası var. Sağdaki çembere p1 ile p2 arasına p4 eklenmiş. p1 ile p4 arasındaki yay vurgulanmış; bu yaydaki iki belge artık p2 yerine p4'e aittir. Diğer sekiz belge yerinde kalır.</desc>

      <text class="t-sm t-b" x="185" y="16">4 parça</text>
      <circle class="l" cx="185" cy="170" r="110" />
      <circle class="dot" cx="280.3" cy="115" r="5" />
      <circle class="dot" cx="295" cy="170" r="5" />
      <circle class="dot" cx="269.3" cy="240.7" r="5" />
      <circle class="dot" cx="248.1" cy="260.1" r="5" />
      <circle class="dot" cx="194.6" cy="279.6" r="5" />
      <circle class="dot" cx="165.9" cy="278.3" r="5" />
      <circle class="dot" cx="89.7" cy="225" r="5" />
      <circle class="dot" cx="75" cy="170" r="5" />
      <circle class="dot" cx="114.3" cy="85.7" r="5" />
      <circle class="dot" cx="165.9" cy="61.7" r="5" />
      <circle class="n-info" cx="222.6" cy="66.6" r="9" />
      <circle class="n-info" cx="288.4" cy="207.6" r="9" />
      <circle class="n-info" cx="147.4" cy="273.4" r="9" />
      <circle class="n-info" cx="81.6" cy="132.4" r="9" />
      <text class="t-xs t-b" x="231.5" y="42.2">p0</text>
      <text class="t-xs t-b" x="312.8" y="216.5">p1</text>
      <text class="t-xs t-b" x="138.5" y="297.8">p2</text>
      <text class="t-xs t-b" x="57.2" y="123.5">p3</text>
      <text class="t-xs t-muted" x="185" y="164">saat yönünde:</text>
      <text class="t-xs t-muted" x="185" y="180">ilk parçaya git</text>

      <text class="t-sm t-b" x="535" y="16">p4 eklendi</text>
      <circle class="l" cx="535" cy="170" r="110" />
      <path class="l-accent" d="M638.4 207.6 A110 110 0 0 1 581.5 269.7" />
      <circle class="dot" cx="630.3" cy="115" r="5" />
      <circle class="dot" cx="645" cy="170" r="5" />
      <circle class="dot-accent" cx="619.3" cy="240.7" r="5" />
      <circle class="dot-accent" cx="598.1" cy="260.1" r="5" />
      <circle class="dot" cx="544.6" cy="279.6" r="5" />
      <circle class="dot" cx="515.9" cy="278.3" r="5" />
      <circle class="dot" cx="439.7" cy="225" r="5" />
      <circle class="dot" cx="425" cy="170" r="5" />
      <circle class="dot" cx="464.3" cy="85.7" r="5" />
      <circle class="dot" cx="515.9" cy="61.7" r="5" />
      <circle class="n-info" cx="572.6" cy="66.6" r="9" />
      <circle class="n-info" cx="638.4" cy="207.6" r="9" />
      <circle class="n-accent" cx="581.5" cy="269.7" r="9" />
      <circle class="n-info" cx="497.4" cy="273.4" r="9" />
      <circle class="n-info" cx="431.6" cy="132.4" r="9" />
      <text class="t-xs t-b" x="581.5" y="42.2">p0</text>
      <text class="t-xs t-b" x="662.8" y="216.5">p1</text>
      <text class="t-xs t-b t-accent" x="592.5" y="293.3">p4</text>
      <text class="t-xs t-b" x="488.5" y="297.8">p2</text>
      <text class="t-xs t-b" x="407.2" y="123.5">p3</text>
      <text class="t-xs t-accent" x="535" y="164">yalnızca vurgulu yay</text>
      <text class="t-xs t-accent" x="535" y="180">el değiştirir</text>

      <text class="t-xs t-muted" x="360" y="326">10 belgeden 2'si taşındı; kalan 8'i aynı parçada</text>
    </svg>
  </DiagramFrame>
</template>
