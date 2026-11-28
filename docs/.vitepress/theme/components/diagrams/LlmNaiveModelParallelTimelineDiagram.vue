<template>
  <DiagramFrame caption="Basit model paralelliğinde bir batch önce GPU 0'dan GPU 3'e ileri, sonra GPU 3'ten GPU 0'a geri akar. Herhangi bir anda yalnızca bir GPU çalışır; diğer üçü bir önceki ya da sonraki GPU'yu bekler. Kesikli kutular boşta geçen zamandır.">
    <svg viewBox="0 0 720 270" role="img" aria-labelledby="lmo8-title lmo8-desc">
      <title id="lmo8-title">Basit model paralelliğinde GPU'ların zaman çizelgesi</title>
      <desc id="lmo8-desc">Dört satırlı ve sekiz sütunlu bir zaman tablosu. Her satır bir GPU'dur. İleri geçiş adımları 1 ile 4 arasında çapraz olarak aşağı iner, geri geçiş adımları 5 ile 8 arasında yukarı çıkar. Diğer bütün hücreler boştur.</desc>
      <defs>
        <marker id="lmo8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <text class="t-sm t-b t-start" x="20" y="57">GPU 0 (K1)</text>
      <rect class="n-accent" x="120" y="40" width="66" height="34" rx="4" />
      <text class="t-xs t-on-accent" x="153" y="57">ileri</text>
      <rect class="n-ghost" x="192" y="40" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="264" y="40" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="336" y="40" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="408" y="40" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="480" y="40" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="552" y="40" width="66" height="34" rx="4" />
      <rect class="n-accent" x="624" y="40" width="66" height="34" rx="4" />
      <text class="t-xs t-on-accent" x="657" y="57">geri</text>

      <text class="t-sm t-b t-start" x="20" y="101">GPU 1 (K2)</text>
      <rect class="n-ghost" x="120" y="84" width="66" height="34" rx="4" />
      <rect class="n-info" x="192" y="84" width="66" height="34" rx="4" />
      <text class="t-xs t-on-info" x="225" y="101">ileri</text>
      <rect class="n-ghost" x="264" y="84" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="336" y="84" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="408" y="84" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="480" y="84" width="66" height="34" rx="4" />
      <rect class="n-info" x="552" y="84" width="66" height="34" rx="4" />
      <text class="t-xs t-on-info" x="585" y="101">geri</text>
      <rect class="n-ghost" x="624" y="84" width="66" height="34" rx="4" />

      <text class="t-sm t-b t-start" x="20" y="145">GPU 2 (K3)</text>
      <rect class="n-ghost" x="120" y="128" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="192" y="128" width="66" height="34" rx="4" />
      <rect class="n-tip" x="264" y="128" width="66" height="34" rx="4" />
      <text class="t-xs t-on-tip" x="297" y="145">ileri</text>
      <rect class="n-ghost" x="336" y="128" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="408" y="128" width="66" height="34" rx="4" />
      <rect class="n-tip" x="480" y="128" width="66" height="34" rx="4" />
      <text class="t-xs t-on-tip" x="513" y="145">geri</text>
      <rect class="n-ghost" x="552" y="128" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="624" y="128" width="66" height="34" rx="4" />

      <text class="t-sm t-b t-start" x="20" y="189">GPU 3 (K4)</text>
      <rect class="n-ghost" x="120" y="172" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="192" y="172" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="264" y="172" width="66" height="34" rx="4" />
      <rect class="n-warn" x="336" y="172" width="66" height="34" rx="4" />
      <text class="t-xs t-on-warn" x="369" y="189">ileri</text>
      <rect class="n-warn" x="408" y="172" width="66" height="34" rx="4" />
      <text class="t-xs t-on-warn" x="441" y="189">geri</text>
      <rect class="n-ghost" x="480" y="172" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="552" y="172" width="66" height="34" rx="4" />
      <rect class="n-ghost" x="624" y="172" width="66" height="34" rx="4" />

      <text class="t-xs t-muted" x="153" y="24">1</text>
      <text class="t-xs t-muted" x="225" y="24">2</text>
      <text class="t-xs t-muted" x="297" y="24">3</text>
      <text class="t-xs t-muted" x="369" y="24">4</text>
      <text class="t-xs t-muted" x="441" y="24">5</text>
      <text class="t-xs t-muted" x="513" y="24">6</text>
      <text class="t-xs t-muted" x="585" y="24">7</text>
      <text class="t-xs t-muted" x="657" y="24">8</text>
      <text class="t-xs t-muted t-end" x="112" y="24">adım</text>
      <path class="l-axis" d="M120 222 H690" marker-end="url(#lmo8-ah)" />
      <text class="t-xs t-muted t-end" x="690" y="238">zaman</text>
      <text class="t-sm" x="405" y="256">Her GPU 8 adımın yalnızca 2'sinde çalışır: zamanın %25'i</text>
    </svg>
  </DiagramFrame>
</template>
