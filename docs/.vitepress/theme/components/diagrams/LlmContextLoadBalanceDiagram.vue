<template>
  <DiagramFrame caption="Nedensel maskede her token yalnızca kendinden önceki token'lara bakar, bu yüzden sondaki token'ların işi daha fazladır. 16 token'ı dört GPU'ya art arda bölmek işi 10 ile 58 arasında dağıtır. Diziyi 8 parçaya bölüp her GPU'ya bir baştan, bir sondan parça vermek işi eşitler: her GPU 34 birim.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="lmo16-title lmo16-desc">
      <title id="lmo16-title">Bağlam paralelliğinde nedensel maskenin yük dengesi</title>
      <desc id="lmo16-desc">İki üçgen dikkat maskesi. Solda satırlar dörder dörder art arda GPU 0, 1, 2 ve 3'e ait; sondaki GPU'nun satırları en uzundur. Sağda satırlar ikişerli parçalar halinde GPU 0, 1, 2, 3, 3, 2, 1, 0 sırasıyla dağıtılmış; her GPU'nun toplam işi 34'tür.</desc>

      <text class="t-b t-start" x="40" y="18">Düz bölme</text>
      <text class="t-xs t-muted t-start" x="40" y="36">satır: sorgu token'ı, dolu kısım: baktığı token'lar</text>
      <rect class="n-ghost" x="40" y="52" width="208" height="208" rx="2" />
      <rect class="n-accent" x="40" y="52" width="13" height="12" rx="1" />
      <rect class="n-accent" x="40" y="65" width="26" height="12" rx="1" />
      <rect class="n-accent" x="40" y="78" width="39" height="12" rx="1" />
      <rect class="n-accent" x="40" y="91" width="52" height="12" rx="1" />
      <rect class="n-info" x="40" y="104" width="65" height="12" rx="1" />
      <rect class="n-info" x="40" y="117" width="78" height="12" rx="1" />
      <rect class="n-info" x="40" y="130" width="91" height="12" rx="1" />
      <rect class="n-info" x="40" y="143" width="104" height="12" rx="1" />
      <rect class="n-tip" x="40" y="156" width="117" height="12" rx="1" />
      <rect class="n-tip" x="40" y="169" width="130" height="12" rx="1" />
      <rect class="n-tip" x="40" y="182" width="143" height="12" rx="1" />
      <rect class="n-tip" x="40" y="195" width="156" height="12" rx="1" />
      <rect class="n-warn" x="40" y="208" width="169" height="12" rx="1" />
      <rect class="n-warn" x="40" y="221" width="182" height="12" rx="1" />
      <rect class="n-warn" x="40" y="234" width="195" height="12" rx="1" />
      <rect class="n-warn" x="40" y="247" width="208" height="12" rx="1" />

      <text class="t-xs t-start" x="258" y="78">GPU 0: iş 10</text>
      <text class="t-xs t-start" x="258" y="130">GPU 1: iş 26</text>
      <text class="t-xs t-start" x="258" y="182">GPU 2: iş 42</text>
      <text class="t-xs t-start" x="258" y="234">GPU 3: iş 58</text>
      <text class="t-sm" x="144" y="286">en yavaş GPU: 58, en hızlı: 10</text>
      <text class="t-b t-start" x="390" y="18">Dengeli bölme (2 × CP parça)</text>
      <text class="t-xs t-muted t-start" x="390" y="36">satır: sorgu token'ı, dolu kısım: baktığı token'lar</text>
      <rect class="n-ghost" x="390" y="52" width="208" height="208" rx="2" />
      <rect class="n-accent" x="390" y="52" width="13" height="12" rx="1" />
      <rect class="n-accent" x="390" y="65" width="26" height="12" rx="1" />
      <rect class="n-info" x="390" y="78" width="39" height="12" rx="1" />
      <rect class="n-info" x="390" y="91" width="52" height="12" rx="1" />
      <rect class="n-tip" x="390" y="104" width="65" height="12" rx="1" />
      <rect class="n-tip" x="390" y="117" width="78" height="12" rx="1" />
      <rect class="n-warn" x="390" y="130" width="91" height="12" rx="1" />
      <rect class="n-warn" x="390" y="143" width="104" height="12" rx="1" />
      <rect class="n-warn" x="390" y="156" width="117" height="12" rx="1" />
      <rect class="n-warn" x="390" y="169" width="130" height="12" rx="1" />
      <rect class="n-tip" x="390" y="182" width="143" height="12" rx="1" />
      <rect class="n-tip" x="390" y="195" width="156" height="12" rx="1" />
      <rect class="n-info" x="390" y="208" width="169" height="12" rx="1" />
      <rect class="n-info" x="390" y="221" width="182" height="12" rx="1" />
      <rect class="n-accent" x="390" y="234" width="195" height="12" rx="1" />
      <rect class="n-accent" x="390" y="247" width="208" height="12" rx="1" />

      <text class="t-xs t-start" x="608" y="65">GPU 0</text>
      <text class="t-xs t-start" x="608" y="91">GPU 1</text>
      <text class="t-xs t-start" x="608" y="117">GPU 2</text>
      <text class="t-xs t-start" x="608" y="143">GPU 3</text>
      <text class="t-xs t-start" x="608" y="169">GPU 3</text>
      <text class="t-xs t-start" x="608" y="195">GPU 2</text>
      <text class="t-xs t-start" x="608" y="221">GPU 1</text>
      <text class="t-xs t-start" x="608" y="247">GPU 0</text>
      <text class="t-sm" x="494" y="286">her GPU: iş 34</text>
    </svg>
  </DiagramFrame>
</template>
