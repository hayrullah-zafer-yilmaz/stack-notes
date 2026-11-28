<template>
  <DiagramFrame caption="GPT-1, GPT-2 ve GPT-3'ün parametre sayıları. Yatay eksen logaritmiktir: eksendeki her işaret bir öncekinin 10 katıdır. İki yılda model yaklaşık 1.500 kat büyüdü, ama mimari neredeyse aynı kaldı. GPT-4 ve sonraki modeller için OpenAI parametre sayısını ve mimari ayrıntılarını açıklamadı; bu satır bilerek boş bırakıldı.">
    <svg viewBox="0 0 720 320" role="img" aria-labelledby="lmj3-title lmj3-desc">
      <title id="lmj3-title">GPT kuşaklarının parametre sayıları</title>
      <desc id="lmj3-desc">Logaritmik eksende üç çubuk: GPT-1 117 milyon, GPT-2 1,5 milyar, GPT-3 175 milyar parametre. Her çubuğun altında yayın tarihi, katman sayısı, gizli boyut ve bağlam uzunluğu yazar. Dördüncü satırda GPT-4 ve sonrası için kesikli, boş bir kutu vardır: parametre sayısı açıklanmadı.</desc>

      <path class="l l-thin" d="M170 284 V291" />
      <text class="t-xs t-muted" x="170" y="304">10 milyon</text>
      <path class="l l-thin" d="M265 284 V291" />
      <text class="t-xs t-muted" x="265" y="304">100 milyon</text>
      <path class="l l-thin" d="M360 284 V291" />
      <text class="t-xs t-muted" x="360" y="304">1 milyar</text>
      <path class="l l-thin" d="M455 284 V291" />
      <text class="t-xs t-muted" x="455" y="304">10 milyar</text>
      <path class="l l-thin" d="M550 284 V291" />
      <text class="t-xs t-muted" x="550" y="304">100 milyar</text>
      <path class="l l-thin" d="M645 284 V291" />
      <text class="t-xs t-muted" x="645" y="304">1 trilyon</text>
      <path class="l-axis" d="M170 284 H646" />
      <text class="t-b t-end" x="158" y="50">GPT-1</text>
      <rect class="n-info" x="170" y="38" width="101" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="279" y="50">117 milyon</text>
      <text class="t-xs t-muted t-start" x="170" y="74">Haziran 2018 · 12 katman · 768 gizli boyut · 512 token bağlam</text>
      <text class="t-b t-end" x="158" y="112">GPT-2</text>
      <rect class="n-info" x="170" y="100" width="207" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="385" y="112">1,5 milyar</text>
      <text class="t-xs t-muted t-start" x="170" y="136">Şubat 2019 · 48 katman · 1.600 gizli boyut · 1.024 token bağlam</text>
      <text class="t-b t-end" x="158" y="174">GPT-3</text>
      <rect class="n-accent" x="170" y="162" width="403" height="24" rx="3" />
      <text class="t-sm t-b t-start" x="581" y="174">175 milyar</text>
      <text class="t-xs t-muted t-start" x="170" y="198">Mayıs 2020 · 96 katman · 12.288 gizli boyut · 2.048 token bağlam</text>
      <text class="t-b t-end" x="158" y="236">GPT-4 ve sonrası</text>
      <rect class="n-ghost" x="170" y="224" width="476" height="24" rx="3" />
      <text class="t-sm t-warn" x="408" y="236">parametre sayısı ve mimari ayrıntılar açıklanmadı</text>
      <text class="t-xs t-muted t-start" x="170" y="260">Mart 2023 · GPT-4 teknik raporu: model boyutu dahil mimari ayrıntı verilmedi</text>
    </svg>
  </DiagramFrame>
</template>
