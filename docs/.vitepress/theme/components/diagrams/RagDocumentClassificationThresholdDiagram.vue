<template>
  <DiagramFrame caption="On belgenin elle yazılmış gizlilik puanları (üstteki eksen) ve üç karar kuralı. Dolu noktalar gerçekte gizli, boş noktalar gerçekte açık belgelerdir. 0,5 eşiği üç gizli belgeyi açık sayar; eşiği 0,2'ye indirmek sızıntıyı bire düşürür ama iki açık belgeyi gereksiz yere kısıtlar. Üç yollu kural kararsız bölgeyi bir insana gönderir: sızıntı ve gereksiz kısıt kalmaz, bedeli altı belgelik inceleme işidir.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="r04j-title r04j-desc">
      <title id="r04j-title">Gizlilik sınıflandırmasında eşik seçimi</title>
      <desc id="r04j-desc">Üstte 0'dan 1'e bir eksen ve üzerinde on nokta: açık belgeler 0,03, 0,08, 0,15, 0,35 ve 0,55'te; gizli belgeler 0,12, 0,28, 0,47, 0,81 ve 0,92'de. Altında üç şerit. Eşik 0,5: solda açık bölge, üç sızıntı; sağda gizli bölge, bir gereksiz kısıt. Eşik 0,2: solda açık bölge, bir sızıntı; sağda gizli bölge, iki gereksiz kısıt. Üç yollu kural: 0,1'in altı açık, 0,1 ile 0,6 arası insan incelemesi, 0,6 ve üstü gizli.</desc>

      <text class="t-xs t-muted t-start" x="60" y="22">sınıflandırıcının "gizli" puanı (elle yazılmış)</text>
      <path class="l-axis" d="M60 60 H660" />
      <path class="l l-thin" d="M60 54 V66 M180 54 V66 M300 54 V66 M420 54 V66 M540 54 V66 M660 54 V66" />
      <text class="t-xs t-muted" x="60" y="84">0</text>
      <text class="t-xs t-muted" x="180" y="84">0,2</text>
      <text class="t-xs t-muted" x="300" y="84">0,4</text>
      <text class="t-xs t-muted" x="420" y="84">0,6</text>
      <text class="t-xs t-muted" x="540" y="84">0,8</text>
      <text class="t-xs t-muted" x="660" y="84">1</text>

      <circle class="dot" cx="78" cy="42" r="6" />
      <circle class="dot" cx="108" cy="42" r="6" />
      <circle class="dot" cx="150" cy="42" r="6" />
      <circle class="dot" cx="270" cy="42" r="6" />
      <circle class="dot" cx="390" cy="42" r="6" />
      <circle class="dot-accent" cx="132" cy="42" r="6" />
      <circle class="dot-accent" cx="228" cy="42" r="6" />
      <circle class="dot-accent" cx="342" cy="42" r="6" />
      <circle class="dot-accent" cx="546" cy="42" r="6" />
      <circle class="dot-accent" cx="612" cy="42" r="6" />

      <text class="t-xs t-b t-start" x="60" y="110">Eşik 0,5</text>
      <rect class="n-tip" x="60" y="120" width="300" height="28" rx="4" />
      <text class="t-xs t-on-tip" x="210" y="134">açık · 3 sızıntı</text>
      <rect class="n-warn" x="360" y="120" width="300" height="28" rx="4" />
      <text class="t-xs t-on-warn" x="510" y="134">gizli · 1 gereksiz kısıt</text>

      <text class="t-xs t-b t-start" x="60" y="172">Eşik 0,2</text>
      <rect class="n-tip" x="60" y="182" width="120" height="28" rx="4" />
      <text class="t-xs t-on-tip" x="120" y="196">açık · 1 sızıntı</text>
      <rect class="n-warn" x="180" y="182" width="480" height="28" rx="4" />
      <text class="t-xs t-on-warn" x="420" y="196">gizli · 2 gereksiz kısıt</text>

      <text class="t-xs t-b t-start" x="60" y="234">Üç yollu kural</text>
      <rect class="n-tip" x="60" y="244" width="60" height="28" rx="4" />
      <text class="t-xs t-on-tip" x="90" y="258">açık</text>
      <rect class="n-info" x="120" y="244" width="300" height="28" rx="4" />
      <text class="t-xs t-on-info" x="270" y="258">insan incelemesi · 6 belge</text>
      <rect class="n-warn" x="420" y="244" width="240" height="28" rx="4" />
      <text class="t-xs t-on-warn" x="540" y="258">gizli</text>

      <circle class="dot-accent" cx="66" cy="300" r="5" />
      <text class="t-xs t-muted t-start" x="78" y="300">gerçekte gizli</text>
      <circle class="dot" cx="186" cy="300" r="5" />
      <text class="t-xs t-muted t-start" x="198" y="300">gerçekte açık</text>
    </svg>
  </DiagramFrame>
</template>
