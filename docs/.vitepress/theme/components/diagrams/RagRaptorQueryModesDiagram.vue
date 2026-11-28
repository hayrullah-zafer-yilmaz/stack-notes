<template>
  <DiagramFrame caption="RAPTOR ağacında iki arama yolu. Solda ağaçta inerek arama: her düzeyde ilk k düğüm seçilir ve yalnızca onların çocuklarına inilir; her düzeyden kaç düğüm geleceği baştan bellidir. Sağda düzleştirilmiş ağaç: bütün düğümler tek bir havuzda sorguya göre sıralanır ve token bütçesi dolana kadar eklenir; bir soru için özetler, başka bir soru için yapraklar öne çıkabilir. Makalenin denemesinde düzleştirilmiş ağaç daha iyi sonuç verdi.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r11b-title r11b-desc">
      <title id="r11b-title">Ağaçta inerek arama ve düzleştirilmiş ağaçta arama</title>
      <desc id="r11b-desc">Sol panelde bir kök, üç özet ve altı yapraklı küçük bir ağaç var. Seçilen düğümler vurgulu: kök, iki özet ve iki yaprak. Sağ panelde bütün düğümler tek bir sıralı listede duruyor: o1.2 özeti, y5, y4, y6 ve o2.1. Listenin üç elemanından sonra kesikli bir çizgi token bütçesinin bittiği yeri gösteriyor.</desc>
      <defs>
        <marker id="r11b-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="10" y="10" width="340" height="280" rx="10" />
      <text class="t-sm t-b" x="180" y="34">Ağaçta inerek (tree traversal)</text>

      <rect class="n-accent" x="140" y="54" width="80" height="30" rx="6" />
      <text class="t-xs t-on-accent" x="180" y="73">o2.1 kök</text>

      <rect class="n-accent" x="30" y="124" width="84" height="30" rx="6" />
      <text class="t-xs t-on-accent" x="72" y="143">o1.2 özet</text>
      <rect class="n-accent" x="138" y="124" width="84" height="30" rx="6" />
      <text class="t-xs t-on-accent" x="180" y="143">o1.1 özet</text>
      <rect class="n" x="246" y="124" width="84" height="30" rx="6" />
      <text class="t-xs" x="288" y="143">o1.3 özet</text>

      <path class="l-accent" d="M170 84 L82 122" marker-end="url(#r11b-ah)" />
      <path class="l-accent" d="M180 84 L180 122" marker-end="url(#r11b-ah)" />
      <path class="l l-thin l-dash" d="M190 84 L278 122" />

      <rect class="n-accent" x="22" y="194" width="44" height="28" rx="6" />
      <text class="t-xs t-on-accent" x="44" y="212">y5</text>
      <rect class="n-accent" x="74" y="194" width="44" height="28" rx="6" />
      <text class="t-xs t-on-accent" x="96" y="212">y4</text>
      <rect class="n" x="126" y="194" width="44" height="28" rx="6" />
      <text class="t-xs" x="148" y="212">y6</text>
      <rect class="n" x="178" y="194" width="44" height="28" rx="6" />
      <text class="t-xs" x="200" y="212">y1</text>
      <rect class="n" x="230" y="194" width="44" height="28" rx="6" />
      <text class="t-xs" x="252" y="212">y2</text>
      <rect class="n" x="282" y="194" width="44" height="28" rx="6" />
      <text class="t-xs" x="304" y="212">y3</text>

      <path class="l-accent" d="M62 154 L48 192" marker-end="url(#r11b-ah)" />
      <path class="l-accent" d="M80 154 L94 192" marker-end="url(#r11b-ah)" />
      <path class="l l-thin l-dash" d="M100 154 L144 192" />
      <path class="l l-thin l-dash" d="M170 154 L200 192" />
      <path class="l l-thin l-dash" d="M180 154 L250 192" />
      <path class="l l-thin l-dash" d="M190 154 L300 192" />

      <text class="t-xs t-muted" x="180" y="250">her düzeyde ilk k = 2</text>
      <text class="t-xs t-muted" x="180" y="268">her düzeyden gelen düğüm sayısı sabit</text>

      <rect class="n-ghost" x="370" y="10" width="340" height="280" rx="10" />
      <text class="t-sm t-b" x="540" y="34">Düzleştirilmiş ağaç (collapsed tree)</text>
      <text class="t-xs t-muted" x="540" y="56">bütün düğümler tek havuzda, sorguya göre sıralı</text>

      <rect class="n-accent" x="400" y="70" width="280" height="28" rx="6" />
      <text class="t-xs t-on-accent t-start" x="412" y="88">1. o1.2 özet (masraf kuralları)</text>
      <rect class="n-accent" x="400" y="104" width="280" height="28" rx="6" />
      <text class="t-xs t-on-accent t-start" x="412" y="122">2. y5 (taksi masrafı)</text>
      <rect class="n-accent" x="400" y="138" width="280" height="28" rx="6" />
      <text class="t-xs t-on-accent t-start" x="412" y="156">3. y4 (masraf formu)</text>

      <path class="l-warn l-dash" d="M390 178 H690" />
      <text class="t-xs t-b t-warn t-end" x="690" y="174">token bütçesi doldu</text>

      <rect class="n" x="400" y="190" width="280" height="28" rx="6" />
      <text class="t-xs t-muted t-start" x="412" y="208">4. y6 (yemek masrafı)</text>
      <rect class="n" x="400" y="224" width="280" height="28" rx="6" />
      <text class="t-xs t-muted t-start" x="412" y="242">5. o2.1 kök</text>
      <text class="t-xs t-muted" x="540" y="276">soru genelse özetler, ayrıntılıysa yapraklar öne çıkar</text>
    </svg>
  </DiagramFrame>
</template>
