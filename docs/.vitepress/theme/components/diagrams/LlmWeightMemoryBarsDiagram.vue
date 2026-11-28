<template>
  <DiagramFrame caption="Llama 3.1 8B'nin 8.030.261.248 ağırlığı farklı biçimlerde ne kadar yer tutar? Hesap basittir: parametre sayısı çarpı ağırlık başına bayt. Kesikli çizgiler 16 GB ve 24 GB bellekli ekran kartlarını gösterir. Rakamlar yalnızca ağırlıklar içindir; çalışırken KV önbelleği ve ara sonuçlar için ek bellek gerekir.">
    <svg viewBox="0 0 720 282" role="img" aria-labelledby="lmb10-title lmb10-desc">
      <title id="lmb10-title">Llama 3.1 8B ağırlıklarının biçime göre bellek ihtiyacı</title>
      <desc id="lmb10-desc">Dört yatay çubuk: FP32 32,1 GB, BF16 16,1 GB, INT8 8,0 GB, INT4 4,0 GB. 16 GB ve 24 GB için iki kesikli dikey çizgi vardır. FP32 iki çizgiyi de aşar, BF16 16 GB çizgisini biraz aşar, INT8 ve INT4 rahatça sığar.</desc>

      <path class="l-warn l-dash" d="M369 40 V236" />
      <text class="t-xs t-warn" x="369" y="30">16 GB</text>
      <path class="l-warn l-dash" d="M493.4 40 V236" />
      <text class="t-xs t-warn" x="493" y="30">24 GB</text>

      <text class="t-b t-end" x="108" y="65">FP32</text>
      <rect class="n" x="120" y="50" width="499.5" height="30" rx="4" />
      <text class="t-xs t-start" x="627" y="65">32,1 GB</text>
      <text class="t-b t-end" x="108" y="115">BF16</text>
      <rect class="n-accent" x="120" y="100" width="249.8" height="30" rx="4" />
      <text class="t-xs t-start" x="378" y="115">16,1 GB</text>
      <text class="t-b t-end" x="108" y="165">INT8</text>
      <rect class="n-tip" x="120" y="150" width="124.9" height="30" rx="4" />
      <text class="t-xs t-start" x="253" y="165">8,0 GB</text>
      <text class="t-b t-end" x="108" y="215">INT4</text>
      <rect class="n-tip" x="120" y="200" width="62.5" height="30" rx="4" />
      <text class="t-xs t-start" x="191" y="215">4,0 GB</text>

      <path class="l-axis" d="M120 240 H680" />
      <text class="t-xs t-muted" x="120" y="254">0</text>
      <text class="t-xs t-muted" x="275.6" y="254">10</text>
      <text class="t-xs t-muted" x="431.2" y="254">20</text>
      <text class="t-xs t-muted" x="586.8" y="254">30 GB</text>
      <text class="t-xs t-muted" x="400" y="274">Yalnızca ağırlıklar: KV önbelleği ve çalışma alanı bunun üstüne eklenir.</text>
    </svg>
  </DiagramFrame>
</template>
