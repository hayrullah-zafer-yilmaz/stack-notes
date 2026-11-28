<template>
  <DiagramFrame caption="Parametre başına düşen eğitim token'ı (logaritmik ölçek: her çizgi bir öncekinin 10 katı). 2020–2021 modelleri parametre başına 1–2 token gördü. Chinchilla (2022) yaklaşık 20 token'ı hesap açısından en verimli oran olarak önerdi. Llama 3 8B ise bu oranın 90 katından fazlasıyla eğitildi.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="lmd2-title lmd2-desc">
      <title id="lmd2-title">Modellere göre parametre başına eğitim token'ı</title>
      <desc id="lmd2-desc">Logaritmik yatay çubuk grafik. Gopher 280B 1,1; GPT-3 175B 1,7; Chinchilla 70B 20; Llama 3.1 405B 38,5; LLaMA 7B 143; Llama 2 7B 286; Llama 3 8B 1875 token/parametre. Chinchilla'nın 20 değerinde kesikli bir dikey çizgi vardır.</desc>

      <path class="l-axis" d="M180 34 V288" />
      <path class="l l-thin l-dash" d="M290 34 V288" />
      <path class="l l-thin l-dash" d="M400 34 V288" />
      <path class="l l-thin l-dash" d="M510 34 V288" />
      <path class="l l-thin l-dash" d="M620 34 V288" />

      <text class="t-sm t-end" x="170" y="52">Gopher 280B</text>
      <rect class="n-accent" x="180" y="40" width="3.3" height="24" rx="1" />
      <text class="t-xs t-start" x="191.3" y="52">1,1</text>

      <text class="t-sm t-end" x="170" y="88">GPT-3 175B</text>
      <rect class="n-accent" x="180" y="76" width="25.7" height="24" rx="3" />
      <text class="t-xs t-start" x="213.7" y="88">1,7</text>

      <text class="t-sm t-end" x="170" y="124">Chinchilla 70B</text>
      <rect class="n-tip" x="180" y="112" width="143.1" height="24" rx="3" />
      <text class="t-xs t-start" x="331.1" y="124">20</text>

      <text class="t-sm t-end" x="170" y="160">Llama 3.1 405B</text>
      <rect class="n-accent" x="180" y="148" width="174.4" height="24" rx="3" />
      <text class="t-xs t-start" x="362.4" y="160">38,5</text>

      <text class="t-sm t-end" x="170" y="196">LLaMA 7B</text>
      <rect class="n-accent" x="180" y="184" width="237" height="24" rx="3" />
      <text class="t-xs t-start" x="425" y="196">143</text>

      <text class="t-sm t-end" x="170" y="232">Llama 2 7B</text>
      <rect class="n-accent" x="180" y="220" width="270.2" height="24" rx="3" />
      <text class="t-xs t-start" x="458.2" y="232">286</text>

      <text class="t-sm t-end" x="170" y="268">Llama 3 8B</text>
      <rect class="n-accent" x="180" y="256" width="360" height="24" rx="3" />
      <text class="t-xs t-start" x="548" y="268">1875</text>

      <path class="l-tip l-dash" d="M323.1 30 V288" />
      <text class="t-xs t-b t-tip" x="323.1" y="20">Chinchilla kuralı ≈ 20</text>

      <text class="t-xs t-muted" x="180" y="302">1</text>
      <text class="t-xs t-muted" x="290" y="302">10</text>
      <text class="t-xs t-muted" x="400" y="302">100</text>
      <text class="t-xs t-muted" x="510" y="302">1000</text>
      <text class="t-xs t-muted" x="620" y="302">10000</text>
      <text class="t-sm t-muted" x="400" y="326">parametre başına eğitim token'ı (logaritmik ölçek)</text>
    </svg>
  </DiagramFrame>
</template>
