<template>
  <DiagramFrame caption="HNSW'nin katmanları. En alttaki katman 0 bütün noktaları içerir; her üst katmanda rastgele seçilmiş daha az nokta vardır. Arama en üst katmandaki giriş noktasından başlar, o katmanda sorguya en çok yaklaştıran komşuya geçer ve daha fazla yaklaşamayınca bir alt katmana iner. Üst katmanlar uzun atlamalar, katman 0 ise ince ayar için kullanılır; atlamalı listeye (skip list) benzeyen budur.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="vcg1-title vcg1-desc">
      <title id="vcg1-title">HNSW: katmanlı yakınlık çizgesi ve yukarıdan aşağı arama</title>
      <desc id="vcg1-desc">Üç yatay bant: katman 2'de iki nokta, katman 1'de dört nokta, katman 0'da on üç nokta ve aralarında kenarlar var. Aynı nokta birden çok katmanda bulunuyorsa kesikli dikey çizgiyle bağlı. Vurgulu oklar aramanın yolunu gösterir: katman 2'de soldaki giriş noktasından sağdaki noktaya, katman 1'de bir adım daha sağa, katman 0'da sorgunun yanındaki noktaya.</desc>
      <defs>
        <marker id="vcg1-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="120" y="22" width="590" height="80" rx="6" />
      <text class="t-sm t-b t-start" x="16" y="54">Katman 2</text>
      <text class="t-xs t-muted t-start" x="16" y="72">en az nokta</text>
      <rect class="n-ghost" x="120" y="112" width="590" height="80" rx="6" />
      <text class="t-sm t-b t-start" x="16" y="144">Katman 1</text>
      <text class="t-xs t-muted t-start" x="16" y="162">daha çok nokta</text>
      <rect class="n-ghost" x="120" y="202" width="590" height="80" rx="6" />
      <text class="t-sm t-b t-start" x="16" y="234">Katman 0</text>
      <text class="t-xs t-muted t-start" x="16" y="252">bütün noktalar</text>
      <path class="l l-thin l-dash" d="M150 62 V235" />
      <path class="l l-thin l-dash" d="M330 160 V236" />
      <path class="l l-thin l-dash" d="M510 62 V232" />
      <path class="l l-thin l-dash" d="M650 162 V266" />
      <path class="l l-thin" d="M150 235 L190 268" />
      <path class="l l-thin" d="M150 235 L235 232" />
      <path class="l l-thin" d="M190 268 L235 232" />
      <path class="l l-thin" d="M190 268 L280 262" />
      <path class="l l-thin" d="M235 232 L280 262" />
      <path class="l l-thin" d="M235 232 L330 236" />
      <path class="l l-thin" d="M280 262 L370 270" />
      <path class="l l-thin" d="M330 236 L370 270" />
      <path class="l l-thin" d="M330 236 L420 240" />
      <path class="l l-thin" d="M370 270 L465 268" />
      <path class="l l-thin" d="M420 240 L465 268" />
      <path class="l l-thin" d="M420 240 L510 232" />
      <path class="l l-thin" d="M465 268 L555 266" />
      <path class="l l-thin" d="M510 232 L555 266" />
      <path class="l l-thin" d="M510 232 L600 236" />
      <path class="l l-thin" d="M555 266 L600 236" />
      <path class="l l-thin" d="M555 266 L650 266" />
      <path class="l l-thin" d="M600 236 L650 266" />
      <path class="l l-thin" d="M600 236 L688 240" />
      <path class="l l-thin" d="M650 266 L688 240" />
      <path class="l l-thin" d="M150 152 L330 160" />
      <path class="l l-thin" d="M330 160 L510 148" />
      <path class="l l-thin" d="M510 148 L650 162" />
      <path class="l l-thin" d="M150 62 L510 62" />
      <path class="l-accent" d="M157 62 L500 62" marker-end="url(#vcg1-ah)" />
      <path class="l-accent" d="M517 151 L640 161" marker-end="url(#vcg1-ah)" />
      <path class="l-accent" d="M645 260 L607 241" marker-end="url(#vcg1-ah)" />
      <circle class="dot" cx="150" cy="62" r="5" />
      <circle class="dot" cx="510" cy="62" r="5" />
      <circle class="dot" cx="150" cy="152" r="5" />
      <circle class="dot" cx="330" cy="160" r="5" />
      <circle class="dot" cx="510" cy="148" r="5" />
      <circle class="dot" cx="650" cy="162" r="5" />
      <circle class="dot" cx="150" cy="235" r="5" />
      <circle class="dot" cx="190" cy="268" r="5" />
      <circle class="dot" cx="235" cy="232" r="5" />
      <circle class="dot" cx="280" cy="262" r="5" />
      <circle class="dot" cx="330" cy="236" r="5" />
      <circle class="dot" cx="370" cy="270" r="5" />
      <circle class="dot" cx="420" cy="240" r="5" />
      <circle class="dot" cx="465" cy="268" r="5" />
      <circle class="dot" cx="510" cy="232" r="5" />
      <circle class="dot" cx="555" cy="266" r="5" />
      <circle class="dot" cx="600" cy="236" r="5" />
      <circle class="dot" cx="650" cy="266" r="5" />
      <circle class="dot" cx="688" cy="240" r="5" />
      <circle class="n-ghost" cx="585" cy="62" r="7" />
      <circle class="n-ghost" cx="585" cy="130" r="7" />
      <circle class="dot-accent" cx="585" cy="250" r="5" />
      <text class="t-xs t-b t-accent" x="584" y="282">sorgu</text>
      <text class="t-xs t-muted" x="585" y="40">sorgunun yeri</text>
      <text class="t-xs t-b t-start" x="162" y="40">giriş noktası</text>
    </svg>
  </DiagramFrame>
</template>
