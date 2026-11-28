<template>
  <DiagramFrame caption="Konum yanlılığına karşı ikili karşılaştırmayı iki kez yapmak. Hakem önce A'yı birinci, B'yi ikinci sırada görür; sonra sıra değiştirilir. İki turda da aynı cevap kazanırsa karar odur. Hakem iki turda da yalnızca &quot;birinci sıradakini&quot; seçtiyse kazanan değişir; bu durum berabere sayılır, çünkü karar içerikten değil sıradan gelmiştir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="peg14-title peg14-desc">
      <title id="peg14-title">Sırayı değiştirerek ikili karşılaştırma</title>
      <desc id="peg14-desc">Üst satırda birinci sırada A, ikinci sırada B vardır; hakem birinciyi seçer, yani A kazanır. Alt satırda sıra değişir: birinci sırada B, ikinci sırada A; hakem yine birinciyi seçer, yani B kazanır. İki sonuç bir karar kutusunda birleşir: kazananlar farklıysa sonuç berabere, aynıysa kazanan odur.</desc>
      <defs>
        <marker id="peg14-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-xs t-b t-muted t-start" x="20" y="22">1. tur</text>
      <rect class="n" x="20" y="34" width="130" height="50" rx="6" />
      <text class="t-xs t-muted" x="85" y="50">birinci sıra</text>
      <text class="t-sm t-b" x="85" y="68">Cevap A</text>
      <rect class="n" x="160" y="34" width="130" height="50" rx="6" />
      <text class="t-xs t-muted" x="225" y="50">ikinci sıra</text>
      <text class="t-sm t-b" x="225" y="68">Cevap B</text>
      <path class="l" d="M290 59 H326" marker-end="url(#peg14-ah)" />
      <rect class="n-info" x="330" y="34" width="110" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="385" y="59">Hakem</text>
      <path class="l" d="M440 59 H476" marker-end="url(#peg14-ah)" />
      <rect class="n-strong" x="480" y="34" width="220" height="50" rx="6" />
      <text class="t-xs" x="590" y="50">"birinci daha iyi"</text>
      <text class="t-sm t-b" x="590" y="68">kazanan: A</text>

      <text class="t-xs t-b t-muted t-start" x="20" y="112">2. tur: sıra değişti</text>
      <rect class="n" x="20" y="124" width="130" height="50" rx="6" />
      <text class="t-xs t-muted" x="85" y="140">birinci sıra</text>
      <text class="t-sm t-b" x="85" y="158">Cevap B</text>
      <rect class="n" x="160" y="124" width="130" height="50" rx="6" />
      <text class="t-xs t-muted" x="225" y="140">ikinci sıra</text>
      <text class="t-sm t-b" x="225" y="158">Cevap A</text>
      <path class="l" d="M290 149 H326" marker-end="url(#peg14-ah)" />
      <rect class="n-info" x="330" y="124" width="110" height="50" rx="6" />
      <text class="t-sm t-b t-on-info" x="385" y="149">Hakem</text>
      <path class="l" d="M440 149 H476" marker-end="url(#peg14-ah)" />
      <rect class="n-strong" x="480" y="124" width="220" height="50" rx="6" />
      <text class="t-xs" x="590" y="140">"birinci daha iyi"</text>
      <text class="t-sm t-b" x="590" y="158">kazanan: B</text>

      <path class="l" d="M590 174 V216" marker-end="url(#peg14-ah)" />

      <rect class="n-warn" x="400" y="220" width="300" height="60" rx="6" />
      <text class="t-sm t-b t-on-warn" x="550" y="240">A ≠ B: berabere</text>
      <text class="t-xs t-on-warn" x="550" y="260">karar sıradan geldi: konum yanlılığı</text>

      <rect class="n-tip" x="20" y="220" width="350" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="195" y="240">İki turda aynı kazanan</text>
      <text class="t-xs t-on-tip" x="195" y="260">karar içerikten geliyor: kazanan odur</text>
    </svg>
  </DiagramFrame>
</template>
