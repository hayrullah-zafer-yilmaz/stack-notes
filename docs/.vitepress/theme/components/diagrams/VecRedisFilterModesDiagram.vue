<template>
  <DiagramFrame caption="Redis'in filtreli KNN için iki stratejisi. Gruplar modunda HNSW indeksinden en yakın komşular küçük gruplar halinde çekilir ve filtreye uyanlar tutulur; filtre geniş olduğunda birkaç grup yeter. Anlık kaba kuvvet modunda önce filtreye uyan belgeler bulunur, sonra her birinin uzaklığı hesaplanır; filtre seçici olduğunda ucuzdur ve sonuç kesindir. Redis sezgilerle birini seçer; HYBRID_POLICY ile elle de seçilebilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcj8-title vcj8-desc">
      <title id="vcj8-title">Redis'te filtreli KNN: gruplar modu ve anlık kaba kuvvet</title>
      <desc id="vcj8-desc">Solda BATCHES sütunu: HNSW'den sıradaki grubu çek, filtreye uyanları tut, k doldu mu diye sor; dolmadıysa geri dönüp sonraki grubu çek. Altında "geniş filtrede ucuz" notu. Sağda ADHOC_BF sütunu: filtreye uyan belgeleri bul, her birinin uzaklığını hesapla, en iyi k'yı seç. Altında "seçici filtrede ucuz, sonuç kesin" notu.</desc>
      <defs>
        <marker id="vcj8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcj8-ahw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-warn" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b t-mono" x="180" y="26">BATCHES</text>
      <rect class="n-accent" x="60" y="42" width="240" height="44" rx="5" />
      <text class="t-sm t-on-accent" x="180" y="69">HNSW'den sıradaki grubu çek</text>
      <path class="l" d="M180 86 V102" marker-end="url(#vcj8-ah)" />
      <rect class="n-accent" x="60" y="106" width="240" height="44" rx="5" />
      <text class="t-sm t-on-accent" x="180" y="133">filtreye uyanları tut</text>
      <path class="l" d="M180 150 V166" marker-end="url(#vcj8-ah)" />
      <rect class="n-strong" x="60" y="170" width="240" height="44" rx="5" />
      <text class="t-sm" x="180" y="197">k sonuç doldu mu?</text>
      <path class="l-dash l-warn" d="M60 192 H36 V64 H56" marker-end="url(#vcj8-ahw)" />
      <text class="t-xs t-warn t-start" x="8" y="236">hayır: sonraki grup</text>
      <text class="t-sm t-tip" x="180" y="262">geniş filtrede ucuz</text>
      <text class="t-xs t-muted" x="180" y="284">simülasyon: spor 10 vektör, nadir 220 vektör</text>

      <path class="n-ghost" d="M360 16 V290" />

      <text class="t-b t-mono" x="540" y="26">ADHOC_BF</text>
      <rect class="n-info" x="420" y="42" width="240" height="44" rx="5" />
      <text class="t-sm t-on-info" x="540" y="69">filtreye uyan belgeleri bul</text>
      <path class="l" d="M540 86 V102" marker-end="url(#vcj8-ah)" />
      <rect class="n-info" x="420" y="106" width="240" height="44" rx="5" />
      <text class="t-sm t-on-info" x="540" y="133">her birinin uzaklığını hesapla</text>
      <path class="l" d="M540 150 V166" marker-end="url(#vcj8-ah)" />
      <rect class="n-strong" x="420" y="170" width="240" height="44" rx="5" />
      <text class="t-sm" x="540" y="197">en iyi k (kesin sonuç)</text>
      <text class="t-sm t-tip" x="540" y="262">seçici filtrede ucuz</text>
      <text class="t-xs t-muted" x="540" y="284">simülasyon: spor 495 vektör, nadir 26 vektör</text>
    </svg>
  </DiagramFrame>
</template>
