<template>
  <DiagramFrame caption="Aynı harita, bu kez her şehrin altında h değeriyle: o şehirden Eskişehir'e kuş uçuşu uzaklık (koordinatlardan hesaplanıp 10'a yuvarlanmış). Mavi yol A*'ın bulduğu en kısa yoldur (450 km). Turuncu kesikli yol, BFS'nin ve yalnızca h'ye bakan açgözlü aramanın bulduğu yoldur (475 km).">
    <svg viewBox="0 0 720 390" role="img" aria-labelledby="yze7-title yze7-desc">
      <title id="yze7-title">Kuş uçuşu tahminleriyle örnek harita ve bulunan yollar</title>
      <desc id="yze7-desc">Şehirlerin h değerleri: İzmir 330, Manisa 300, Balıkesir 230, Bursa 130, Uşak 160, Denizli 260, Kütahya 60, Afyon 110, Eskişehir 0. A* yolu İzmir, Manisa, Uşak, Kütahya, Eskişehir; toplam 450 km. Diğer yol İzmir, Balıkesir, Bursa, Eskişehir; toplam 475 km.</desc>

      <path class="l-accent" d="M68 250 L230 250" />
      <path class="l-warn l-dash" d="M68 250 L130 70" />
      <path class="l-accent" d="M230 250 L390 250" />
      <path class="l-warn l-dash" d="M130 70 L370 50" />
      <path class="l-warn l-dash" d="M370 50 L630 90" />
      <path class="l l-thin" d="M390 250 L390 340" />
      <path class="l-accent" d="M390 250 L520 160" />
      <path class="l l-thin" d="M390 250 L620 265" />
      <path class="l l-thin" d="M520 160 L620 265" />
      <path class="l-accent" d="M520 160 L630 90" />
      <path class="l l-thin" d="M620 265 L630 90" />

      <rect class="n-plain" x="133" y="241" width="32" height="18" rx="9" />
      <text class="t-xs" x="149" y="250">40</text>
      <rect class="n-plain" x="83" y="151" width="32" height="18" rx="9" />
      <text class="t-xs" x="99" y="160">175</text>
      <rect class="n-plain" x="294" y="241" width="32" height="18" rx="9" />
      <text class="t-xs" x="310" y="250">190</text>
      <rect class="n-plain" x="234" y="51" width="32" height="18" rx="9" />
      <text class="t-xs" x="250" y="60">150</text>
      <rect class="n-plain" x="484" y="61" width="32" height="18" rx="9" />
      <text class="t-xs" x="500" y="70">150</text>
      <rect class="n-plain" x="374" y="286" width="32" height="18" rx="9" />
      <text class="t-xs" x="390" y="295">165</text>
      <rect class="n-plain" x="439" y="196" width="32" height="18" rx="9" />
      <text class="t-xs" x="455" y="205">140</text>
      <rect class="n-plain" x="489" y="249" width="32" height="18" rx="9" />
      <text class="t-xs" x="505" y="258">115</text>
      <rect class="n-plain" x="554" y="204" width="32" height="18" rx="9" />
      <text class="t-xs" x="570" y="213">100</text>
      <rect class="n-plain" x="559" y="116" width="32" height="18" rx="9" />
      <text class="t-xs" x="575" y="125">80</text>
      <rect class="n-plain" x="609" y="166" width="32" height="18" rx="9" />
      <text class="t-xs" x="625" y="175">150</text>

      <rect class="n-accent" x="18" y="228" width="100" height="44" rx="6" />
      <text class="t-b t-on-accent" x="68" y="242">İzmir</text>
      <text class="t-xs t-on-accent" x="68" y="261">h = 330</text>
      <rect class="n" x="180" y="228" width="100" height="44" rx="6" />
      <text class="t-b" x="230" y="242">Manisa</text>
      <text class="t-xs t-muted" x="230" y="261">h = 300</text>
      <rect class="n" x="80" y="48" width="100" height="44" rx="6" />
      <text class="t-b" x="130" y="62">Balıkesir</text>
      <text class="t-xs t-muted" x="130" y="81">h = 230</text>
      <rect class="n" x="320" y="28" width="100" height="44" rx="6" />
      <text class="t-b" x="370" y="42">Bursa</text>
      <text class="t-xs t-muted" x="370" y="61">h = 130</text>
      <rect class="n-tip" x="580" y="68" width="100" height="44" rx="6" />
      <text class="t-b t-on-tip" x="630" y="82">Eskişehir</text>
      <text class="t-xs t-on-tip" x="630" y="101">h = 0</text>
      <rect class="n" x="340" y="228" width="100" height="44" rx="6" />
      <text class="t-b" x="390" y="242">Uşak</text>
      <text class="t-xs t-muted" x="390" y="261">h = 160</text>
      <rect class="n" x="470" y="138" width="100" height="44" rx="6" />
      <text class="t-b" x="520" y="152">Kütahya</text>
      <text class="t-xs t-muted" x="520" y="171">h = 60</text>
      <rect class="n" x="570" y="243" width="100" height="44" rx="6" />
      <text class="t-b" x="620" y="257">Afyon</text>
      <text class="t-xs t-muted" x="620" y="276">h = 110</text>
      <rect class="n" x="340" y="318" width="100" height="44" rx="6" />
      <text class="t-b" x="390" y="332">Denizli</text>
      <text class="t-xs t-muted" x="390" y="351">h = 260</text>

      <path class="l-accent" d="M20 308 H50" />
      <text class="t-xs t-start" x="58" y="308">A*: Manisa, Uşak, Kütahya üzerinden (450 km)</text>
      <path class="l-warn l-dash" d="M20 330 H50" />
      <text class="t-xs t-start" x="58" y="330">BFS ve açgözlü arama (475 km)</text>
      <text class="t-xs t-muted t-start" x="20" y="354">h: Eskişehir'e kuş uçuşu uzaklık (km)</text>
      <text class="t-xs t-muted t-start" x="20" y="374">kenar üzerindeki sayılar: yol uzunluğu (km)</text>
    </svg>
  </DiagramFrame>
</template>
