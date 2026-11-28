<template>
  <DiagramFrame caption="Üç sorgunun ilk beş sonucu (solda) ve üç birleştirme yolunun ilk beşi (sağda). Tekil birleşim yalnızca ilk listeyi tekrarlar; iki varyantta geçen p7 dışarıda kalır. Ağırlıksız RRF, üç listede geçen p2 ile p4'ü ve p7'yi öne çıkarır ama kaymış varyantın birincisi p30'u da içeri alır. Asıl soruya iki kat ağırlık p30'u dışarıda bırakır. Listeler elle yazılmıştır.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r09h-title r09h-desc">
      <title id="r09h-title">Tekil birleşim, RRF ve ağırlıklı RRF karşılaştırması</title>
      <desc id="r09h-desc">Solda üç sütun: asıl soru p4, p9, p2, p11, p6; varyant 1 p2, p5, p4, p7, p13; kaymış varyant 2 p30, p2, p31, p4, p7. Sağda üç sonuç sütunu: tekil birleşim p4, p9, p2, p11, p6; eşit RRF p2, p4, p7, p30, p9; asıl soruya iki kat ağırlıklı RRF p4, p2, p9, p11, p7. Üç listede geçen parçalar, iki varyantta geçen p7 ve kaymış varyantın ilgisiz parçaları farklı renklerle gösterilir.</desc>
      <defs>
        <marker id="r09h-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>
      <text class="t-xs t-b" x="60" y="34">asıl soru</text>
      <rect class="n-accent" x="20" y="60" width="80" height="30" rx="4" />
      <text class="t-sm t-b t-on-accent" x="60" y="75">p4</text>
      <rect class="n" x="20" y="96" width="80" height="30" rx="4" />
      <text class="t-sm" x="60" y="111">p9</text>
      <rect class="n-accent" x="20" y="132" width="80" height="30" rx="4" />
      <text class="t-sm t-b t-on-accent" x="60" y="147">p2</text>
      <rect class="n" x="20" y="168" width="80" height="30" rx="4" />
      <text class="t-sm" x="60" y="183">p11</text>
      <rect class="n" x="20" y="204" width="80" height="30" rx="4" />
      <text class="t-sm" x="60" y="219">p6</text>
      <text class="t-xs t-b" x="155" y="34">varyant 1</text>
      <rect class="n-accent" x="115" y="60" width="80" height="30" rx="4" />
      <text class="t-sm t-b t-on-accent" x="155" y="75">p2</text>
      <rect class="n" x="115" y="96" width="80" height="30" rx="4" />
      <text class="t-sm" x="155" y="111">p5</text>
      <rect class="n-accent" x="115" y="132" width="80" height="30" rx="4" />
      <text class="t-sm t-b t-on-accent" x="155" y="147">p4</text>
      <rect class="n-tip" x="115" y="168" width="80" height="30" rx="4" />
      <text class="t-sm t-b t-on-tip" x="155" y="183">p7</text>
      <rect class="n" x="115" y="204" width="80" height="30" rx="4" />
      <text class="t-sm" x="155" y="219">p13</text>
      <text class="t-xs t-b" x="250" y="34">varyant 2</text>
      <text class="t-xs t-danger" x="250" y="48">(kaymış)</text>
      <rect class="n-danger" x="210" y="60" width="80" height="30" rx="4" />
      <text class="t-sm t-b t-on-danger" x="250" y="75">p30</text>
      <rect class="n-accent" x="210" y="96" width="80" height="30" rx="4" />
      <text class="t-sm t-b t-on-accent" x="250" y="111">p2</text>
      <rect class="n-danger" x="210" y="132" width="80" height="30" rx="4" />
      <text class="t-sm t-b t-on-danger" x="250" y="147">p31</text>
      <rect class="n-accent" x="210" y="168" width="80" height="30" rx="4" />
      <text class="t-sm t-b t-on-accent" x="250" y="183">p4</text>
      <rect class="n-tip" x="210" y="204" width="80" height="30" rx="4" />
      <text class="t-sm t-b t-on-tip" x="250" y="219">p7</text>
      <text class="t-xs t-b" x="425" y="34">tekil</text>
      <text class="t-xs" x="425" y="48">birleşim</text>
      <rect class="n-accent" x="380" y="60" width="90" height="30" rx="4" />
      <text class="t-sm t-b t-on-accent" x="425" y="75">p4</text>
      <rect class="n" x="380" y="96" width="90" height="30" rx="4" />
      <text class="t-sm" x="425" y="111">p9</text>
      <rect class="n-accent" x="380" y="132" width="90" height="30" rx="4" />
      <text class="t-sm t-b t-on-accent" x="425" y="147">p2</text>
      <rect class="n" x="380" y="168" width="90" height="30" rx="4" />
      <text class="t-sm" x="425" y="183">p11</text>
      <rect class="n" x="380" y="204" width="90" height="30" rx="4" />
      <text class="t-sm" x="425" y="219">p6</text>
      <text class="t-xs t-b" x="530" y="34">RRF</text>
      <text class="t-xs" x="530" y="48">eşit</text>
      <rect class="n-accent" x="485" y="60" width="90" height="30" rx="4" />
      <text class="t-sm t-b t-on-accent" x="530" y="75">p2</text>
      <rect class="n-accent" x="485" y="96" width="90" height="30" rx="4" />
      <text class="t-sm t-b t-on-accent" x="530" y="111">p4</text>
      <rect class="n-tip" x="485" y="132" width="90" height="30" rx="4" />
      <text class="t-sm t-b t-on-tip" x="530" y="147">p7</text>
      <rect class="n-danger" x="485" y="168" width="90" height="30" rx="4" />
      <text class="t-sm t-b t-on-danger" x="530" y="183">p30</text>
      <rect class="n" x="485" y="204" width="90" height="30" rx="4" />
      <text class="t-sm" x="530" y="219">p9</text>
      <text class="t-xs t-b" x="635" y="34">RRF</text>
      <text class="t-xs" x="635" y="48">asıl soru x2</text>
      <rect class="n-accent" x="590" y="60" width="90" height="30" rx="4" />
      <text class="t-sm t-b t-on-accent" x="635" y="75">p4</text>
      <rect class="n-accent" x="590" y="96" width="90" height="30" rx="4" />
      <text class="t-sm t-b t-on-accent" x="635" y="111">p2</text>
      <rect class="n" x="590" y="132" width="90" height="30" rx="4" />
      <text class="t-sm" x="635" y="147">p9</text>
      <rect class="n" x="590" y="168" width="90" height="30" rx="4" />
      <text class="t-sm" x="635" y="183">p11</text>
      <rect class="n-tip" x="590" y="204" width="90" height="30" rx="4" />
      <text class="t-sm t-b t-on-tip" x="635" y="219">p7</text>
      <path class="l" d="M300 147 H372" marker-end="url(#r09h-ah)" />
      <text class="t-xs t-muted" x="336" y="133">ilk 5</text>

      <rect class="n-accent" x="20" y="252" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="40" y="259">üç listede</text>
      <rect class="n-tip" x="130" y="252" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="150" y="259">iki varyantta</text>
      <rect class="n-danger" x="250" y="252" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="270" y="259">kaymış varyantın ilgisiz parçası</text>
      <text class="t-xs t-muted t-start" x="20" y="286">Bağlama yalnızca ilk beş parça girerse, tekil birleşimde varyantların hiçbir katkısı görülmez.</text>
    </svg>
  </DiagramFrame>
</template>
