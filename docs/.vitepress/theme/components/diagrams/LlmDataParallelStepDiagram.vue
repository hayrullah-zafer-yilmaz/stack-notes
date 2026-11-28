<template>
  <DiagramFrame caption="Veri paralelliğinde bir eğitim adımı. Her GPU modelin tam bir kopyasını (K1–K4) tutar ve batch'in farklı örneklerini işler. Her GPU kendi gradyanını bulur, all-reduce bu gradyanların ortalamasını herkese dağıtır ve bütün kopyalar aynı güncellemeyi yapar.">
    <svg viewBox="0 0 720 384" role="img" aria-labelledby="lmo5-title lmo5-desc">
      <title id="lmo5-title">Veri paralelliğinde gradyanların ortalaması</title>
      <desc id="lmo5-desc">Dört GPU kutusu; her birinde dört katmanın tamamı ve farklı örnekler var. Her GPU'dan bir yerel gradyan çıkar. Dört gradyan geniş bir all-reduce şeridinde ortalanır ve her GPU aynı ortalamayla aynı güncellemeyi yapar.</desc>
      <defs>
        <marker id="lmo5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="20" y="16" width="155" height="128" rx="8" />
      <text class="t-xs t-b t-muted" x="97.5" y="28">GPU 0</text>
      <rect class="n-accent" x="32" y="36" width="131" height="14" rx="3" />
      <text class="t-xs t-on-accent" x="97.5" y="43">K1</text>
      <rect class="n-info" x="32" y="53" width="131" height="14" rx="3" />
      <text class="t-xs t-on-info" x="97.5" y="60">K2</text>
      <rect class="n-tip" x="32" y="70" width="131" height="14" rx="3" />
      <text class="t-xs t-on-tip" x="97.5" y="77">K3</text>
      <rect class="n-warn" x="32" y="87" width="131" height="14" rx="3" />
      <text class="t-xs t-on-warn" x="97.5" y="94">K4</text>
      <rect class="n-strong" x="32" y="110" width="131" height="22" rx="3" />
      <text class="t-xs" x="97.5" y="121">örnek 1 ve 5</text>
      <path class="l" d="M97.5 144 V164" marker-end="url(#lmo5-ah)" />
      <rect class="n-info" x="32" y="168" width="131" height="32" rx="6" />
      <text class="t-sm t-on-info" x="97.5" y="184">yerel gradyan g0</text>
      <path class="l" d="M97.5 200 V222" marker-end="url(#lmo5-ah)" />
      <path class="l" d="M97.5 274 V296" marker-end="url(#lmo5-ah)" />
      <rect class="n-tip" x="32" y="300" width="131" height="32" rx="6" />
      <text class="t-sm t-on-tip" x="97.5" y="316">aynı güncelleme</text>

      <rect class="n-plain" x="195" y="16" width="155" height="128" rx="8" />
      <text class="t-xs t-b t-muted" x="272.5" y="28">GPU 1</text>
      <rect class="n-accent" x="207" y="36" width="131" height="14" rx="3" />
      <text class="t-xs t-on-accent" x="272.5" y="43">K1</text>
      <rect class="n-info" x="207" y="53" width="131" height="14" rx="3" />
      <text class="t-xs t-on-info" x="272.5" y="60">K2</text>
      <rect class="n-tip" x="207" y="70" width="131" height="14" rx="3" />
      <text class="t-xs t-on-tip" x="272.5" y="77">K3</text>
      <rect class="n-warn" x="207" y="87" width="131" height="14" rx="3" />
      <text class="t-xs t-on-warn" x="272.5" y="94">K4</text>
      <rect class="n-strong" x="207" y="110" width="131" height="22" rx="3" />
      <text class="t-xs" x="272.5" y="121">örnek 2 ve 6</text>
      <path class="l" d="M272.5 144 V164" marker-end="url(#lmo5-ah)" />
      <rect class="n-info" x="207" y="168" width="131" height="32" rx="6" />
      <text class="t-sm t-on-info" x="272.5" y="184">yerel gradyan g1</text>
      <path class="l" d="M272.5 200 V222" marker-end="url(#lmo5-ah)" />
      <path class="l" d="M272.5 274 V296" marker-end="url(#lmo5-ah)" />
      <rect class="n-tip" x="207" y="300" width="131" height="32" rx="6" />
      <text class="t-sm t-on-tip" x="272.5" y="316">aynı güncelleme</text>

      <rect class="n-plain" x="370" y="16" width="155" height="128" rx="8" />
      <text class="t-xs t-b t-muted" x="447.5" y="28">GPU 2</text>
      <rect class="n-accent" x="382" y="36" width="131" height="14" rx="3" />
      <text class="t-xs t-on-accent" x="447.5" y="43">K1</text>
      <rect class="n-info" x="382" y="53" width="131" height="14" rx="3" />
      <text class="t-xs t-on-info" x="447.5" y="60">K2</text>
      <rect class="n-tip" x="382" y="70" width="131" height="14" rx="3" />
      <text class="t-xs t-on-tip" x="447.5" y="77">K3</text>
      <rect class="n-warn" x="382" y="87" width="131" height="14" rx="3" />
      <text class="t-xs t-on-warn" x="447.5" y="94">K4</text>
      <rect class="n-strong" x="382" y="110" width="131" height="22" rx="3" />
      <text class="t-xs" x="447.5" y="121">örnek 3 ve 7</text>
      <path class="l" d="M447.5 144 V164" marker-end="url(#lmo5-ah)" />
      <rect class="n-info" x="382" y="168" width="131" height="32" rx="6" />
      <text class="t-sm t-on-info" x="447.5" y="184">yerel gradyan g2</text>
      <path class="l" d="M447.5 200 V222" marker-end="url(#lmo5-ah)" />
      <path class="l" d="M447.5 274 V296" marker-end="url(#lmo5-ah)" />
      <rect class="n-tip" x="382" y="300" width="131" height="32" rx="6" />
      <text class="t-sm t-on-tip" x="447.5" y="316">aynı güncelleme</text>

      <rect class="n-plain" x="545" y="16" width="155" height="128" rx="8" />
      <text class="t-xs t-b t-muted" x="622.5" y="28">GPU 3</text>
      <rect class="n-accent" x="557" y="36" width="131" height="14" rx="3" />
      <text class="t-xs t-on-accent" x="622.5" y="43">K1</text>
      <rect class="n-info" x="557" y="53" width="131" height="14" rx="3" />
      <text class="t-xs t-on-info" x="622.5" y="60">K2</text>
      <rect class="n-tip" x="557" y="70" width="131" height="14" rx="3" />
      <text class="t-xs t-on-tip" x="622.5" y="77">K3</text>
      <rect class="n-warn" x="557" y="87" width="131" height="14" rx="3" />
      <text class="t-xs t-on-warn" x="622.5" y="94">K4</text>
      <rect class="n-strong" x="557" y="110" width="131" height="22" rx="3" />
      <text class="t-xs" x="622.5" y="121">örnek 4 ve 8</text>
      <path class="l" d="M622.5 144 V164" marker-end="url(#lmo5-ah)" />
      <rect class="n-info" x="557" y="168" width="131" height="32" rx="6" />
      <text class="t-sm t-on-info" x="622.5" y="184">yerel gradyan g3</text>
      <path class="l" d="M622.5 200 V222" marker-end="url(#lmo5-ah)" />
      <path class="l" d="M622.5 274 V296" marker-end="url(#lmo5-ah)" />
      <rect class="n-tip" x="557" y="300" width="131" height="32" rx="6" />
      <text class="t-sm t-on-tip" x="622.5" y="316">aynı güncelleme</text>

      <rect class="n-accent" x="20" y="226" width="680" height="48" rx="6" />
      <text class="t-b t-on-accent" x="360" y="243">all-reduce: ortalama = (g0 + g1 + g2 + g3) / 4</text>
      <text class="t-xs t-on-accent" x="360" y="262">her GPU aynı ortalama gradyanı alır</text>
      <text class="t-sm t-muted" x="360" y="360">Adımın sonunda dört kopya yine birebir aynıdır; sonraki adımda yeni örneklerle devam edilir.</text>
    </svg>
  </DiagramFrame>
</template>
