<template>
  <DiagramFrame caption="Llama 3.2 1B ve 3B bir telefonda: Meta'nın model kartındaki ölçümler (OnePlus 12, ExecuTorch, ARM işlemci). 4 bitlik SpinQuant sürümleri, BF16 sürümlerinin yarısından az yer tutar ve saniyede 2,6 kat daha fazla token üretir. Aynı telefonda 3B model, 1B modelden yaklaşık 2,5 kat yavaştır.">
    <svg viewBox="0 0 720 256" role="img" aria-labelledby="lmb14-title lmb14-desc">
      <title id="lmb14-title">Llama 3.2 1B ve 3B için dosya boyutu ve telefonda üretim hızı</title>
      <desc id="lmb14-desc">Solda dosya boyutu, megabayt: 1B BF16 2.358, 1B 4 bit 1.083, 3B BF16 6.129, 3B 4 bit 2.435. Sağda üretim hızı, saniyede token: 1B BF16 19,2, 1B 4 bit 50,2, 3B BF16 7,6, 3B 4 bit 19,7.</desc>

      <text class="t-sm t-b" x="280" y="36">Dosya boyutu (MB)</text>
      <text class="t-sm t-b" x="570" y="36">Üretim hızı (token/saniye)</text>
      <path class="l l-thin" d="M450 50 V190" />

      <text class="t-xs t-end" x="150" y="67">1B · BF16</text>
      <rect class="n" x="160" y="56" width="92.3" height="22" rx="3" />
      <text class="t-xs t-start" x="258" y="67">2.358</text>
      <rect class="n" x="470" y="56" width="76.4" height="22" rx="3" />
      <text class="t-xs t-start" x="552" y="67">19,2</text>

      <text class="t-xs t-b t-end" x="150" y="100">1B · 4 bit</text>
      <rect class="n-accent" x="160" y="89" width="42.4" height="22" rx="3" />
      <text class="t-xs t-start" x="208" y="100">1.083</text>
      <rect class="n-accent" x="470" y="89" width="199.8" height="22" rx="3" />
      <text class="t-xs t-start" x="676" y="100">50,2</text>

      <text class="t-xs t-end" x="150" y="133">3B · BF16</text>
      <rect class="n" x="160" y="122" width="240" height="22" rx="3" />
      <text class="t-xs t-start" x="406" y="133">6.129</text>
      <rect class="n" x="470" y="122" width="30.2" height="22" rx="3" />
      <text class="t-xs t-start" x="506" y="133">7,6</text>

      <text class="t-xs t-b t-end" x="150" y="166">3B · 4 bit</text>
      <rect class="n-accent" x="160" y="155" width="95.4" height="22" rx="3" />
      <text class="t-xs t-start" x="261" y="166">2.435</text>
      <rect class="n-accent" x="470" y="155" width="78.4" height="22" rx="3" />
      <text class="t-xs t-start" x="554" y="166">19,7</text>

      <rect class="n" x="160" y="206" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="180" y="212">BF16 (16 bit)</text>
      <rect class="n-accent" x="290" y="206" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="310" y="212">4 bit (SpinQuant)</text>
      <text class="t-xs t-muted" x="360" y="240">Kaynak: Llama 3.2 model kartı. Kısa çubuk küçük dosya, uzun çubuk hızlı üretim demektir.</text>
    </svg>
  </DiagramFrame>
</template>
