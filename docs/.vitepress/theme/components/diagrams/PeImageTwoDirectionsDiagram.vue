<template>
  <DiagramFrame caption="Görüntü prompt'u iki ayrı iş için yazılır. Görüntüyü anlamakta görüntü girdidir ve cevap metindir; prompt, görüntü hakkında ne sorduğunuzu anlatır. Görüntü üretmekte ise girdi yalnızca metindir ve çıktı görüntüdür; prompt, istediğiniz görüntüyü tarif eder.">
    <svg viewBox="0 0 720 256" role="img" aria-labelledby="pef3-title pef3-desc">
      <title id="pef3-title">Görüntüyü anlamak ve görüntü üretmek</title>
      <desc id="pef3-desc">Solda görüntüyü anlamak: bir görüntü ve bir metin soru görüntü-dil modeline girer, çıktı metin cevaptır. Sağda görüntü üretmek: konu, stil ve kompozisyonu anlatan metin görüntü üretim modeline girer, çıktı bir görüntüdür.</desc>
      <defs>
        <marker id="pef3-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="16" width="330" height="226" rx="8" />
      <text class="t-b" x="185" y="40">Görüntüyü anlamak</text>

      <rect class="n-info" x="40" y="62" width="130" height="44" rx="6" />
      <text class="t-sm t-on-info" x="105" y="84">görüntü</text>
      <rect class="n" x="190" y="62" width="140" height="44" rx="6" />
      <text class="t-sm" x="260" y="84">metin: soru</text>

      <path class="l" d="M105 106 V118 H170 V128" marker-end="url(#pef3-ah)" />
      <path class="l" d="M260 106 V118 H200 V128" marker-end="url(#pef3-ah)" />

      <rect class="n-strong" x="95" y="132" width="180" height="40" rx="6" />
      <text class="t-sm t-b" x="185" y="152">Görüntü-dil modeli</text>

      <path class="l" d="M185 172 V190" marker-end="url(#pef3-ah)" />

      <rect class="n-tip" x="95" y="194" width="180" height="34" rx="6" />
      <text class="t-sm t-on-tip" x="185" y="211">metin: cevap</text>

      <rect class="n-ghost" x="370" y="16" width="330" height="226" rx="8" />
      <text class="t-b" x="535" y="40">Görüntü üretmek</text>

      <rect class="n" x="400" y="62" width="270" height="44" rx="6" />
      <text class="t-sm" x="535" y="84">metin: konu, ortam, stil, kompozisyon</text>

      <path class="l" d="M535 106 V128" marker-end="url(#pef3-ah)" />

      <rect class="n-strong" x="445" y="132" width="180" height="40" rx="6" />
      <text class="t-sm t-b" x="535" y="152">Görüntü üretim modeli</text>

      <path class="l" d="M535 172 V190" marker-end="url(#pef3-ah)" />

      <rect class="n-info" x="445" y="194" width="180" height="34" rx="6" />
      <text class="t-sm t-on-info" x="535" y="211">görüntü</text>
    </svg>
  </DiagramFrame>
</template>
