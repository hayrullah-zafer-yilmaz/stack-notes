<template>
  <DiagramFrame caption="Dört GPU ile ZeRO aşamaları. Uzun çubuk, o bilginin tamamının o GPU'da durduğunu; kısa çubuk, GPU'nun yalnızca kendi dörtte birlik parçasını tuttuğunu gösterir. Klasik veri paralelliğinde her GPU her şeyin kopyasını tutar. ZeRO-1 optimize edici durumunu, ZeRO-2 ek olarak gradyanları, ZeRO-3 ise parametreleri de paylaştırır.">
    <svg viewBox="0 0 720 390" role="img" aria-labelledby="lmp1-title lmp1-desc">
      <title id="lmp1-title">ZeRO aşamalarında hangi GPU neyi tutar</title>
      <desc id="lmp1-desc">Dört satır ve dört GPU sütunu. Her hücrede P, G ve O harfli üç çubuk vardır: parametreler, gradyanlar ve optimize edici durumu. Veri paralelliği satırında üç çubuk da her GPU'da tam uzunluktadır. ZeRO-1 satırında O çubuğu kısalır ve her GPU'da farklı bir dörtte bire kayar. ZeRO-2 satırında G ve O kısadır. ZeRO-3 satırında üç çubuk da kısadır.</desc>

      <text class="t-b" x="240" y="24">GPU 1</text>
      <text class="t-b" x="370" y="24">GPU 2</text>
      <text class="t-b" x="500" y="24">GPU 3</text>
      <text class="t-b" x="630" y="24">GPU 4</text>

      <text class="t-b t-start" x="20" y="68">Veri paralelliği</text>
      <text class="t-xs t-muted t-start" x="20" y="88">her şey kopyalanır</text>
      <rect class="n-plain" x="180" y="46" width="120" height="62" rx="6" />
      <rect class="n-plain" x="310" y="46" width="120" height="62" rx="6" />
      <rect class="n-plain" x="440" y="46" width="120" height="62" rx="6" />
      <rect class="n-plain" x="570" y="46" width="120" height="62" rx="6" />
      <text class="t-xs t-b" x="192" y="61">P</text>
      <text class="t-xs t-b" x="192" y="77">G</text>
      <text class="t-xs t-b" x="192" y="93">O</text>
      <text class="t-xs t-b" x="322" y="61">P</text>
      <text class="t-xs t-b" x="322" y="77">G</text>
      <text class="t-xs t-b" x="322" y="93">O</text>
      <text class="t-xs t-b" x="452" y="61">P</text>
      <text class="t-xs t-b" x="452" y="77">G</text>
      <text class="t-xs t-b" x="452" y="93">O</text>
      <text class="t-xs t-b" x="582" y="61">P</text>
      <text class="t-xs t-b" x="582" y="77">G</text>
      <text class="t-xs t-b" x="582" y="93">O</text>
      <rect class="n-accent" x="202" y="55" width="88" height="12" rx="2" />
      <rect class="n-info" x="202" y="71" width="88" height="12" rx="2" />
      <rect class="n-tip" x="202" y="87" width="88" height="12" rx="2" />
      <rect class="n-accent" x="332" y="55" width="88" height="12" rx="2" />
      <rect class="n-info" x="332" y="71" width="88" height="12" rx="2" />
      <rect class="n-tip" x="332" y="87" width="88" height="12" rx="2" />
      <rect class="n-accent" x="462" y="55" width="88" height="12" rx="2" />
      <rect class="n-info" x="462" y="71" width="88" height="12" rx="2" />
      <rect class="n-tip" x="462" y="87" width="88" height="12" rx="2" />
      <rect class="n-accent" x="592" y="55" width="88" height="12" rx="2" />
      <rect class="n-info" x="592" y="71" width="88" height="12" rx="2" />
      <rect class="n-tip" x="592" y="87" width="88" height="12" rx="2" />

      <text class="t-b t-start" x="20" y="140">ZeRO-1</text>
      <text class="t-xs t-muted t-start" x="20" y="160">O paylaştırılır</text>
      <rect class="n-plain" x="180" y="118" width="120" height="62" rx="6" />
      <rect class="n-plain" x="310" y="118" width="120" height="62" rx="6" />
      <rect class="n-plain" x="440" y="118" width="120" height="62" rx="6" />
      <rect class="n-plain" x="570" y="118" width="120" height="62" rx="6" />
      <text class="t-xs t-b" x="192" y="133">P</text>
      <text class="t-xs t-b" x="192" y="149">G</text>
      <text class="t-xs t-b" x="192" y="165">O</text>
      <text class="t-xs t-b" x="322" y="133">P</text>
      <text class="t-xs t-b" x="322" y="149">G</text>
      <text class="t-xs t-b" x="322" y="165">O</text>
      <text class="t-xs t-b" x="452" y="133">P</text>
      <text class="t-xs t-b" x="452" y="149">G</text>
      <text class="t-xs t-b" x="452" y="165">O</text>
      <text class="t-xs t-b" x="582" y="133">P</text>
      <text class="t-xs t-b" x="582" y="149">G</text>
      <text class="t-xs t-b" x="582" y="165">O</text>
      <rect class="n-accent" x="202" y="127" width="88" height="12" rx="2" />
      <rect class="n-info" x="202" y="143" width="88" height="12" rx="2" />
      <rect class="n-tip" x="202" y="159" width="22" height="12" rx="2" />
      <rect class="n-accent" x="332" y="127" width="88" height="12" rx="2" />
      <rect class="n-info" x="332" y="143" width="88" height="12" rx="2" />
      <rect class="n-tip" x="354" y="159" width="22" height="12" rx="2" />
      <rect class="n-accent" x="462" y="127" width="88" height="12" rx="2" />
      <rect class="n-info" x="462" y="143" width="88" height="12" rx="2" />
      <rect class="n-tip" x="506" y="159" width="22" height="12" rx="2" />
      <rect class="n-accent" x="592" y="127" width="88" height="12" rx="2" />
      <rect class="n-info" x="592" y="143" width="88" height="12" rx="2" />
      <rect class="n-tip" x="658" y="159" width="22" height="12" rx="2" />

      <text class="t-b t-start" x="20" y="212">ZeRO-2</text>
      <text class="t-xs t-muted t-start" x="20" y="232">O ve G paylaştırılır</text>
      <rect class="n-plain" x="180" y="190" width="120" height="62" rx="6" />
      <rect class="n-plain" x="310" y="190" width="120" height="62" rx="6" />
      <rect class="n-plain" x="440" y="190" width="120" height="62" rx="6" />
      <rect class="n-plain" x="570" y="190" width="120" height="62" rx="6" />
      <text class="t-xs t-b" x="192" y="205">P</text>
      <text class="t-xs t-b" x="192" y="221">G</text>
      <text class="t-xs t-b" x="192" y="237">O</text>
      <text class="t-xs t-b" x="322" y="205">P</text>
      <text class="t-xs t-b" x="322" y="221">G</text>
      <text class="t-xs t-b" x="322" y="237">O</text>
      <text class="t-xs t-b" x="452" y="205">P</text>
      <text class="t-xs t-b" x="452" y="221">G</text>
      <text class="t-xs t-b" x="452" y="237">O</text>
      <text class="t-xs t-b" x="582" y="205">P</text>
      <text class="t-xs t-b" x="582" y="221">G</text>
      <text class="t-xs t-b" x="582" y="237">O</text>
      <rect class="n-accent" x="202" y="199" width="88" height="12" rx="2" />
      <rect class="n-info" x="202" y="215" width="22" height="12" rx="2" />
      <rect class="n-tip" x="202" y="231" width="22" height="12" rx="2" />
      <rect class="n-accent" x="332" y="199" width="88" height="12" rx="2" />
      <rect class="n-info" x="354" y="215" width="22" height="12" rx="2" />
      <rect class="n-tip" x="354" y="231" width="22" height="12" rx="2" />
      <rect class="n-accent" x="462" y="199" width="88" height="12" rx="2" />
      <rect class="n-info" x="506" y="215" width="22" height="12" rx="2" />
      <rect class="n-tip" x="506" y="231" width="22" height="12" rx="2" />
      <rect class="n-accent" x="592" y="199" width="88" height="12" rx="2" />
      <rect class="n-info" x="658" y="215" width="22" height="12" rx="2" />
      <rect class="n-tip" x="658" y="231" width="22" height="12" rx="2" />

      <text class="t-b t-start" x="20" y="284">ZeRO-3</text>
      <text class="t-xs t-muted t-start" x="20" y="304">O, G ve P paylaştırılır</text>
      <rect class="n-plain" x="180" y="262" width="120" height="62" rx="6" />
      <rect class="n-plain" x="310" y="262" width="120" height="62" rx="6" />
      <rect class="n-plain" x="440" y="262" width="120" height="62" rx="6" />
      <rect class="n-plain" x="570" y="262" width="120" height="62" rx="6" />
      <text class="t-xs t-b" x="192" y="277">P</text>
      <text class="t-xs t-b" x="192" y="293">G</text>
      <text class="t-xs t-b" x="192" y="309">O</text>
      <text class="t-xs t-b" x="322" y="277">P</text>
      <text class="t-xs t-b" x="322" y="293">G</text>
      <text class="t-xs t-b" x="322" y="309">O</text>
      <text class="t-xs t-b" x="452" y="277">P</text>
      <text class="t-xs t-b" x="452" y="293">G</text>
      <text class="t-xs t-b" x="452" y="309">O</text>
      <text class="t-xs t-b" x="582" y="277">P</text>
      <text class="t-xs t-b" x="582" y="293">G</text>
      <text class="t-xs t-b" x="582" y="309">O</text>
      <rect class="n-accent" x="202" y="271" width="22" height="12" rx="2" />
      <rect class="n-info" x="202" y="287" width="22" height="12" rx="2" />
      <rect class="n-tip" x="202" y="303" width="22" height="12" rx="2" />
      <rect class="n-accent" x="354" y="271" width="22" height="12" rx="2" />
      <rect class="n-info" x="354" y="287" width="22" height="12" rx="2" />
      <rect class="n-tip" x="354" y="303" width="22" height="12" rx="2" />
      <rect class="n-accent" x="506" y="271" width="22" height="12" rx="2" />
      <rect class="n-info" x="506" y="287" width="22" height="12" rx="2" />
      <rect class="n-tip" x="506" y="303" width="22" height="12" rx="2" />
      <rect class="n-accent" x="658" y="271" width="22" height="12" rx="2" />
      <rect class="n-info" x="658" y="287" width="22" height="12" rx="2" />
      <rect class="n-tip" x="658" y="303" width="22" height="12" rx="2" />

      <rect class="n-accent" x="20" y="350" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="40" y="356">P: 16 bit parametreler (2 bayt)</text>
      <rect class="n-info" x="245" y="350" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="265" y="356">G: 16 bit gradyanlar (2 bayt)</text>
      <rect class="n-tip" x="462" y="350" width="14" height="12" rx="2" />
      <text class="t-xs t-start" x="482" y="356">O: optimize edici durumu (12 bayt)</text>
    </svg>
  </DiagramFrame>
</template>
