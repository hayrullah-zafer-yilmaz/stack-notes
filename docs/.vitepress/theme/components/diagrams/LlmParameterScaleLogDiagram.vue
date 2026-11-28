<template>
  <DiagramFrame caption="Açık ağırlıklı bazı modellerin toplam parametre sayısı, logaritmik ölçekte. Eksendeki her çizgi bir öncekinin 10 katıdır; düz bir ölçekte en küçük model görünmezdi. Mavi çubuklar uzman karışımı (MoE) modelleridir: her token'da parametrelerin yalnızca bir kısmı (etkin parametreler) çalışır. Sayılar Hugging Face model kartlarından ve teknik raporlardan alındı. Kapalı modellerin parametre sayısı çoğunlukla açıklanmaz.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmb8-title lmb8-desc">
      <title id="lmb8-title">Dil modellerinin parametre sayıları, logaritmik ölçek</title>
      <desc id="lmb8-desc">Yatay çubuklar: SmolLM2-135M 135 milyon, Llama 3.2 1B 1,24 milyar, Phi-3-mini 3,82 milyar, Llama 3.1 8B 8,03 milyar, Qwen3.8-27B 27,8 milyar, gpt-oss-120b 117 milyar (5,1 milyar etkin), DeepSeek-R1 671 milyar (37 milyar etkin), DeepSeek-V4-Pro 1,6 trilyon (49 milyar etkin).</desc>

      <path class="l-axis" d="M180 232 H680" />
      <path class="l l-thin" d="M180 232 V240" />
      <path class="l l-thin" d="M292 232 V240" />
      <path class="l l-thin" d="M404 232 V240" />
      <path class="l l-thin" d="M516 232 V240" />
      <path class="l l-thin" d="M628 232 V240" />
      <text class="t-xs t-muted" x="180" y="250">100 M</text>
      <text class="t-xs t-muted" x="292" y="250">1 B</text>
      <text class="t-xs t-muted" x="404" y="250">10 B</text>
      <text class="t-xs t-muted" x="516" y="250">100 B</text>
      <text class="t-xs t-muted" x="628" y="250">1 T</text>

      <text class="t-xs t-end" x="170" y="32">SmolLM2-135M</text>
      <rect class="n-accent" x="180" y="24" width="14.6" height="16" rx="3" />
      <text class="t-xs t-start" x="202" y="32">135 M</text>
      <text class="t-xs t-end" x="170" y="58">Llama 3.2 1B</text>
      <rect class="n-accent" x="180" y="50" width="122.5" height="16" rx="3" />
      <text class="t-xs t-start" x="310" y="58">1,24 B</text>
      <text class="t-xs t-end" x="170" y="84">Phi-3-mini</text>
      <rect class="n-accent" x="180" y="76" width="177.2" height="16" rx="3" />
      <text class="t-xs t-start" x="365" y="84">3,82 B</text>
      <text class="t-xs t-end" x="170" y="110">Llama 3.1 8B</text>
      <rect class="n-accent" x="180" y="102" width="213.3" height="16" rx="3" />
      <text class="t-xs t-start" x="401" y="110">8,03 B</text>
      <text class="t-xs t-end" x="170" y="136">Qwen3.8-27B</text>
      <rect class="n-accent" x="180" y="128" width="273.7" height="16" rx="3" />
      <text class="t-xs t-start" x="461" y="136">27,8 B</text>
      <text class="t-xs t-end" x="170" y="162">gpt-oss-120b</text>
      <rect class="n-info" x="180" y="154" width="343.6" height="16" rx="3" />
      <text class="t-xs t-start" x="531" y="162">117 B (5,1 B etkin)</text>
      <text class="t-xs t-end" x="170" y="188">DeepSeek-R1</text>
      <rect class="n-info" x="180" y="180" width="428.4" height="16" rx="3" />
      <text class="t-xs t-on-info t-end" x="600" y="188">671 B (37 B etkin)</text>
      <text class="t-xs t-end" x="170" y="214">DeepSeek-V4-Pro</text>
      <rect class="n-info" x="180" y="206" width="486.9" height="16" rx="3" />
      <text class="t-xs t-on-info t-end" x="659" y="214">1,6 T (49 B etkin)</text>

      <rect class="n-accent" x="180" y="270" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="200" y="276">yoğun model</text>
      <rect class="n-info" x="300" y="270" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="320" y="276">uzman karışımı (MoE)</text>
      <text class="t-xs t-muted t-start" x="470" y="276">M = milyon, B = milyar, T = trilyon</text>
    </svg>
  </DiagramFrame>
</template>
