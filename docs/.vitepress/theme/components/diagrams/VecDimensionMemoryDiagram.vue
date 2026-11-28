<template>
  <DiagramFrame caption="Bir milyon vektörün ham bellek ihtiyacı. Geniş çubuklar float32 (sayı başına 4 bayt), içteki ince çubuklar int8 (sayı başına 1 bayt) içindir. Bellek boyutla doğru orantılıdır: 3.072 boyut, 384 boyutun 8 katı yer kaplar. İndeks yapıları ve üst veri bu sayıların üstüne eklenir.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcb10-title vcb10-desc">
      <title id="vcb10-title">Boyuta göre bir milyon vektörün belleği</title>
      <desc id="vcb10-desc">Beş yatay çubuk: 384 boyut 1,43 GiB, 768 boyut 2,86 GiB, 1.024 boyut 3,81 GiB, 1.536 boyut 5,72 GiB, 3.072 boyut 11,44 GiB. Her çubuğun içinde dörtte bir uzunlukta ince bir int8 çubuğu vardır. Altta 0'dan 12'ye GiB ekseni.</desc>

      <rect class="n-accent" x="130" y="18" width="18" height="14" rx="2" />
      <text class="t-xs t-start" x="156" y="25">float32, 4 bayt</text>
      <rect class="n-tip" x="280" y="20" width="18" height="10" rx="2" />
      <text class="t-xs t-start" x="306" y="25">int8, 1 bayt</text>
      <text class="t-sm t-end" x="120" y="70">384 boyut</text>
      <rect class="n-accent" x="130" y="56" width="60" height="28" rx="3" />
      <rect class="n-tip" x="130" y="64" width="15" height="12" rx="2" />
      <text class="t-xs t-mono t-start" x="198" y="70">1,43 GiB</text>
      <text class="t-sm t-end" x="120" y="114">768 boyut</text>
      <rect class="n-accent" x="130" y="100" width="120" height="28" rx="3" />
      <rect class="n-tip" x="130" y="108" width="30" height="12" rx="2" />
      <text class="t-xs t-mono t-start" x="258" y="114">2,86 GiB</text>
      <text class="t-sm t-end" x="120" y="158">1.024 boyut</text>
      <rect class="n-accent" x="130" y="144" width="160" height="28" rx="3" />
      <rect class="n-tip" x="130" y="152" width="40" height="12" rx="2" />
      <text class="t-xs t-mono t-start" x="298" y="158">3,81 GiB</text>
      <text class="t-sm t-end" x="120" y="202">1.536 boyut</text>
      <rect class="n-accent" x="130" y="188" width="240" height="28" rx="3" />
      <rect class="n-tip" x="130" y="196" width="60" height="12" rx="2" />
      <text class="t-xs t-mono t-start" x="378" y="202">5,72 GiB</text>
      <text class="t-sm t-end" x="120" y="246">3.072 boyut</text>
      <rect class="n-accent" x="130" y="232" width="480" height="28" rx="3" />
      <rect class="n-tip" x="130" y="240" width="120" height="12" rx="2" />
      <text class="t-xs t-mono t-start" x="618" y="246">11,44 GiB</text>
      <path class="l-axis" d="M130 270 H634" />
      <path class="l l-thin" d="M130 270 V276" />
      <text class="t-xs t-muted" x="130" y="288">0</text>
      <path class="l l-thin" d="M214 270 V276" />
      <text class="t-xs t-muted" x="214" y="288">2</text>
      <path class="l l-thin" d="M298 270 V276" />
      <text class="t-xs t-muted" x="298" y="288">4</text>
      <path class="l l-thin" d="M382 270 V276" />
      <text class="t-xs t-muted" x="382" y="288">6</text>
      <path class="l l-thin" d="M466 270 V276" />
      <text class="t-xs t-muted" x="466" y="288">8</text>
      <path class="l l-thin" d="M550 270 V276" />
      <text class="t-xs t-muted" x="550" y="288">10</text>
      <path class="l l-thin" d="M634 270 V276" />
      <text class="t-xs t-muted" x="634" y="288">12</text>
      <text class="t-xs t-muted t-start" x="642" y="288">GiB</text>
    </svg>
  </DiagramFrame>
</template>
