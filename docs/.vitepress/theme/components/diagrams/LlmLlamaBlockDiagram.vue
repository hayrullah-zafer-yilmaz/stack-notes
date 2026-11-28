<template>
  <DiagramFrame caption="Bir LLaMA katmanı. Girdi önce RMSNorm ile ölçeklenir (ön normalizasyon), sonra dikkat alt katmanına girer; dikkat, konumu RoPE ile döndürerek kullanır ve Llama 3'te 8 KV başlığını paylaşır (GQA). Sonuç, artık bağlantıyla girdiye eklenir. Aynı düzen SwiGLU ileri besleme alt katmanı için tekrarlanır. Bu blok Llama 3 8B'de 32, 70B'de 80 kez üst üste konur.">
    <svg viewBox="0 0 720 410" role="img" aria-labelledby="lmk1-title lmk1-desc">
      <title id="lmk1-title">LLaMA kod çözücü katmanının yapısı</title>
      <desc id="lmk1-desc">Solda yukarıdan aşağı akan bir blok: girdi gömme vektörleri, RMSNorm, GQA ve RoPE kullanan dikkat, toplama düğümü, ikinci RMSNorm, SwiGLU ileri besleme ve ikinci toplama düğümü. Soldaki iki çizgi artık bağlantılarıdır. Sağda üç açıklama kutusu her parçanın klasik Transformer'dan farkını anlatır.</desc>
      <defs>
        <marker id="lmk1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="50" y="20" width="240" height="40" rx="6" />
      <text class="t-b" x="170" y="40">Girdi: gömme vektörleri</text>

      <path class="l" d="M170 60 V80" marker-end="url(#lmk1-ah)" />
      <rect class="n-info" x="50" y="84" width="240" height="36" rx="6" />
      <text class="t-b t-on-info" x="170" y="102">RMSNorm</text>

      <path class="l" d="M170 120 V132" marker-end="url(#lmk1-ah)" />
      <rect class="n-accent" x="50" y="136" width="240" height="48" rx="6" />
      <text class="t-b t-on-accent" x="170" y="154">Dikkat: GQA + RoPE</text>
      <text class="t-xs t-on-accent" x="170" y="172">32 sorgu, 8 KV başlığı (8B)</text>

      <path class="l" d="M170 184 V193" marker-end="url(#lmk1-ah)" />
      <circle class="n-plain" cx="170" cy="206" r="12" />
      <text class="t-b" x="170" y="206">+</text>

      <path class="l" d="M170 70 H26 V206 H154" marker-end="url(#lmk1-ah)" />

      <path class="l" d="M170 218 V242" marker-end="url(#lmk1-ah)" />
      <rect class="n-info" x="50" y="246" width="240" height="36" rx="6" />
      <text class="t-b t-on-info" x="170" y="264">RMSNorm</text>

      <path class="l" d="M170 282 V294" marker-end="url(#lmk1-ah)" />
      <rect class="n-accent" x="50" y="298" width="240" height="40" rx="6" />
      <text class="t-b t-on-accent" x="170" y="318">SwiGLU ileri besleme</text>

      <path class="l" d="M170 338 V347" marker-end="url(#lmk1-ah)" />
      <circle class="n-plain" cx="170" cy="360" r="12" />
      <text class="t-b" x="170" y="360">+</text>

      <path class="l" d="M170 230 H26 V360 H154" marker-end="url(#lmk1-ah)" />
      <text class="t-xs t-muted" x="16" y="140" transform="rotate(-90 16 140)">artık bağlantı</text>
      <text class="t-xs t-muted" x="16" y="296" transform="rotate(-90 16 296)">artık bağlantı</text>

      <path class="l" d="M170 372 V392" marker-end="url(#lmk1-ah)" />
      <text class="t-xs t-muted t-start" x="182" y="390">sonraki katmana</text>

      <path class="l l-thin l-dash" d="M290 102 H350" />
      <rect class="n-ghost" x="350" y="76" width="350" height="52" rx="6" />
      <text class="t-sm t-b" x="525" y="94">RMSNorm, ön normalizasyon</text>
      <text class="t-xs t-muted" x="525" y="113">Girdiyi ölçekler; ortalamayı çıkarmaz</text>

      <path class="l l-thin l-dash" d="M290 160 H350" />
      <rect class="n-ghost" x="350" y="134" width="350" height="62" rx="6" />
      <text class="t-sm t-b" x="525" y="152">RoPE ve gruplanmış sorgu dikkati</text>
      <text class="t-xs t-muted" x="525" y="170">Konum bilgisi vektörü döndürerek eklenir</text>
      <text class="t-xs t-muted" x="525" y="186">Sorgu başlıkları anahtar ve değerleri paylaşır</text>

      <path class="l l-thin l-dash" d="M290 318 H350" />
      <rect class="n-ghost" x="350" y="292" width="350" height="52" rx="6" />
      <text class="t-sm t-b" x="525" y="310">SwiGLU ileri besleme</text>
      <text class="t-xs t-muted" x="525" y="329">Kapılı aktivasyon, üç ağırlık matrisi</text>
    </svg>
  </DiagramFrame>
</template>
