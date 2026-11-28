<template>
  <DiagramFrame caption="Aynı dil çekirdeği, farklı host API'leri: tarayıcıdaki JavaScript ile Node.js'teki JavaScript aynı ECMAScript çekirdeğini paylaşır; aralarındaki fark, ortamın sağladığı API'lerdir.">
    <svg viewBox="0 0 720 326" role="img" aria-labelledby="je-title je-desc">
      <title id="je-title">JavaScript, ECMAScript çekirdeği ile host API'lerinin toplamıdır</title>
      <desc id="je-desc">İki denklem: ECMAScript çekirdeği artı Web API'leri eşittir tarayıcıdaki JavaScript. ECMAScript çekirdeği artı Node.js API'leri eşittir Node.js'teki JavaScript. Altta çekirdekte bulunan, her ortamda aynı olan öğeler listelenir.</desc>

      <rect class="n-accent" x="20" y="24" width="200" height="80" rx="6" />
      <text class="t-b t-on-accent" x="120" y="54">ECMAScript çekirdeği</text>
      <text class="t-xs t-on-accent" x="120" y="78">Dil + yerleşik nesneler</text>
      <text class="t-lg t-muted" x="240" y="64">+</text>
      <rect class="n-info" x="260" y="24" width="220" height="80" rx="6" />
      <text class="t-b t-on-info" x="370" y="54">Web API'leri</text>
      <text class="t-xs t-on-info" x="370" y="78">DOM, fetch, setTimeout, Storage</text>
      <text class="t-lg t-muted" x="500" y="64">=</text>
      <rect class="n-tip" x="520" y="24" width="180" height="80" rx="6" />
      <text class="t-b t-on-tip" x="610" y="54">Tarayıcıdaki</text>
      <text class="t-b t-on-tip" x="610" y="74">JavaScript</text>

      <rect class="n-accent" x="20" y="130" width="200" height="80" rx="6" />
      <text class="t-b t-on-accent" x="120" y="160">ECMAScript çekirdeği</text>
      <text class="t-xs t-on-accent" x="120" y="184">Dil + yerleşik nesneler</text>
      <text class="t-lg t-muted" x="240" y="170">+</text>
      <rect class="n-info" x="260" y="130" width="220" height="80" rx="6" />
      <text class="t-b t-on-info" x="370" y="160">Node.js API'leri</text>
      <text class="t-xs t-on-info" x="370" y="184">fs, process, Buffer, http</text>
      <text class="t-lg t-muted" x="500" y="170">=</text>
      <rect class="n-tip" x="520" y="130" width="180" height="80" rx="6" />
      <text class="t-b t-on-tip" x="610" y="160">Node.js'teki</text>
      <text class="t-b t-on-tip" x="610" y="180">JavaScript</text>

      <rect class="n-ghost" x="20" y="240" width="680" height="66" rx="6" />
      <text class="t-sm t-b" x="360" y="258">Çekirdekte olanlar (her ortamda aynı)</text>
      <text class="t-xs t-mono t-muted" x="360" y="284">let · function · class · Object · Array · Promise · Map · JSON · Math · RegExp</text>
    </svg>
  </DiagramFrame>
</template>
