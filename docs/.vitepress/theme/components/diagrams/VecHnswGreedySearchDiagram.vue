<template>
  <DiagramFrame caption="Aynı küçük çizgede iki arama. Solda açgözlü arama (ef = 1) her adımda yalnızca en iyi komşuya geçer: E'den A'ya, A'dan B'ye gider ve B'nin hiçbir komşusu sorguya daha yakın olmadığı için B'de durur. Sağda ef = 3: arama en iyi üç adayı bir listede tutar, ilk adımda biraz daha uzak görünen C'yi de saklar ve C, F üzerinden gerçek en yakın komşu T'ye ulaşır.">
    <svg viewBox="0 0 720 370" role="img" aria-labelledby="vcg2-title vcg2-desc">
      <title id="vcg2-title">Açgözlü arama ile ef aday listeli arama</title>
      <desc id="vcg2-desc">İki panelde aynı yedi düğümlü çizge ve aynı sorgu noktası var. Soldaki panelde oklar E, A, B yolunu izler ve B'de "yerel minimumda takıldı" yazar. Sağdaki panelde oklar E'den hem A'ya hem C'ye gider, sonra C, F ve T yolunu izler; altta "gerçek en yakın komşu bulundu" yazar.</desc>
      <defs>
        <marker id="vcg2-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>
      <rect class="n-ghost" x="10" y="20" width="340" height="330" rx="6" />
      <text class="t-sm t-b" x="180" y="40">ef = 1: açgözlü arama</text>
      <text class="t-xs t-muted" x="180" y="58">her adımda yalnızca en iyi komşu</text>
      <path class="l l-thin" d="M50 250 L120 200" />
      <path class="l l-thin" d="M50 250 L130 295" />
      <path class="l l-thin" d="M120 200 L190 155" />
      <path class="l l-thin" d="M190 155 L215 95" />
      <path class="l l-thin" d="M130 295 L215 290" />
      <path class="l l-thin" d="M215 290 L282 255" />
      <path class="l l-thin" d="M120 200 L130 295" />
      <path class="l l-thin" d="M215 95 L120 200" />
      <path class="l-accent" d="M57 245 L113 205" marker-end="url(#vcg2-ah)" />
      <path class="l-accent" d="M127 196 L182 160" marker-end="url(#vcg2-ah)" />
      <circle class="dot" cx="50" cy="250" r="5" />
      <text class="t-xs t-b" x="50" y="236">E</text>
      <circle class="dot" cx="120" cy="200" r="5" />
      <text class="t-xs t-b" x="120" y="186">A</text>
      <circle class="dot" cx="190" cy="155" r="5" />
      <text class="t-xs t-b" x="190" y="141">B</text>
      <circle class="dot" cx="215" cy="95" r="5" />
      <text class="t-xs t-b" x="215" y="81">D</text>
      <circle class="dot" cx="130" cy="295" r="5" />
      <text class="t-xs t-b" x="130" y="311">C</text>
      <circle class="dot" cx="215" cy="290" r="5" />
      <text class="t-xs t-b" x="215" y="306">F</text>
      <circle class="dot" cx="282" cy="255" r="5" />
      <text class="t-xs t-b" x="282" y="241">T</text>
      <circle class="dot-accent" cx="302" cy="222" r="5" />
      <text class="t-xs t-b t-accent" x="302" y="208">sorgu</text>
      <text class="t-xs t-b t-warn" x="180" y="336">B'de takıldı: yerel minimum</text>
      <rect class="n-ghost" x="370" y="20" width="340" height="330" rx="6" />
      <text class="t-sm t-b" x="540" y="40">ef = 3: aday listesi</text>
      <text class="t-xs t-muted" x="540" y="58">en iyi üç aday saklanır</text>
      <path class="l l-thin" d="M410 250 L480 200" />
      <path class="l l-thin" d="M410 250 L490 295" />
      <path class="l l-thin" d="M480 200 L550 155" />
      <path class="l l-thin" d="M550 155 L575 95" />
      <path class="l l-thin" d="M490 295 L575 290" />
      <path class="l l-thin" d="M575 290 L642 255" />
      <path class="l l-thin" d="M480 200 L490 295" />
      <path class="l l-thin" d="M575 95 L480 200" />
      <path class="l-accent" d="M417 245 L473 205" marker-end="url(#vcg2-ah)" />
      <path class="l-accent" d="M417 254 L482 291" marker-end="url(#vcg2-ah)" />
      <path class="l-accent" d="M487 196 L542 160" marker-end="url(#vcg2-ah)" />
      <path class="l-accent" d="M498 295 L566 291" marker-end="url(#vcg2-ah)" />
      <path class="l-accent" d="M582 286 L634 259" marker-end="url(#vcg2-ah)" />
      <circle class="dot" cx="410" cy="250" r="5" />
      <text class="t-xs t-b" x="410" y="236">E</text>
      <circle class="dot" cx="480" cy="200" r="5" />
      <text class="t-xs t-b" x="480" y="186">A</text>
      <circle class="dot" cx="550" cy="155" r="5" />
      <text class="t-xs t-b" x="550" y="141">B</text>
      <circle class="dot" cx="575" cy="95" r="5" />
      <text class="t-xs t-b" x="575" y="81">D</text>
      <circle class="dot" cx="490" cy="295" r="5" />
      <text class="t-xs t-b" x="490" y="311">C</text>
      <circle class="dot" cx="575" cy="290" r="5" />
      <text class="t-xs t-b" x="575" y="306">F</text>
      <circle class="dot" cx="642" cy="255" r="5" />
      <text class="t-xs t-b" x="642" y="241">T</text>
      <circle class="dot-accent" cx="662" cy="222" r="5" />
      <text class="t-xs t-b t-accent" x="662" y="208">sorgu</text>
      <text class="t-xs t-b t-tip" x="540" y="336">gerçek en yakın komşu T bulundu</text>
    </svg>
  </DiagramFrame>
</template>
