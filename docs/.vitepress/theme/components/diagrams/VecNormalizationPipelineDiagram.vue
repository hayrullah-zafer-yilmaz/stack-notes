<template>
  <DiagramFrame caption="Normalleştirme iki yerde yapılır. Belgeler indekse eklenirken bir kez normalleştirilir ve birim vektörler olarak saklanır. Her sorgu ise arama anında normalleştirilir; bu yalnızca bir vektör için yapılan küçük bir iştir. Karşılaştırma artık kosinüs değil, düz bir nokta çarpımıdır ve sonuç kosinüsle aynıdır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="vcc15-title vcc15-desc">
      <title id="vcc15-title">Bir kez normalleştir, sonra yalnızca nokta çarpımı</title>
      <desc id="vcc15-desc">Üst satır, indeksleme anı: belgeler, gömme modeli, normalleştir, birim vektörlerden oluşan indeks. Alt satır, sorgu anı: sorgu, gömme modeli, normalleştir, nokta çarpımı ve en iyi k sonuç. İndeksten nokta çarpımı kutusuna bir ok iner.</desc>
      <defs>
        <marker id="vcc15-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="24">İndeksleme anında: her belge için bir kez</text>
      <rect class="n" x="20" y="40" width="120" height="56" rx="6" />
      <text class="t-sm" x="80" y="68">belgeler</text>
      <rect class="n" x="190" y="40" width="130" height="56" rx="6" />
      <text class="t-sm" x="255" y="68">gömme modeli</text>
      <rect class="n-accent" x="370" y="40" width="130" height="56" rx="6" />
      <text class="t-sm t-on-accent" x="435" y="68">normalleştir</text>
      <rect class="n-strong" x="550" y="40" width="150" height="56" rx="6" />
      <text class="t-sm t-b" x="625" y="61">indeks</text>
      <text class="t-xs t-muted" x="625" y="80">birim vektörler</text>
      <path class="l" d="M140 68 H186" marker-end="url(#vcc15-ah)" />
      <path class="l" d="M320 68 H366" marker-end="url(#vcc15-ah)" />
      <path class="l" d="M500 68 H546" marker-end="url(#vcc15-ah)" />

      <text class="t-sm t-b t-start" x="20" y="154">Sorgu anında: her sorgu için</text>
      <rect class="n" x="20" y="170" width="120" height="56" rx="6" />
      <text class="t-sm" x="80" y="198">sorgu</text>
      <rect class="n" x="190" y="170" width="130" height="56" rx="6" />
      <text class="t-sm" x="255" y="198">gömme modeli</text>
      <rect class="n-accent" x="370" y="170" width="130" height="56" rx="6" />
      <text class="t-sm t-on-accent" x="435" y="198">normalleştir</text>
      <rect class="n-tip" x="550" y="170" width="150" height="56" rx="6" />
      <text class="t-sm t-b t-on-tip" x="625" y="191">nokta çarpımı</text>
      <text class="t-xs t-on-tip" x="625" y="210">en iyi k sonuç</text>
      <path class="l" d="M140 198 H186" marker-end="url(#vcc15-ah)" />
      <path class="l" d="M320 198 H366" marker-end="url(#vcc15-ah)" />
      <path class="l" d="M500 198 H546" marker-end="url(#vcc15-ah)" />
      <path class="l l-dash" d="M625 96 V166" marker-end="url(#vcc15-ah)" />

      <text class="t-xs t-muted" x="360" y="256">İki satırda aynı gömme modeli ve aynı normalleştirme kullanılmalıdır.</text>
    </svg>
  </DiagramFrame>
</template>
