<template>
  <DiagramFrame caption="Kaba kuvvet araması skorları tek tek üretir ve o ana kadarki en iyi k skoru bir yığında tutar. Yığının başında her zaman en kötü skor durur. Yeni skor yalnızca onunla karşılaştırılır: daha iyiyse en kötü atılır, değilse hiçbir şey yapılmaz. Örnekteki 20.000 skorun yalnızca 39'unda yığın değişti.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcd4-title vcd4-desc">
      <title id="vcd4-title">Kaba kuvvet aramasında en iyi k skoru bir yığında tutmak</title>
      <desc id="vcd4-desc">Solda sırayla gelen skorlar listesi. Ortada bir karar kutusu: yeni skor yığının en kötüsünden büyük mü? Hayır ise skor geçilir, evet ise en kötü skor atılıp yenisi konur. Sağda k eşit 3 olan bir yığın; en üstte en kötü skor 0,21 işaretli, altında 0,47 ve 0,55.</desc>
      <defs>
        <marker id="vcd4-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="vcd4-aha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b" x="95" y="24">Skor akışı</text>
      <rect class="n" x="30" y="40" width="130" height="26" rx="4" />
      <text class="t-xs t-mono" x="95" y="53">#0 → 0,21</text>
      <rect class="n" x="30" y="72" width="130" height="26" rx="4" />
      <text class="t-xs t-mono" x="95" y="85">#1 → 0,47</text>
      <rect class="n" x="30" y="104" width="130" height="26" rx="4" />
      <text class="t-xs t-mono" x="95" y="117">#2 → 0,55</text>
      <rect class="n" x="30" y="136" width="130" height="26" rx="4" />
      <text class="t-xs t-mono" x="95" y="149">#3 → 0,05</text>
      <rect class="n-accent" x="30" y="168" width="130" height="26" rx="4" />
      <text class="t-xs t-mono t-b t-on-accent" x="95" y="181">#4 → 0,62</text>
      <text class="t-sm t-muted" x="95" y="216">⋮</text>
      <text class="t-xs t-muted" x="95" y="244">N skor, sırayla</text>

      <path class="l" d="M160 181 H222" marker-end="url(#vcd4-ah)" />

      <rect class="n-strong" x="228" y="140" width="230" height="82" rx="8" />
      <text class="t-sm t-b" x="343" y="164">yeni skor &gt; yığının</text>
      <text class="t-sm t-b" x="343" y="182">en kötüsü mü?</text>
      <text class="t-xs t-mono t-muted" x="343" y="204">skor &gt; yigin[0][0]</text>

      <path class="l" d="M300 222 V250" marker-end="url(#vcd4-ah)" />
      <rect class="n-plain" x="228" y="254" width="140" height="36" rx="6" />
      <text class="t-xs" x="298" y="267">hayır: geç</text>
      <text class="t-xs t-muted" x="298" y="281">(neredeyse her adım)</text>

      <path class="l-accent" d="M400 140 V60 H500" marker-end="url(#vcd4-aha)" />
      <text class="t-xs t-accent t-start" x="408" y="100">evet:</text>
      <text class="t-xs t-accent t-start" x="408" y="116">heapreplace</text>

      <text class="t-sm t-b" x="600" y="24">yığın (k = 3)</text>
      <rect class="n-warn" x="505" y="40" width="190" height="40" rx="6" />
      <text class="t-xs t-b t-on-warn" x="600" y="53">yigin[0] = 0,21</text>
      <text class="t-xs t-on-warn" x="600" y="69">en kötü, atılacak</text>
      <rect class="n" x="505" y="88" width="190" height="32" rx="6" />
      <text class="t-xs t-mono" x="600" y="104">0,47</text>
      <rect class="n" x="505" y="128" width="190" height="32" rx="6" />
      <text class="t-xs t-mono" x="600" y="144">0,55</text>

      <rect class="n-tip" x="505" y="190" width="190" height="76" rx="8" />
      <text class="t-xs t-b t-on-tip" x="600" y="208">#4 sonrası yığın</text>
      <text class="t-xs t-mono t-on-tip" x="600" y="230">0,47 · 0,55 · 0,62</text>
      <text class="t-xs t-on-tip" x="600" y="250">yeni en kötü: 0,47</text>
    </svg>
  </DiagramFrame>
</template>
