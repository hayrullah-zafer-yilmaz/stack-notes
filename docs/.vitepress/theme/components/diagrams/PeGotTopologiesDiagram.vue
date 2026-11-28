<template>
  <DiagramFrame caption="Düşünceleri bağlamanın dört yolu; her nokta modelin ürettiği bir düşüncedir, dolu nokta son cevaptır. Düşünce zinciri tek bir yoldur. Öz tutarlılık bağımsız yolları sonda oylar. Düşünce ağacı dallanır ve umutsuz dalları budar. Düşünce çizgesi ise dalları yeniden birleştirebilir ve bir düşünceyi kendi üzerine dönen bir kenarla iyileştirebilir.">
    <svg viewBox="0 0 720 290" role="img" aria-labelledby="ped8-title ped8-desc">
      <title id="ped8-title">Zincir, bağımsız zincirler, ağaç ve çizge</title>
      <desc id="ped8-desc">Dört panel. Düşünce zinciri: dört nokta alt alta. Öz tutarlılık: bir kökten üç ayrı yol çıkar ve sonda bir oylama noktasında toplanır. Düşünce ağacı: kökten iki dal, bir dal ikiye ayrılır, diğer dal çarpı işaretiyle budanır, son cevap tek bir yaprakta. Düşünce çizgesi: kök iki parçaya ayrılır, bir parça kendi üzerine dönen bir okla iyileştirilir, iki parça tek noktada birleşir, birleşim de iyileştirilip son cevaba gider.</desc>
      <defs>
        <marker id="ped8-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="16" width="160" height="256" rx="6" />
      <rect class="n-ghost" x="193" y="16" width="160" height="256" rx="6" />
      <rect class="n-ghost" x="366" y="16" width="160" height="256" rx="6" />
      <rect class="n-ghost" x="539" y="16" width="160" height="256" rx="6" />

      <text class="t-sm t-b" x="100" y="38">Düşünce zinciri</text>
      <text class="t-sm t-b" x="273" y="38">Öz tutarlılık</text>
      <text class="t-sm t-b" x="446" y="38">Düşünce ağacı</text>
      <text class="t-sm t-b" x="619" y="38">Düşünce çizgesi</text>

      <path class="l" d="M100 75 V215" />
      <circle class="dot" cx="100" cy="75" r="8" />
      <circle class="dot" cx="100" cy="122" r="8" />
      <circle class="dot" cx="100" cy="169" r="8" />
      <circle class="dot-accent" cx="100" cy="215" r="8" />

      <path class="l" d="M273 75 L233 122 V169 L273 215" />
      <path class="l" d="M273 75 V215" />
      <path class="l" d="M273 75 L313 122 V169 L273 215" />
      <circle class="dot" cx="273" cy="75" r="8" />
      <circle class="dot" cx="233" cy="122" r="8" />
      <circle class="dot" cx="273" cy="122" r="8" />
      <circle class="dot" cx="313" cy="122" r="8" />
      <circle class="dot" cx="233" cy="169" r="8" />
      <circle class="dot" cx="273" cy="169" r="8" />
      <circle class="dot" cx="313" cy="169" r="8" />
      <circle class="dot-accent" cx="273" cy="215" r="8" />

      <path class="l" d="M446 75 L406 122 L386 169" />
      <path class="l" d="M406 122 L426 169 V215" />
      <path class="l" d="M446 75 L486 122" />
      <path class="l-danger l-dash" d="M486 122 L496 160" />
      <circle class="dot" cx="446" cy="75" r="8" />
      <circle class="dot" cx="406" cy="122" r="8" />
      <circle class="dot" cx="486" cy="122" r="8" />
      <circle class="dot" cx="386" cy="169" r="8" />
      <circle class="dot" cx="426" cy="169" r="8" />
      <text class="t-sm t-b t-danger" x="499" y="172">×</text>
      <circle class="dot-accent" cx="426" cy="215" r="8" />

      <path class="l" d="M619 75 L579 122 L619 169" />
      <path class="l" d="M619 75 L659 122 L619 169" />
      <path class="l" d="M619 169 V215" />
      <path class="l-accent" d="M667 117 C694 100 694 144 669 128" marker-end="url(#ped8-ah)" />
      <path class="l-accent" d="M627 164 C654 147 654 191 629 180" marker-end="url(#ped8-ah)" />
      <circle class="dot" cx="619" cy="75" r="8" />
      <circle class="dot" cx="579" cy="122" r="8" />
      <circle class="dot" cx="659" cy="122" r="8" />
      <circle class="dot" cx="619" cy="169" r="8" />
      <circle class="dot-accent" cx="619" cy="215" r="8" />

      <text class="t-xs t-muted" x="100" y="246">tek öncül, tek yol</text>
      <text class="t-xs t-muted" x="273" y="246">bağımsız yollar, oylama</text>
      <text class="t-xs t-muted" x="446" y="246">dallanır, budanır</text>
      <text class="t-xs t-muted" x="619" y="246">birleşir, iyileşir</text>
    </svg>
  </DiagramFrame>
</template>
