<template>
  <DiagramFrame caption="Bazı modellerin ön eğitimde gördüğü token sayısı (doğrusal ölçek). 2020'deki GPT-3 ile 2025'teki Qwen3 arasında yaklaşık 120 kat fark var. Sayılar modellerin teknik raporlarından alınmıştır; farklı modeller farklı token'layıcılar kullandığı için karşılaştırma yaklaşıktır.">
    <svg viewBox="0 0 720 380" role="img" aria-labelledby="lmd1-title lmd1-desc">
      <title id="lmd1-title">Ön eğitimde görülen token sayısının yıllara göre büyümesi</title>
      <desc id="lmd1-desc">Yatay çubuk grafik. GPT-3 300 milyar, Chinchilla 1,4 trilyon, LLaMA 65B 1,4 trilyon, Llama 2 2 trilyon, DeepSeek-V3 14,8 trilyon, Llama 3.1 405B 15,6 trilyon, Qwen2.5 18 trilyon ve Qwen3 36 trilyon token ile eğitilmiştir.</desc>

      <path class="l-axis" d="M200 32 V324" />
      <path class="l-axis" d="M200 324 H640" />
      <path class="l" d="M316.7 324 V330 M433.3 324 V330 M550 324 V330" />

      <text class="t-sm t-end" x="190" y="52">GPT-3 (2020)</text>
      <rect class="n-accent" x="200" y="40" width="3.5" height="24" rx="2" />
      <text class="t-xs t-start" x="211.5" y="52">300 milyar</text>

      <text class="t-sm t-end" x="190" y="88">Chinchilla (2022)</text>
      <rect class="n-accent" x="200" y="76" width="16.3" height="24" rx="3" />
      <text class="t-xs t-start" x="224.3" y="88">1,4 trilyon</text>

      <text class="t-sm t-end" x="190" y="124">LLaMA 65B (2023)</text>
      <rect class="n-accent" x="200" y="112" width="16.3" height="24" rx="3" />
      <text class="t-xs t-start" x="224.3" y="124">1,4 trilyon</text>

      <text class="t-sm t-end" x="190" y="160">Llama 2 (2023)</text>
      <rect class="n-accent" x="200" y="148" width="23.3" height="24" rx="3" />
      <text class="t-xs t-start" x="231.3" y="160">2 trilyon</text>

      <text class="t-sm t-end" x="190" y="196">DeepSeek-V3 (2024)</text>
      <rect class="n-accent" x="200" y="184" width="172.7" height="24" rx="3" />
      <text class="t-xs t-start" x="380.7" y="196">14,8 trilyon</text>

      <text class="t-sm t-end" x="190" y="232">Llama 3.1 405B (2024)</text>
      <rect class="n-accent" x="200" y="220" width="182" height="24" rx="3" />
      <text class="t-xs t-start" x="390" y="232">15,6 trilyon</text>

      <text class="t-sm t-end" x="190" y="268">Qwen2.5 (2024)</text>
      <rect class="n-accent" x="200" y="256" width="210" height="24" rx="3" />
      <text class="t-xs t-start" x="418" y="268">18 trilyon</text>

      <text class="t-sm t-end" x="190" y="304">Qwen3 (2025)</text>
      <rect class="n-accent" x="200" y="292" width="420" height="24" rx="3" />
      <text class="t-xs t-start" x="628" y="304">36 trilyon</text>

      <text class="t-xs t-muted" x="200" y="340">0</text>
      <text class="t-xs t-muted" x="316.7" y="340">10T</text>
      <text class="t-xs t-muted" x="433.3" y="340">20T</text>
      <text class="t-xs t-muted" x="550" y="340">30T</text>
      <text class="t-sm t-muted" x="410" y="364">ön eğitimde görülen token sayısı (T = trilyon)</text>
    </svg>
  </DiagramFrame>
</template>
