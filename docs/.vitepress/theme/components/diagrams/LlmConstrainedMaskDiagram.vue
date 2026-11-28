<template>
  <DiagramFrame caption="Örnekteki 3. adım. Solda maskesiz olasılıklar: model en çok “mavi” demek istiyor, ama şemaya göre bu noktada yalnızca “acik” ya da “kapali” gelebilir. Sağda maske uygulanmış hali: izinsiz token'ların logitleri eksi sonsuz yapıldığı için olasılıkları 0'a iner. Kalan iki token'ın olasılıkları yeniden normalleştirilir ve toplamları 1 olur. Sayılar uydurmadır.">
    <svg viewBox="0 0 720 280" role="img" aria-labelledby="lmi3-title lmi3-desc">
      <title id="lmi3-title">Maskeden önce ve sonra token olasılıkları</title>
      <desc id="lmi3-desc">İki çubuk grafik yan yanadır. Soldaki grafikte "mavi" 0,46, "kapali" 0,28, "acik" 0,13 ve diğer dokuz token toplam 0,14 olasılık taşır. Sağdaki grafikte maske uygulanmıştır: "mavi" ve diğer token'lar kesikli çerçeveyle gösterilir ve 0'dır, "kapali" 0,69, "acik" 0,31 olasılık alır.</desc>
      <defs>
        <marker id="lmi3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-b" x="185" y="22">Maskeden önce</text>
      <text class="t-xs t-muted" x="185" y="40">12 token'ın hepsi aday</text>
      <text class="t-b" x="545" y="22">Maskeden sonra</text>
      <text class="t-xs t-muted" x="545" y="40">yalnızca izinli 2 token</text>

      <path class="l-axis" d="M30 220 H340" />
      <path class="l-axis" d="M390 220 H700" />

      <rect class="n-strong" x="40" y="128" width="56" height="92" />
      <text class="t-sm t-b" x="68" y="118">0,46</text>
      <rect class="n-strong" x="116" y="164" width="56" height="56" />
      <text class="t-sm t-b" x="144" y="154">0,28</text>
      <rect class="n-strong" x="192" y="195" width="56" height="25" />
      <text class="t-sm t-b" x="220" y="185">0,13</text>
      <rect class="n-strong" x="268" y="192" width="56" height="28" />
      <text class="t-sm t-b" x="296" y="182">0,14</text>

      <text class="t-xs t-mono" x="68" y="236">"mavi"</text>
      <text class="t-xs t-mono" x="144" y="236">"kapali"</text>
      <text class="t-xs t-mono" x="220" y="236">"acik"</text>
      <text class="t-xs" x="296" y="236">diğer 9</text>

      <path class="l" d="M346 150 H382" marker-end="url(#lmi3-ah)" />
      <text class="t-xs t-muted" x="364" y="138">maske</text>

      <rect class="n-ghost" x="400" y="128" width="56" height="92" />
      <text class="t-sm t-b t-danger" x="428" y="206">0</text>
      <rect class="n-tip" x="476" y="82" width="56" height="138" />
      <text class="t-sm t-b" x="504" y="72">0,69</text>
      <rect class="n-tip" x="552" y="158" width="56" height="62" />
      <text class="t-sm t-b" x="580" y="148">0,31</text>
      <rect class="n-ghost" x="628" y="192" width="56" height="28" />
      <text class="t-sm t-b t-danger" x="656" y="182">0</text>

      <text class="t-xs t-mono" x="428" y="236">"mavi"</text>
      <text class="t-xs t-mono" x="504" y="236">"kapali"</text>
      <text class="t-xs t-mono" x="580" y="236">"acik"</text>
      <text class="t-xs" x="656" y="236">diğer 9</text>

      <text class="t-xs t-muted" x="360" y="264">kesikli çerçeve: maskelenen token'lar; logitleri −∞ yapıldı, olasılıkları 0</text>
    </svg>
  </DiagramFrame>
</template>
