<template>
  <DiagramFrame caption="Google'ın Gemini raporlarında ve model kartlarında mimari hakkında yazanlar. Her belge modelin türünü (kod çözücü Transformer ya da seyrek MoE) ve bağlam uzunluğunu söyler, ama Nano modelleri dışında hiçbir sürüm için parametre sayısı ya da uzman sayısı vermez.">
    <svg viewBox="0 0 720 150" role="img" aria-labelledby="lml10-title lml10-desc">
      <title id="lml10-title">Gemini belgelerinde mimari hakkında açıklananlar</title>
      <desc id="lml10-desc">Soldan sağa üç kutu. Gemini 1.0, Aralık 2023 raporu: kod çözücü Transformer, 32K bağlam ve çok sorgulu dikkat, Nano modelleri 1,8 ve 3,25 milyar parametre. Gemini 1.5, Mart 2024 raporu: 1.5 Pro seyrek MoE, 10 milyon token'a kadar test, uzman sayısı verilmedi. Gemini 4 Argon, Ekim 2026 model kartı: seyrek MoE Transformer, 1M girdi artı çıktı, parametre verilmedi.</desc>
      <defs>
        <marker id="lml10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="20" y="20" width="212" height="112" rx="6" />
      <text class="t-sm t-b" x="126" y="40">Gemini 1.0</text>
      <text class="t-xs t-muted" x="126" y="58">rapor: Aralık 2023</text>
      <text class="t-xs" x="126" y="80">kod çözücü Transformer</text>
      <text class="t-xs" x="126" y="97">32K bağlam, MQA</text>
      <text class="t-xs" x="126" y="114">Nano: 1,8B ve 3,25B</text>
      <path class="l" d="M232 76 H252" marker-end="url(#lml10-ah)" />

      <rect class="n-info" x="256" y="20" width="212" height="112" rx="6" />
      <text class="t-sm t-b t-on-info" x="362" y="40">Gemini 1.5</text>
      <text class="t-xs t-on-info" x="362" y="58">rapor: Mart 2024</text>
      <text class="t-xs t-on-info" x="362" y="80">1.5 Pro: seyrek MoE</text>
      <text class="t-xs t-on-info" x="362" y="97">10M token'a kadar test</text>
      <text class="t-xs t-on-info" x="362" y="114">uzman sayısı verilmedi</text>
      <path class="l" d="M468 76 H488" marker-end="url(#lml10-ah)" />

      <rect class="n-info" x="492" y="20" width="212" height="112" rx="6" />
      <text class="t-sm t-b t-on-info" x="598" y="40">Gemini 4 Argon</text>
      <text class="t-xs t-on-info" x="598" y="58">model kartı: Ekim 2026</text>
      <text class="t-xs t-on-info" x="598" y="80">seyrek MoE Transformer</text>
      <text class="t-xs t-on-info" x="598" y="97">1M girdi + çıktı</text>
      <text class="t-xs t-on-info" x="598" y="114">parametre verilmedi</text>

    </svg>
  </DiagramFrame>
</template>
