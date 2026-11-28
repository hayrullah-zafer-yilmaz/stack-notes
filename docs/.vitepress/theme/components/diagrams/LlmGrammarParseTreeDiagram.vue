<template>
  <DiagramFrame caption="[1,[2]] çıktısının ayrıştırma ağacı. Kelime yazan kutular kuralların adlarıdır (nonterminal); tek karakterlik kutular çıktıda gerçekten görünen karakterlerdir (terminal). Sağdaki eleman kendi içinde yeniden bir liste açar; dilbilgisinin iç içe yapıyı tarif edebilmesi bu özyinelemeden gelir.">
    <svg viewBox="0 0 720 430" role="img" aria-labelledby="lmi7-title lmi7-desc">
      <title id="lmi7-title">Küçük bir liste dilbilgisi için ayrıştırma ağacı</title>
      <desc id="lmi7-desc">Kökte liste kuralı vardır. Altında açılış köşeli parantezi, bir eleman, virgül, bir eleman ve kapanış köşeli parantezi sıralanır. Soldaki eleman rakam kuralına, o da 1 karakterine iner. Sağdaki eleman yeniden liste kuralına iner; bu iç liste açılış parantezi, rakam üzerinden 2 karakteri ve kapanış parantezinden oluşur. Sol altta üç dilbilgisi kuralı yazılıdır, en altta yaprakların soldan sağa okunuşu verilir.</desc>

      <path class="l" d="M360 44 L120 86" />
      <path class="l" d="M360 44 L240 86" />
      <path class="l" d="M360 44 L360 86" />
      <path class="l" d="M360 44 L480 86" />
      <path class="l" d="M360 44 L600 86" />
      <path class="l" d="M240 114 V156" />
      <path class="l" d="M480 114 V156" />
      <path class="l" d="M240 184 V226" />
      <path class="l" d="M480 184 L400 226" />
      <path class="l" d="M480 184 V226" />
      <path class="l" d="M480 184 L560 226" />
      <path class="l" d="M480 254 V296" />
      <path class="l" d="M480 324 V356" />

      <rect class="n-accent" x="320" y="16" width="80" height="28" rx="6" />
      <text class="t-sm t-b t-on-accent" x="360" y="30">liste</text>

      <rect class="n-tip" x="103" y="86" width="34" height="28" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="120" y="100">[</text>
      <rect class="n-accent" x="200" y="86" width="80" height="28" rx="6" />
      <text class="t-sm t-b t-on-accent" x="240" y="100">eleman</text>
      <rect class="n-tip" x="343" y="86" width="34" height="28" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="360" y="100">,</text>
      <rect class="n-accent" x="440" y="86" width="80" height="28" rx="6" />
      <text class="t-sm t-b t-on-accent" x="480" y="100">eleman</text>
      <rect class="n-tip" x="583" y="86" width="34" height="28" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="600" y="100">]</text>

      <rect class="n-accent" x="205" y="156" width="70" height="28" rx="6" />
      <text class="t-sm t-b t-on-accent" x="240" y="170">rakam</text>
      <rect class="n-accent" x="445" y="156" width="70" height="28" rx="6" />
      <text class="t-sm t-b t-on-accent" x="480" y="170">liste</text>

      <rect class="n-tip" x="223" y="226" width="34" height="28" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="240" y="240">1</text>
      <rect class="n-tip" x="383" y="226" width="34" height="28" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="400" y="240">[</text>
      <rect class="n-accent" x="440" y="226" width="80" height="28" rx="6" />
      <text class="t-sm t-b t-on-accent" x="480" y="240">eleman</text>
      <rect class="n-tip" x="543" y="226" width="34" height="28" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="560" y="240">]</text>

      <rect class="n-accent" x="445" y="296" width="70" height="28" rx="6" />
      <text class="t-sm t-b t-on-accent" x="480" y="310">rakam</text>
      <rect class="n-tip" x="463" y="356" width="34" height="28" rx="6" />
      <text class="t-sm t-mono t-on-tip" x="480" y="370">2</text>

      <rect class="n-ghost" x="20" y="286" width="340" height="86" rx="6" />
      <text class="t-xs t-mono t-start" x="34" y="308">liste ::= "[" (eleman ("," eleman)*)? "]"</text>
      <text class="t-xs t-mono t-start" x="34" y="330">eleman ::= rakam | liste</text>
      <text class="t-xs t-mono t-start" x="34" y="352">rakam ::= [0-9]</text>

      <text class="t-sm t-muted" x="360" y="410">yapraklar soldan sağa okunur: [ 1 , [ 2 ] ] → [1,[2]]</text>
    </svg>
  </DiagramFrame>
</template>
