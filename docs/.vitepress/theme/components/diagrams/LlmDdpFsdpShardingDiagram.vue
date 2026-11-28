<template>
  <DiagramFrame caption="DDP'de her GPU ağırlıkların, gradyanların ve optimize edici durumlarının tamamını tutar. FSDP'de bu model durumları GPU'lar arasında paylaştırılır: dört GPU'da her biri yaklaşık dörtte birini saklar, eksik parçaları yalnızca gerektiği anda toplar.">
    <svg viewBox="0 0 720 360" role="img" aria-labelledby="lmo6-title lmo6-desc">
      <title id="lmo6-title">DDP ile FSDP'nin GPU başına bellek kullanımı</title>
      <desc id="lmo6-desc">Üst satırda DDP: dört GPU'nun her birinde dört katmanın tamamı ve 16 bayt çarpı N bellek. Alt satırda FSDP: her GPU her katmanın dörtte birlik dilimini tutar ve 4 bayt çarpı N bellek kullanır. Altta all-gather ve reduce-scatter adımlarını anlatan not.</desc>

      <rect class="n" x="20" y="34" width="140" height="110" rx="6" />
      <text class="t-lg" x="90" y="68">DDP</text>
      <text class="t-xs" x="90" y="94">her GPU'da</text>
      <text class="t-xs" x="90" y="110">tam kopya</text>
      <rect class="n-plain" x="175" y="34" width="122" height="110" rx="8" />
      <text class="t-xs t-b t-muted" x="236" y="46">GPU 0</text>
      <rect class="n-accent" x="186" y="56" width="100" height="12" rx="3" />
      <rect class="n-info" x="186" y="72" width="100" height="12" rx="3" />
      <rect class="n-tip" x="186" y="88" width="100" height="12" rx="3" />
      <rect class="n-warn" x="186" y="104" width="100" height="12" rx="3" />
      <text class="t-sm t-b t-danger" x="236" y="128">16 bayt × N</text>
      <rect class="n-plain" x="307" y="34" width="122" height="110" rx="8" />
      <text class="t-xs t-b t-muted" x="368" y="46">GPU 1</text>
      <rect class="n-accent" x="318" y="56" width="100" height="12" rx="3" />
      <rect class="n-info" x="318" y="72" width="100" height="12" rx="3" />
      <rect class="n-tip" x="318" y="88" width="100" height="12" rx="3" />
      <rect class="n-warn" x="318" y="104" width="100" height="12" rx="3" />
      <text class="t-sm t-b t-danger" x="368" y="128">16 bayt × N</text>
      <rect class="n-plain" x="439" y="34" width="122" height="110" rx="8" />
      <text class="t-xs t-b t-muted" x="500" y="46">GPU 2</text>
      <rect class="n-accent" x="450" y="56" width="100" height="12" rx="3" />
      <rect class="n-info" x="450" y="72" width="100" height="12" rx="3" />
      <rect class="n-tip" x="450" y="88" width="100" height="12" rx="3" />
      <rect class="n-warn" x="450" y="104" width="100" height="12" rx="3" />
      <text class="t-sm t-b t-danger" x="500" y="128">16 bayt × N</text>
      <rect class="n-plain" x="571" y="34" width="122" height="110" rx="8" />
      <text class="t-xs t-b t-muted" x="632" y="46">GPU 3</text>
      <rect class="n-accent" x="582" y="56" width="100" height="12" rx="3" />
      <rect class="n-info" x="582" y="72" width="100" height="12" rx="3" />
      <rect class="n-tip" x="582" y="88" width="100" height="12" rx="3" />
      <rect class="n-warn" x="582" y="104" width="100" height="12" rx="3" />
      <text class="t-sm t-b t-danger" x="632" y="128">16 bayt × N</text>

      <rect class="n" x="20" y="174" width="140" height="110" rx="6" />
      <text class="t-lg" x="90" y="208">FSDP</text>
      <text class="t-xs" x="90" y="234">her GPU'da</text>
      <text class="t-xs" x="90" y="250">dörtte bir parça</text>
      <rect class="n-plain" x="175" y="174" width="122" height="110" rx="8" />
      <text class="t-xs t-b t-muted" x="236" y="186">GPU 0</text>
      <rect class="n-ghost" x="186" y="196" width="100" height="12" rx="3" />
      <rect class="n-accent" x="186" y="196" width="25" height="12" rx="3" />
      <rect class="n-ghost" x="186" y="212" width="100" height="12" rx="3" />
      <rect class="n-info" x="186" y="212" width="25" height="12" rx="3" />
      <rect class="n-ghost" x="186" y="228" width="100" height="12" rx="3" />
      <rect class="n-tip" x="186" y="228" width="25" height="12" rx="3" />
      <rect class="n-ghost" x="186" y="244" width="100" height="12" rx="3" />
      <rect class="n-warn" x="186" y="244" width="25" height="12" rx="3" />
      <text class="t-sm t-b t-tip" x="236" y="268">4 bayt × N</text>
      <rect class="n-plain" x="307" y="174" width="122" height="110" rx="8" />
      <text class="t-xs t-b t-muted" x="368" y="186">GPU 1</text>
      <rect class="n-ghost" x="318" y="196" width="100" height="12" rx="3" />
      <rect class="n-accent" x="343" y="196" width="25" height="12" rx="3" />
      <rect class="n-ghost" x="318" y="212" width="100" height="12" rx="3" />
      <rect class="n-info" x="343" y="212" width="25" height="12" rx="3" />
      <rect class="n-ghost" x="318" y="228" width="100" height="12" rx="3" />
      <rect class="n-tip" x="343" y="228" width="25" height="12" rx="3" />
      <rect class="n-ghost" x="318" y="244" width="100" height="12" rx="3" />
      <rect class="n-warn" x="343" y="244" width="25" height="12" rx="3" />
      <text class="t-sm t-b t-tip" x="368" y="268">4 bayt × N</text>
      <rect class="n-plain" x="439" y="174" width="122" height="110" rx="8" />
      <text class="t-xs t-b t-muted" x="500" y="186">GPU 2</text>
      <rect class="n-ghost" x="450" y="196" width="100" height="12" rx="3" />
      <rect class="n-accent" x="500" y="196" width="25" height="12" rx="3" />
      <rect class="n-ghost" x="450" y="212" width="100" height="12" rx="3" />
      <rect class="n-info" x="500" y="212" width="25" height="12" rx="3" />
      <rect class="n-ghost" x="450" y="228" width="100" height="12" rx="3" />
      <rect class="n-tip" x="500" y="228" width="25" height="12" rx="3" />
      <rect class="n-ghost" x="450" y="244" width="100" height="12" rx="3" />
      <rect class="n-warn" x="500" y="244" width="25" height="12" rx="3" />
      <text class="t-sm t-b t-tip" x="500" y="268">4 bayt × N</text>
      <rect class="n-plain" x="571" y="174" width="122" height="110" rx="8" />
      <text class="t-xs t-b t-muted" x="632" y="186">GPU 3</text>
      <rect class="n-ghost" x="582" y="196" width="100" height="12" rx="3" />
      <rect class="n-accent" x="657" y="196" width="25" height="12" rx="3" />
      <rect class="n-ghost" x="582" y="212" width="100" height="12" rx="3" />
      <rect class="n-info" x="657" y="212" width="25" height="12" rx="3" />
      <rect class="n-ghost" x="582" y="228" width="100" height="12" rx="3" />
      <rect class="n-tip" x="657" y="228" width="25" height="12" rx="3" />
      <rect class="n-ghost" x="582" y="244" width="100" height="12" rx="3" />
      <rect class="n-warn" x="657" y="244" width="25" height="12" rx="3" />
      <text class="t-sm t-b t-tip" x="632" y="268">4 bayt × N</text>

      <text class="t-xs t-muted t-start" x="175" y="20">N = parametre sayısı; ağırlık, gradyan ve Adam durumları birlikte</text>
      <rect class="n-ghost" x="20" y="302" width="680" height="44" rx="8" />
      <text class="t-xs" x="360" y="316">FSDP'de bir katman gerektiğinde parçalar all-gather ile toplanır, katman kullanılır ve tam kopya atılır.</text>
      <text class="t-xs" x="360" y="334">Gradyanlar reduce-scatter ile toplanıp bölünür: her GPU yalnızca kendi parçasını günceller.</text>
    </svg>
  </DiagramFrame>
</template>
