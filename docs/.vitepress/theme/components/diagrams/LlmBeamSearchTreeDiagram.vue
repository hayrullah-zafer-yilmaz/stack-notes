<template>
  <DiagramFrame caption="Işın genişliği 2 ile iki adımlık arama. Birinci adımda en olası iki aday (çay, peynir) tutulur, simit budanır ve dalı hiç hesaplanmaz. İkinci adımda tutulan iki adayın beş devamı sıralanır ve en iyi ikisi kalır. Açgözlü kod çözme çay içtim'i (0,16) bulur; ışın araması peynir yedim'i (0,21) bulur. Gerçek en iyi dizi simit aldım (0,2375) ise budanan dalda kalmıştır.">
    <svg viewBox="0 0 720 350" role="img" aria-labelledby="lmh6-title lmh6-desc">
      <title id="lmh6-title">Işın genişliği 2 ile ışın araması ağacı</title>
      <desc id="lmh6-desc">Kökte Kahvaltıda yazar. Birinci düzeyde çay 0,40, peynir 0,35 ve simit 0,25 vardır; çay ve peynir vurgulu, simit kesikli çizgiyle budanmış gösterilir. İkinci düzeyde çay'ın altında içtim 0,16, ve 0,14, demledim 0,10; peynir'in altında yedim 0,21 ve ve 0,14; simit'in altında budanmış aldım 0,2375 ve yedim 0,0125 vardır. peynir yedim yeşil ile ışın sonucu, çay içtim açgözlü sonucu olarak işaretlidir.</desc>

      <rect class="n-strong" x="290" y="16" width="140" height="42" rx="6" />
      <text class="t-b" x="360" y="37">Kahvaltıda</text>

      <path class="l-accent" d="M360 58 L160 110" />
      <path class="l-tip" d="M360 58 L410 110" />
      <path class="l l-dash" d="M360 58 L610 110" />

      <rect class="n-accent" x="100" y="110" width="120" height="48" rx="6" />
      <text class="t-b t-on-accent" x="160" y="127">çay</text>
      <text class="t-xs t-on-accent" x="160" y="145">p = 0,40</text>

      <rect class="n-accent" x="350" y="110" width="120" height="48" rx="6" />
      <text class="t-b t-on-accent" x="410" y="127">peynir</text>
      <text class="t-xs t-on-accent" x="410" y="145">p = 0,35</text>

      <rect class="n-ghost" x="550" y="110" width="120" height="48" rx="6" />
      <text class="t-b t-muted" x="610" y="127">simit</text>
      <text class="t-xs t-muted" x="610" y="145">0,25 · budandı</text>

      <path class="l-accent" d="M160 158 L60 212" />
      <path class="l" d="M160 158 L160 212" />
      <path class="l" d="M160 158 L260 212" />
      <path class="l-tip" d="M410 158 L360 212" />
      <path class="l" d="M410 158 L460 212" />
      <path class="l l-dash" d="M610 158 L560 212" />
      <path class="l l-dash" d="M610 158 L660 212" />

      <rect class="n-accent" x="15" y="212" width="90" height="62" rx="6" />
      <text class="t-b t-on-accent" x="60" y="229">içtim</text>
      <text class="t-xs t-on-accent" x="60" y="246">× 0,40</text>
      <text class="t-xs t-on-accent t-b" x="60" y="262">= 0,1600</text>

      <rect class="n" x="115" y="212" width="90" height="62" rx="6" />
      <text class="t-b" x="160" y="229">ve</text>
      <text class="t-xs t-muted" x="160" y="246">× 0,35</text>
      <text class="t-xs t-muted" x="160" y="262">= 0,1400</text>

      <rect class="n" x="215" y="212" width="90" height="62" rx="6" />
      <text class="t-b" x="260" y="229">demledim</text>
      <text class="t-xs t-muted" x="260" y="246">× 0,25</text>
      <text class="t-xs t-muted" x="260" y="262">= 0,1000</text>

      <rect class="n-tip" x="315" y="212" width="90" height="62" rx="6" />
      <text class="t-b t-on-tip" x="360" y="229">yedim</text>
      <text class="t-xs t-on-tip" x="360" y="246">× 0,60</text>
      <text class="t-xs t-on-tip t-b" x="360" y="262">= 0,2100</text>

      <rect class="n" x="415" y="212" width="90" height="62" rx="6" />
      <text class="t-b" x="460" y="229">ve</text>
      <text class="t-xs t-muted" x="460" y="246">× 0,40</text>
      <text class="t-xs t-muted" x="460" y="262">= 0,1400</text>

      <rect class="n-ghost" x="515" y="212" width="90" height="62" rx="6" />
      <text class="t-b t-muted" x="560" y="229">aldım</text>
      <text class="t-xs t-muted" x="560" y="246">× 0,95</text>
      <text class="t-xs t-muted" x="560" y="262">= 0,2375</text>

      <rect class="n-ghost" x="615" y="212" width="90" height="62" rx="6" />
      <text class="t-b t-muted" x="660" y="229">yedim</text>
      <text class="t-xs t-muted" x="660" y="246">× 0,05</text>
      <text class="t-xs t-muted" x="660" y="262">= 0,0125</text>

      <text class="t-xs t-accent t-b" x="60" y="292">açgözlü sonucu</text>
      <text class="t-xs t-tip t-b" x="360" y="292">ışın (k = 2) sonucu</text>
      <text class="t-xs t-warn t-b" x="560" y="292">gerçek en iyi</text>
      <text class="t-xs t-warn" x="560" y="308">ışın bunu hiç görmez</text>

      <rect class="n-accent" x="150" y="322" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="170" y="329">ışında tutuldu</text>
      <rect class="n" x="280" y="322" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="300" y="329">hesaplandı, elendi</text>
      <rect class="n-ghost" x="430" y="322" width="14" height="14" rx="2" />
      <text class="t-xs t-start" x="450" y="329">budanan dal</text>
    </svg>
  </DiagramFrame>
</template>
