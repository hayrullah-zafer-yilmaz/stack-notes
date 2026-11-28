<template>
  <DiagramFrame caption="Dört katmanlı (K1–K4) bir modeli dört GPU'ya dağıtmanın ana yolları. Kutular GPU'ları, renkler modelin katmanlarını, gri şeritler verinin parçalarını gösterir. Veri paralelliğinde model kopyalanır ve batch bölünür; ardışık düzende her GPU bir katman grubunu, tensör paralelliğinde her katmanın bir dilimini alır; dizi ve bağlam paralelliğinde ise tek bir uzun örneğin token'ları bölünür.">
    <svg viewBox="0 0 720 456" role="img" aria-labelledby="lmo3-title lmo3-desc">
      <title id="lmo3-title">Dört temel paralellik türünün karşılaştırması</title>
      <desc id="lmo3-desc">Dört satır, her satırda dört GPU kutusu. Veri paralelliğinde her GPU dört katmanın tamamını ve farklı örnekleri tutar. Ardışık düzen paralelliğinde her GPU yalnızca bir katmanı tutar. Tensör paralelliğinde her GPU her katmanın dörtte birlik dilimini tutar. Dizi ve bağlam paralelliğinde her GPU aynı uzun örneğin farklı token aralığını işler.</desc>

      <rect class="n" x="20" y="10" width="170" height="92" rx="6" />
      <text class="t-b" x="105" y="36">Veri paralelliği</text>
      <text class="t-xs" x="105" y="60">batch bölünür</text>
      <text class="t-xs t-muted" x="105" y="78">her GPU'da tam model</text>
      <rect class="n-plain" x="205" y="10" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="262.5" y="22">GPU 0</text>
      <rect class="n-accent" x="215" y="32" width="95" height="9" rx="3" />
      <rect class="n-info" x="215" y="44" width="95" height="9" rx="3" />
      <rect class="n-tip" x="215" y="56" width="95" height="9" rx="3" />
      <rect class="n-warn" x="215" y="68" width="95" height="9" rx="3" />
      <rect class="n-strong" x="215" y="82" width="95" height="14" rx="3" />
      <text class="t-xs" x="262.5" y="89">örnek 1-8</text>
      <rect class="n-plain" x="330" y="10" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="387.5" y="22">GPU 1</text>
      <rect class="n-accent" x="340" y="32" width="95" height="9" rx="3" />
      <rect class="n-info" x="340" y="44" width="95" height="9" rx="3" />
      <rect class="n-tip" x="340" y="56" width="95" height="9" rx="3" />
      <rect class="n-warn" x="340" y="68" width="95" height="9" rx="3" />
      <rect class="n-strong" x="340" y="82" width="95" height="14" rx="3" />
      <text class="t-xs" x="387.5" y="89">örnek 9-16</text>
      <rect class="n-plain" x="455" y="10" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="512.5" y="22">GPU 2</text>
      <rect class="n-accent" x="465" y="32" width="95" height="9" rx="3" />
      <rect class="n-info" x="465" y="44" width="95" height="9" rx="3" />
      <rect class="n-tip" x="465" y="56" width="95" height="9" rx="3" />
      <rect class="n-warn" x="465" y="68" width="95" height="9" rx="3" />
      <rect class="n-strong" x="465" y="82" width="95" height="14" rx="3" />
      <text class="t-xs" x="512.5" y="89">örnek 17-24</text>
      <rect class="n-plain" x="580" y="10" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="637.5" y="22">GPU 3</text>
      <rect class="n-accent" x="590" y="32" width="95" height="9" rx="3" />
      <rect class="n-info" x="590" y="44" width="95" height="9" rx="3" />
      <rect class="n-tip" x="590" y="56" width="95" height="9" rx="3" />
      <rect class="n-warn" x="590" y="68" width="95" height="9" rx="3" />
      <rect class="n-strong" x="590" y="82" width="95" height="14" rx="3" />
      <text class="t-xs" x="637.5" y="89">örnek 25-32</text>

      <rect class="n" x="20" y="114" width="170" height="92" rx="6" />
      <text class="t-b" x="105" y="140">Ardışık düzen</text>
      <text class="t-xs" x="105" y="164">katmanlar bölünür</text>
      <text class="t-xs t-muted" x="105" y="182">üretim bandı gibi</text>
      <rect class="n-plain" x="205" y="114" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="262.5" y="126">GPU 0</text>
      <rect class="n-accent" x="215" y="136" width="95" height="9" rx="3" />
      <rect class="n-ghost" x="215" y="148" width="95" height="9" rx="3" />
      <rect class="n-ghost" x="215" y="160" width="95" height="9" rx="3" />
      <rect class="n-ghost" x="215" y="172" width="95" height="9" rx="3" />
      <rect class="n-strong" x="215" y="186" width="95" height="14" rx="3" />
      <text class="t-xs" x="262.5" y="193">aynı batch</text>
      <rect class="n-plain" x="330" y="114" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="387.5" y="126">GPU 1</text>
      <rect class="n-ghost" x="340" y="136" width="95" height="9" rx="3" />
      <rect class="n-info" x="340" y="148" width="95" height="9" rx="3" />
      <rect class="n-ghost" x="340" y="160" width="95" height="9" rx="3" />
      <rect class="n-ghost" x="340" y="172" width="95" height="9" rx="3" />
      <rect class="n-strong" x="340" y="186" width="95" height="14" rx="3" />
      <text class="t-xs" x="387.5" y="193">aynı batch</text>
      <rect class="n-plain" x="455" y="114" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="512.5" y="126">GPU 2</text>
      <rect class="n-ghost" x="465" y="136" width="95" height="9" rx="3" />
      <rect class="n-ghost" x="465" y="148" width="95" height="9" rx="3" />
      <rect class="n-tip" x="465" y="160" width="95" height="9" rx="3" />
      <rect class="n-ghost" x="465" y="172" width="95" height="9" rx="3" />
      <rect class="n-strong" x="465" y="186" width="95" height="14" rx="3" />
      <text class="t-xs" x="512.5" y="193">aynı batch</text>
      <rect class="n-plain" x="580" y="114" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="637.5" y="126">GPU 3</text>
      <rect class="n-ghost" x="590" y="136" width="95" height="9" rx="3" />
      <rect class="n-ghost" x="590" y="148" width="95" height="9" rx="3" />
      <rect class="n-ghost" x="590" y="160" width="95" height="9" rx="3" />
      <rect class="n-warn" x="590" y="172" width="95" height="9" rx="3" />
      <rect class="n-strong" x="590" y="186" width="95" height="14" rx="3" />
      <text class="t-xs" x="637.5" y="193">aynı batch</text>

      <rect class="n" x="20" y="218" width="170" height="92" rx="6" />
      <text class="t-b" x="105" y="244">Tensör paralelliği</text>
      <text class="t-xs" x="105" y="268">her katman bölünür</text>
      <text class="t-xs t-muted" x="105" y="286">her katmanda iletişim</text>
      <rect class="n-plain" x="205" y="218" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="262.5" y="230">GPU 0</text>
      <rect class="n-ghost" x="215" y="240" width="95" height="9" rx="3" />
      <rect class="n-accent" x="215" y="240" width="23.8" height="9" rx="3" />
      <rect class="n-ghost" x="215" y="252" width="95" height="9" rx="3" />
      <rect class="n-info" x="215" y="252" width="23.8" height="9" rx="3" />
      <rect class="n-ghost" x="215" y="264" width="95" height="9" rx="3" />
      <rect class="n-tip" x="215" y="264" width="23.8" height="9" rx="3" />
      <rect class="n-ghost" x="215" y="276" width="95" height="9" rx="3" />
      <rect class="n-warn" x="215" y="276" width="23.8" height="9" rx="3" />
      <rect class="n-strong" x="215" y="290" width="95" height="14" rx="3" />
      <text class="t-xs" x="262.5" y="297">aynı batch</text>
      <rect class="n-plain" x="330" y="218" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="387.5" y="230">GPU 1</text>
      <rect class="n-ghost" x="340" y="240" width="95" height="9" rx="3" />
      <rect class="n-accent" x="363.8" y="240" width="23.8" height="9" rx="3" />
      <rect class="n-ghost" x="340" y="252" width="95" height="9" rx="3" />
      <rect class="n-info" x="363.8" y="252" width="23.8" height="9" rx="3" />
      <rect class="n-ghost" x="340" y="264" width="95" height="9" rx="3" />
      <rect class="n-tip" x="363.8" y="264" width="23.8" height="9" rx="3" />
      <rect class="n-ghost" x="340" y="276" width="95" height="9" rx="3" />
      <rect class="n-warn" x="363.8" y="276" width="23.8" height="9" rx="3" />
      <rect class="n-strong" x="340" y="290" width="95" height="14" rx="3" />
      <text class="t-xs" x="387.5" y="297">aynı batch</text>
      <rect class="n-plain" x="455" y="218" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="512.5" y="230">GPU 2</text>
      <rect class="n-ghost" x="465" y="240" width="95" height="9" rx="3" />
      <rect class="n-accent" x="512.5" y="240" width="23.8" height="9" rx="3" />
      <rect class="n-ghost" x="465" y="252" width="95" height="9" rx="3" />
      <rect class="n-info" x="512.5" y="252" width="23.8" height="9" rx="3" />
      <rect class="n-ghost" x="465" y="264" width="95" height="9" rx="3" />
      <rect class="n-tip" x="512.5" y="264" width="23.8" height="9" rx="3" />
      <rect class="n-ghost" x="465" y="276" width="95" height="9" rx="3" />
      <rect class="n-warn" x="512.5" y="276" width="23.8" height="9" rx="3" />
      <rect class="n-strong" x="465" y="290" width="95" height="14" rx="3" />
      <text class="t-xs" x="512.5" y="297">aynı batch</text>
      <rect class="n-plain" x="580" y="218" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="637.5" y="230">GPU 3</text>
      <rect class="n-ghost" x="590" y="240" width="95" height="9" rx="3" />
      <rect class="n-accent" x="661.2" y="240" width="23.8" height="9" rx="3" />
      <rect class="n-ghost" x="590" y="252" width="95" height="9" rx="3" />
      <rect class="n-info" x="661.2" y="252" width="23.8" height="9" rx="3" />
      <rect class="n-ghost" x="590" y="264" width="95" height="9" rx="3" />
      <rect class="n-tip" x="661.2" y="264" width="23.8" height="9" rx="3" />
      <rect class="n-ghost" x="590" y="276" width="95" height="9" rx="3" />
      <rect class="n-warn" x="661.2" y="276" width="23.8" height="9" rx="3" />
      <rect class="n-strong" x="590" y="290" width="95" height="14" rx="3" />
      <text class="t-xs" x="637.5" y="297">aynı batch</text>

      <rect class="n" x="20" y="322" width="170" height="92" rx="6" />
      <text class="t-b" x="105" y="348">Dizi ve bağlam</text>
      <text class="t-xs" x="105" y="372">token'lar bölünür</text>
      <text class="t-xs t-muted" x="105" y="390">uzun bağlam için</text>
      <rect class="n-plain" x="205" y="322" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="262.5" y="334">GPU 0</text>
      <rect class="n-accent" x="215" y="344" width="95" height="9" rx="3" />
      <rect class="n-info" x="215" y="356" width="95" height="9" rx="3" />
      <rect class="n-tip" x="215" y="368" width="95" height="9" rx="3" />
      <rect class="n-warn" x="215" y="380" width="95" height="9" rx="3" />
      <rect class="n-strong" x="215" y="394" width="95" height="14" rx="3" />
      <text class="t-xs" x="262.5" y="401">token 1-8K</text>
      <rect class="n-plain" x="330" y="322" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="387.5" y="334">GPU 1</text>
      <rect class="n-accent" x="340" y="344" width="95" height="9" rx="3" />
      <rect class="n-info" x="340" y="356" width="95" height="9" rx="3" />
      <rect class="n-tip" x="340" y="368" width="95" height="9" rx="3" />
      <rect class="n-warn" x="340" y="380" width="95" height="9" rx="3" />
      <rect class="n-strong" x="340" y="394" width="95" height="14" rx="3" />
      <text class="t-xs" x="387.5" y="401">token 8-16K</text>
      <rect class="n-plain" x="455" y="322" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="512.5" y="334">GPU 2</text>
      <rect class="n-accent" x="465" y="344" width="95" height="9" rx="3" />
      <rect class="n-info" x="465" y="356" width="95" height="9" rx="3" />
      <rect class="n-tip" x="465" y="368" width="95" height="9" rx="3" />
      <rect class="n-warn" x="465" y="380" width="95" height="9" rx="3" />
      <rect class="n-strong" x="465" y="394" width="95" height="14" rx="3" />
      <text class="t-xs" x="512.5" y="401">token 16-24K</text>
      <rect class="n-plain" x="580" y="322" width="115" height="92" rx="8" />
      <text class="t-xs t-b t-muted" x="637.5" y="334">GPU 3</text>
      <rect class="n-accent" x="590" y="344" width="95" height="9" rx="3" />
      <rect class="n-info" x="590" y="356" width="95" height="9" rx="3" />
      <rect class="n-tip" x="590" y="368" width="95" height="9" rx="3" />
      <rect class="n-warn" x="590" y="380" width="95" height="9" rx="3" />
      <rect class="n-strong" x="590" y="394" width="95" height="14" rx="3" />
      <text class="t-xs" x="637.5" y="401">token 24-32K</text>

      <rect class="n-accent" x="20" y="426" width="12" height="12" rx="2" />
      <rect class="n-info" x="36" y="426" width="12" height="12" rx="2" />
      <rect class="n-tip" x="52" y="426" width="12" height="12" rx="2" />
      <rect class="n-warn" x="68" y="426" width="12" height="12" rx="2" />
      <text class="t-xs t-start" x="90" y="432">K1–K4: modelin katmanları</text>
      <rect class="n-ghost" x="270" y="426" width="12" height="12" rx="2" />
      <text class="t-xs t-start" x="290" y="432">bu GPU'da olmayan kısım</text>
      <rect class="n-strong" x="470" y="426" width="12" height="12" rx="2" />
      <text class="t-xs t-start" x="490" y="432">GPU'nun işlediği veri</text>
    </svg>
  </DiagramFrame>
</template>
