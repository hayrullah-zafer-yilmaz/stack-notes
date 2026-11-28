<template>
  <DiagramFrame caption="Sayfadaki oyuncak simülasyonun sonucu: aynı soruyu birden çok kez çözdürüp en sık cevabı seçmek, test anında daha çok hesaplama harcamanın en basit yoludur. Doğruluk önce hızla artar, sonra bir tavana yaklaşır; token maliyeti ise deneme sayısıyla doğrusal büyür. Sayılar gerçek bir modele ait değildir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lma11-title lma11-desc">
      <title id="lma11-title">Deneme sayısına göre çoğunluk oyu doğruluğu</title>
      <desc id="lma11-desc">Dört dikey çubuk. 1 denemede yüzde 48,1, 5 denemede yüzde 59,7, 15 denemede yüzde 69,2, 45 denemede yüzde 70,5. Yüzde 71,8 hizasında kesikli bir tavan çizgisi. Her çubuğun altında soru başına token maliyeti: 500, 2.500, 7.500 ve 22.500.</desc>

      <path class="l-axis" d="M100 40 V240 H660" />
      <text class="t-xs t-muted t-end" x="92" y="240">%0</text>
      <text class="t-xs t-muted t-end" x="92" y="140">%50</text>
      <text class="t-xs t-muted t-end" x="92" y="40">%100</text>
      <path class="l l-thin l-dash" d="M100 140 H660" />

      <path class="l-danger l-dash" d="M100 96 H660" />
      <text class="t-xs t-danger t-end" x="660" y="86">tavan ≈ %71,8</text>

      <rect class="n-accent" x="130" y="144" width="90" height="96" rx="3" />
      <text class="t-sm t-b t-on-accent" x="175" y="160">%48,1</text>
      <rect class="n-accent" x="260" y="121" width="90" height="119" rx="3" />
      <text class="t-sm t-b t-on-accent" x="305" y="137">%59,7</text>
      <rect class="n-accent" x="390" y="102" width="90" height="138" rx="3" />
      <text class="t-sm t-b t-on-accent" x="435" y="118">%69,2</text>
      <rect class="n-accent" x="520" y="99" width="90" height="141" rx="3" />
      <text class="t-sm t-b t-on-accent" x="565" y="115">%70,5</text>

      <text class="t-sm t-b" x="175" y="258">1 deneme</text>
      <text class="t-xs t-muted" x="175" y="276">~500 token</text>
      <text class="t-sm t-b" x="305" y="258">5 deneme</text>
      <text class="t-xs t-muted" x="305" y="276">~2.500 token</text>
      <text class="t-sm t-b" x="435" y="258">15 deneme</text>
      <text class="t-xs t-muted" x="435" y="276">~7.500 token</text>
      <text class="t-sm t-b" x="565" y="258">45 deneme</text>
      <text class="t-xs t-muted" x="565" y="276">~22.500 token</text>

      <text class="t-xs t-muted" x="380" y="18">doğruluk (1.000 oyuncak problem)</text>
    </svg>
  </DiagramFrame>
</template>
