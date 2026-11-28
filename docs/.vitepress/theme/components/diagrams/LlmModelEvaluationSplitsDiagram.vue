<template>
  <DiagramFrame caption="Eğitim, doğrulama ve test kümelerinin üç ayrı görevi. Model yalnızca eğitim kümesinden öğrenir. Doğrulama kümesi ayar ve kontrol noktası seçimi için sık sık kullanılır. Test kümesine en sonda, kararlar verildikten sonra bakılır. Üç küme birbirinden ayrı tutulmalıdır.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmq7-title lmq7-desc">
      <title id="lmq7-title">Eğitim, doğrulama ve test kümeleri</title>
      <desc id="lmq7-desc">Solda tüm veriyi gösteren kutu üç oka ayrılır: eğitim kümesi, doğrulama kümesi ve test kümesi. Her kümenin sağındaki kutu görevini yazar. Eğitim kümesiyle ağırlıklar güncellenir. Doğrulama kümesiyle ayarlar ve kontrol noktası seçilir, ağırlıklar bununla güncellenmez. Test kümesiyle en sonda bir kez ölçüm yapılır.</desc>
      <defs>
        <marker id="lmq7-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-strong" x="20" y="95" width="130" height="60" rx="6" />
      <text class="t-b" x="85" y="116">Tüm veri</text>
      <text class="t-xs t-muted" x="85" y="135">örtüşmesiz bölün</text>

      <path class="l" d="M150 112 C 165 112, 163 50, 176 50" marker-end="url(#lmq7-ah)" />
      <path class="l" d="M150 125 H176" marker-end="url(#lmq7-ah)" />
      <path class="l" d="M150 138 C 165 138, 163 200, 176 200" marker-end="url(#lmq7-ah)" />

      <rect class="n-accent" x="180" y="20" width="160" height="60" rx="6" />
      <text class="t-b t-on-accent" x="260" y="42">Eğitim kümesi</text>
      <text class="t-xs t-on-accent" x="260" y="61">verinin büyük kısmı</text>

      <rect class="n-info" x="180" y="95" width="160" height="60" rx="6" />
      <text class="t-b t-on-info" x="260" y="117">Doğrulama kümesi</text>
      <text class="t-xs t-on-info" x="260" y="136">ayrılmış küçük parça</text>

      <rect class="n-tip" x="180" y="170" width="160" height="60" rx="6" />
      <text class="t-b t-on-tip" x="260" y="192">Test kümesi</text>
      <text class="t-xs t-on-tip" x="260" y="211">kilitli tutulan parça</text>

      <path class="l" d="M340 50 H366" marker-end="url(#lmq7-ah)" />
      <path class="l" d="M340 125 H366" marker-end="url(#lmq7-ah)" />
      <path class="l" d="M340 200 H366" marker-end="url(#lmq7-ah)" />

      <rect class="n" x="370" y="20" width="330" height="60" rx="6" />
      <text class="t-sm t-b" x="535" y="42">Ağırlıklar bu veriyle güncellenir</text>
      <text class="t-xs t-muted" x="535" y="61">her eğitim adımında görülür</text>

      <rect class="n" x="370" y="95" width="330" height="60" rx="6" />
      <text class="t-sm t-b" x="535" y="117">Ayar ve kontrol noktası seçimi</text>
      <text class="t-xs t-muted" x="535" y="136">sık bakılır, ağırlıklar bununla güncellenmez</text>

      <rect class="n" x="370" y="170" width="330" height="60" rx="6" />
      <text class="t-sm t-b" x="535" y="192">Son ölçüm, en sonda bir kez</text>
      <text class="t-xs t-muted" x="535" y="211">sonuca bakarak geri dönüp ayar yapılmaz</text>
    </svg>
  </DiagramFrame>
</template>
