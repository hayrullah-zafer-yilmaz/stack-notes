<template>
  <DiagramFrame caption="rrf retriever iki çocuk retriever'ın listelerini birleştirir. Her belge, göründüğü her listedeki sırası için 1 / (60 + sıra) puan alır ve puanlar toplanır. d3 iki listede de üstlerde olduğu için birinci olur. d1 iki listede de dördüncüdür ama iki kez puan aldığı için, tek listede birinci olan d2'yi geçer.">
    <svg viewBox="0 0 720 260" role="img" aria-labelledby="vcj4-title vcj4-desc">
      <title id="vcj4-title">Elasticsearch'te RRF ile hibrit arama</title>
      <desc id="vcj4-desc">Solda iki sıralı liste: BM25 listesi d3, d7, d4, d1, d9; kNN listesi d2, d3, d5, d1, d8. d3 ve d1 her iki listede vurgulu. Ortada rrf kutusu, formülü 1 / (60 + sıra) toplamı. Sağda birleşik liste: d3 0.0325, d1 0.0312, d2 0.0164, d7 0.0161.</desc>
      <defs>
        <marker id="vcj4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="95" y="42">standard (BM25)</text>
      <rect class="n-accent" x="20" y="56" width="150" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="30" y="73">1.</text>
      <text class="t-sm t-mono t-on-accent" x="100" y="74">d3</text>
      <rect class="n" x="20" y="90" width="150" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="30" y="107">2.</text>
      <text class="t-sm t-mono" x="100" y="108">d7</text>
      <rect class="n" x="20" y="124" width="150" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="30" y="141">3.</text>
      <text class="t-sm t-mono" x="100" y="142">d4</text>
      <rect class="n-info" x="20" y="158" width="150" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="30" y="175">4.</text>
      <text class="t-sm t-mono t-on-info" x="100" y="176">d1</text>
      <rect class="n" x="20" y="192" width="150" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="30" y="209">5.</text>
      <text class="t-sm t-mono" x="100" y="210">d9</text>
      <text class="t-sm t-b" x="265" y="42">knn</text>
      <rect class="n" x="190" y="56" width="150" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="200" y="73">1.</text>
      <text class="t-sm t-mono" x="270" y="74">d2</text>
      <rect class="n-accent" x="190" y="90" width="150" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="200" y="107">2.</text>
      <text class="t-sm t-mono t-on-accent" x="270" y="108">d3</text>
      <rect class="n" x="190" y="124" width="150" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="200" y="141">3.</text>
      <text class="t-sm t-mono" x="270" y="142">d5</text>
      <rect class="n-info" x="190" y="158" width="150" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="200" y="175">4.</text>
      <text class="t-sm t-mono t-on-info" x="270" y="176">d1</text>
      <rect class="n" x="190" y="192" width="150" height="26" rx="4" />
      <text class="t-xs t-muted t-start" x="200" y="209">5.</text>
      <text class="t-sm t-mono" x="270" y="210">d8</text>
      <rect class="n-accent" x="560" y="73" width="140" height="26" rx="4" />
      <text class="t-sm t-mono t-start t-on-accent" x="574" y="91">d3</text>
      <text class="t-sm t-mono t-end t-on-accent" x="688" y="91">0.0325</text>
      <rect class="n-info" x="560" y="107" width="140" height="26" rx="4" />
      <text class="t-sm t-mono t-start t-on-info" x="574" y="125">d1</text>
      <text class="t-sm t-mono t-end t-on-info" x="688" y="125">0.0312</text>
      <rect class="n" x="560" y="141" width="140" height="26" rx="4" />
      <text class="t-sm t-mono t-start" x="574" y="159">d2</text>
      <text class="t-sm t-mono t-end" x="688" y="159">0.0164</text>
      <rect class="n" x="560" y="175" width="140" height="26" rx="4" />
      <text class="t-sm t-mono t-start" x="574" y="193">d7</text>
      <text class="t-sm t-mono t-end" x="688" y="193">0.0161</text>

      <path class="l" d="M340 140 H376" marker-end="url(#vcj4-ah)" />
      <rect class="n-strong" x="380" y="96" width="150" height="88" rx="6" />
      <text class="t-b" x="455" y="122">rrf</text>
      <text class="t-sm t-mono" x="455" y="146">Σ 1 / (60 + sıra)</text>
      <text class="t-xs t-muted" x="455" y="168">rank_window_size: 10</text>
      <path class="l" d="M530 140 H556" marker-end="url(#vcj4-ah)" />
      <text class="t-sm t-b" x="630" y="60">birleşik liste</text>
      <text class="t-xs t-muted" x="455" y="230">puanlar değil sıralar birleştirilir</text>
    </svg>
  </DiagramFrame>
</template>
