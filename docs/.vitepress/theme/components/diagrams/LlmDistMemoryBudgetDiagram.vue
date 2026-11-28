<template>
  <DiagramFrame caption="70B parametreli bir modelin karma hassasiyetli Adam ile eğitimi, aktivasyonlar hiç sayılmadan yaklaşık 1120 GB bellek ister. Tek bir H100 GPU'nun 80 GB belleği bunun yalnızca 1/14'ü kadardır. Sayılar parametre başına 2 + 2 + 4 + 4 + 4 = 16 bayt hesabından gelir.">
    <svg viewBox="0 0 720 310" role="img" aria-labelledby="lmo2-title lmo2-desc">
      <title id="lmo2-title">70B modelin eğitim belleği ile tek GPU belleğinin karşılaştırması</title>
      <desc id="lmo2-desc">Yatay çubuklar: ağırlıklar 140 GB, gradyanlar 140 GB, FP32 ana kopya 280 GB, Adam momentum 280 GB, Adam varyans 280 GB, toplam 1120 GB. En altta bir H100 GPU'nun belleği 80 GB. Kırmızı kesikli çizgi 80 GB sınırını gösterir.</desc>

      <text class="t-sm t-end" x="230" y="51">ağırlıklar (BF16)</text>
      <rect class="n-accent" x="240" y="40" width="50.4" height="22" rx="3" />
      <text class="t-sm t-b t-start" x="298.4" y="51">140 GB</text>
      <text class="t-sm t-end" x="230" y="85">gradyanlar (BF16)</text>
      <rect class="n-info" x="240" y="74" width="50.4" height="22" rx="3" />
      <text class="t-sm t-b t-start" x="298.4" y="85">140 GB</text>
      <text class="t-sm t-end" x="230" y="119">ana kopya (FP32)</text>
      <rect class="n-warn" x="240" y="108" width="100.8" height="22" rx="3" />
      <text class="t-sm t-b t-start" x="348.8" y="119">280 GB</text>
      <text class="t-sm t-end" x="230" y="153">Adam momentum (FP32)</text>
      <rect class="n-warn" x="240" y="142" width="100.8" height="22" rx="3" />
      <text class="t-sm t-b t-start" x="348.8" y="153">280 GB</text>
      <text class="t-sm t-end" x="230" y="187">Adam varyans (FP32)</text>
      <rect class="n-warn" x="240" y="176" width="100.8" height="22" rx="3" />
      <text class="t-sm t-b t-start" x="348.8" y="187">280 GB</text>
      <path class="l l-thin" d="M240 204 H643.2" />
      <text class="t-sm t-end t-b" x="230" y="221">toplam</text>
      <rect class="n-strong" x="240" y="210" width="403.2" height="22" rx="3" />
      <text class="t-sm t-b t-start" x="651.2" y="221">1120 GB</text>
      <text class="t-sm t-end" x="230" y="255">bir H100 GPU'nun belleği</text>
      <rect class="n-tip" x="240" y="244" width="28.8" height="22" rx="3" />
      <text class="t-sm t-b t-start" x="276.8" y="255">80 GB</text>

      <path class="l-danger l-dash" d="M268.8 30 V270" />
      <text class="t-xs t-danger t-start" x="274.8" y="22">80 GB: tek GPU'nun sınırı</text>
      <text class="t-xs t-muted" x="360" y="292">70 milyar parametre × 16 bayt. Aktivasyonlar dahil değil; onlar batch ve bağlam uzunluğuyla büyür.</text>
    </svg>
  </DiagramFrame>
</template>
