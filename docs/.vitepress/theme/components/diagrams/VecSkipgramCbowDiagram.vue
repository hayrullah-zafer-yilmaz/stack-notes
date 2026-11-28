<template>
  <DiagramFrame caption="word2vec'in iki mimarisi, pencere boyutu 2 ile. CBOW, bağlam sözcüklerinin vektörlerini birleştirip ortadaki sözcüğü tahmin eder. Skip-gram ters yönde çalışır: ortadaki sözcükten her bağlam sözcüğünü ayrı ayrı tahmin eder. İkisinde de eğitim verisi, metnin içinde kayan bir pencereyle üretilir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vca16-title vca16-desc">
      <title id="vca16-title">CBOW ve skip-gram</title>
      <desc id="vca16-desc">Üstte sabah sıcak bir çay içtim cümlesi; çay vurgulu, sıcak, bir ve içtim pencere içinde. Sol altta CBOW: sıcak, bir ve içtim kutularından oklar bir toplama kutusuna, oradan çay tahminine gider. Sağ altta skip-gram: çay kutusundan üç ok çıkar ve sıcak, bir, içtim tahminlerine gider.</desc>
      <defs>
        <marker id="vca16-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n" x="160" y="20" width="76" height="32" rx="4" />
      <text class="t-sm" x="198" y="36">sabah</text>
      <rect class="n-info" x="242" y="20" width="76" height="32" rx="4" />
      <text class="t-sm t-on-info" x="280" y="36">sıcak</text>
      <rect class="n-info" x="324" y="20" width="76" height="32" rx="4" />
      <text class="t-sm t-on-info" x="362" y="36">bir</text>
      <rect class="n-accent" x="406" y="20" width="76" height="32" rx="4" />
      <text class="t-sm t-b t-on-accent" x="444" y="36">çay</text>
      <rect class="n-info" x="488" y="20" width="76" height="32" rx="4" />
      <text class="t-sm t-on-info" x="526" y="36">içtim</text>
      <rect class="n-ghost" x="236" y="14" width="334" height="44" rx="6" />
      <text class="t-xs t-muted" x="403" y="72">pencere: merkezin 2 solu ve 2 sağı</text>

      <path class="l l-thin l-dash" d="M360 90 V290" />

      <text class="t-sm t-b" x="180" y="100">CBOW: bağlam → merkez</text>
      <rect class="n-info" x="20" y="126" width="80" height="30" rx="4" />
      <text class="t-sm t-on-info" x="60" y="141">sıcak</text>
      <rect class="n-info" x="20" y="166" width="80" height="30" rx="4" />
      <text class="t-sm t-on-info" x="60" y="181">bir</text>
      <rect class="n-info" x="20" y="206" width="80" height="30" rx="4" />
      <text class="t-sm t-on-info" x="60" y="221">içtim</text>
      <path class="l" d="M100 141 H120 V174 H142" marker-end="url(#vca16-ah)" />
      <path class="l" d="M100 181 H142" marker-end="url(#vca16-ah)" />
      <path class="l" d="M100 221 H120 V188 H142" marker-end="url(#vca16-ah)" />
      <rect class="n-strong" x="146" y="160" width="100" height="42" rx="6" />
      <text class="t-xs t-b" x="196" y="174">vektörlerin</text>
      <text class="t-xs t-b" x="196" y="190">ortalaması</text>
      <path class="l" d="M246 181 H262" marker-end="url(#vca16-ah)" />
      <rect class="n-accent" x="266" y="164" width="80" height="34" rx="4" />
      <text class="t-sm t-b t-on-accent" x="306" y="181">çay ?</text>
      <text class="t-xs t-muted" x="180" y="262">bir pencereden bir eğitim örneği</text>

      <text class="t-sm t-b" x="540" y="100">Skip-gram: merkez → bağlam</text>
      <rect class="n-accent" x="400" y="164" width="80" height="34" rx="4" />
      <text class="t-sm t-b t-on-accent" x="440" y="181">çay</text>
      <path class="l" d="M480 181 H520 V141 H596" marker-end="url(#vca16-ah)" />
      <path class="l" d="M480 181 H596" marker-end="url(#vca16-ah)" />
      <path class="l" d="M480 181 H520 V221 H596" marker-end="url(#vca16-ah)" />
      <rect class="n-info" x="600" y="126" width="96" height="30" rx="4" />
      <text class="t-sm t-on-info" x="648" y="141">sıcak ?</text>
      <rect class="n-info" x="600" y="166" width="96" height="30" rx="4" />
      <text class="t-sm t-on-info" x="648" y="181">bir ?</text>
      <rect class="n-info" x="600" y="206" width="96" height="30" rx="4" />
      <text class="t-sm t-on-info" x="648" y="221">içtim ?</text>
      <text class="t-xs t-muted" x="540" y="262">bir pencereden üç eğitim çifti</text>
    </svg>
  </DiagramFrame>
</template>
