<template>
  <DiagramFrame caption="Bir ağırlığı saklamanın beş yolu, bit bit. Kayan noktalı biçimlerde bitler üçe ayrılır: işaret, üs (sayının büyüklüğü, yani aralık) ve kesir (hassasiyet). BF16, FP32 ile aynı 8 bitlik üssü kullanır, bu yüzden aynı aralığı kapsar ama daha az hassastır. INT8 ve INT4 tamsayıdır; gerçek değere bir ölçek çarpanıyla geri dönülür.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmb9-title lmb9-desc">
      <title id="lmb9-title">FP32, FP16, BF16, INT8 ve INT4 biçimlerinin bit düzeni</title>
      <desc id="lmb9-desc">Her satır bir biçim. FP32: 1 işaret, 8 üs, 23 kesir biti, 4 bayt. FP16: 1 işaret, 5 üs, 10 kesir biti, 2 bayt. BF16: 1 işaret, 8 üs, 7 kesir biti, 2 bayt. INT8: 8 bitlik tamsayı, 1 bayt. INT4: 4 bitlik tamsayı, yarım bayt.</desc>

      <text class="t-b t-end" x="66" y="30">FP32</text>
      <text class="t-xs t-muted t-end" x="66" y="46">4 bayt</text>
      <rect class="n-strong" x="80" y="20" width="20" height="34" rx="2" />
      <text class="t-xs" x="90" y="37">1</text>
      <rect class="n-accent" x="100" y="20" width="160" height="34" rx="2" />
      <text class="t-xs t-on-accent" x="180" y="37">üs: 8 bit</text>
      <rect class="n-info" x="260" y="20" width="460" height="34" rx="2" />
      <text class="t-xs t-on-info" x="490" y="37">kesir: 23 bit</text>

      <text class="t-b t-end" x="66" y="80">FP16</text>
      <text class="t-xs t-muted t-end" x="66" y="96">2 bayt</text>
      <rect class="n-strong" x="80" y="70" width="20" height="34" rx="2" />
      <text class="t-xs" x="90" y="87">1</text>
      <rect class="n-accent" x="100" y="70" width="100" height="34" rx="2" />
      <text class="t-xs t-on-accent" x="150" y="87">üs: 5 bit</text>
      <rect class="n-info" x="200" y="70" width="200" height="34" rx="2" />
      <text class="t-xs t-on-info" x="300" y="87">kesir: 10 bit</text>

      <text class="t-b t-end" x="66" y="130">BF16</text>
      <text class="t-xs t-muted t-end" x="66" y="146">2 bayt</text>
      <rect class="n-strong" x="80" y="120" width="20" height="34" rx="2" />
      <text class="t-xs" x="90" y="137">1</text>
      <rect class="n-accent" x="100" y="120" width="160" height="34" rx="2" />
      <text class="t-xs t-on-accent" x="180" y="137">üs: 8 bit</text>
      <rect class="n-info" x="260" y="120" width="140" height="34" rx="2" />
      <text class="t-xs t-on-info" x="330" y="137">kesir: 7 bit</text>
      <text class="t-xs t-muted t-start" x="412" y="137">FP32'nin ilk 16 biti</text>

      <text class="t-b t-end" x="66" y="180">INT8</text>
      <text class="t-xs t-muted t-end" x="66" y="196">1 bayt</text>
      <rect class="n-tip" x="80" y="170" width="160" height="34" rx="2" />
      <text class="t-xs t-on-tip" x="160" y="187">tamsayı: 8 bit</text>
      <text class="t-xs t-muted t-start" x="252" y="187">-128 ile 127 arası</text>

      <text class="t-b t-end" x="66" y="230">INT4</text>
      <text class="t-xs t-muted t-end" x="66" y="246">0,5 bayt</text>
      <rect class="n-tip" x="80" y="220" width="80" height="34" rx="2" />
      <text class="t-xs t-on-tip" x="120" y="237">4 bit</text>
      <text class="t-xs t-muted t-start" x="172" y="237">-8 ile 7 arası, yalnızca 16 farklı değer</text>

      <rect class="n-strong" x="80" y="276" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="100" y="282">işaret</text>
      <rect class="n-accent" x="160" y="276" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="180" y="282">üs (aralık)</text>
      <rect class="n-info" x="270" y="276" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="290" y="282">kesir (hassasiyet)</text>
      <rect class="n-tip" x="410" y="276" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="430" y="282">tamsayı</text>
      <text class="t-xs t-muted t-end" x="716" y="282">1 bit = 20 piksel</text>
    </svg>
  </DiagramFrame>
</template>
