<template>
  <DiagramFrame caption="Llama 3 8B'nin yapılandırmasıyla (32 katman, 8 KV başlığı, başlık boyutu 128, BF16) tek bir sohbet için KV önbelleğinin boyu. Önbellek bağlam uzunluğuyla doğru orantılı büyür. 131.072 token'da tek bir sohbetin önbelleği, modelin bütün ağırlıklarından (yaklaşık 15 GiB) daha fazla yer tutar.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="lmc12-title lmc12-desc">
      <title id="lmc12-title">Bağlam uzunluğuna göre KV önbelleği belleği</title>
      <desc id="lmc12-desc">Dikey çubuk grafik. 4.096 token için 0,5 GiB, 8.192 için 1 GiB, 32.768 için 4 GiB, 131.072 için 16 GiB. Yaklaşık 15 GiB yüksekliğinde kesikli bir çizgi modelin BF16 ağırlıklarını gösterir.</desc>

      <path class="l-warn l-dash" d="M120 70 H700" />
      <text class="t-xs t-warn t-start" x="128" y="60">model ağırlıkları (8,03 milyar × 2 bayt ≈ 15 GiB)</text>

      <rect class="n-info" x="150" y="244" width="80" height="6" rx="3" />
      <text class="t-sm t-b" x="190" y="232">0,5 GiB</text>
      <text class="t-sm t-mono" x="190" y="266">4.096</text>
      <rect class="n-info" x="290" y="238" width="80" height="12" rx="3" />
      <text class="t-sm t-b" x="330" y="226">1 GiB</text>
      <text class="t-sm t-mono" x="330" y="266">8.192</text>
      <rect class="n-info" x="430" y="202" width="80" height="48" rx="3" />
      <text class="t-sm t-b" x="470" y="190">4 GiB</text>
      <text class="t-sm t-mono" x="470" y="266">32.768</text>
      <rect class="n-accent" x="570" y="58" width="80" height="192" rx="3" />
      <text class="t-sm t-b" x="610" y="46">16 GiB</text>
      <text class="t-sm t-mono" x="610" y="266">131.072</text>

      <path class="l-axis" d="M120 250 H700" />
      <text class="t-xs t-muted" x="410" y="284">bağlam uzunluğu (token) · bir sohbet, BF16</text>
    </svg>
  </DiagramFrame>
</template>
