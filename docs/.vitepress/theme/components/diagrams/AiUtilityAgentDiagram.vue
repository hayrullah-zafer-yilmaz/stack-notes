<template>
  <DiagramFrame caption="Fayda tabanlı ajan. Hedef tabanlı ajandan farkı, tahmin ettiği her sonucu bir fayda fonksiyonuyla puanlamasıdır. Ajan yalnızca hedefe ulaşıp ulaşmadığına değil, ne kadar iyi ulaştığına bakar ve beklenen faydası en yüksek eylemi seçer.">
    <svg viewBox="0 0 720 470" role="img" aria-labelledby="yzh10-title yzh10-desc">
      <title id="yzh10-title">Fayda tabanlı ajanın yapısı</title>
      <desc id="yzh10-desc">Ajanın sağ sütununda algılayıcılar, dünya şu an nasıl, bu eylemi yaparsam dünya nasıl olur, bu sonuç ne kadar iyi, hangi eylemi yapmalıyım ve eyleyiciler kutuları yukarıdan aşağı sıralanır. Sol sütunda iç durum, dünya nasıl değişir, eylemlerim ne yapar ve fayda fonksiyonu kutuları vardır. Fayda fonksiyonu, sonucun ne kadar iyi olduğunu soran kutuya bağlanır.</desc>
      <defs>
        <marker id="yzh10-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzh10-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="520" height="450" rx="10" />
      <text class="t-b t-start" x="40" y="34">Ajan</text>

      <rect class="n-strong" x="580" y="10" width="120" height="450" rx="6" />
      <text class="t-b" x="640" y="235">Ortam</text>

      <rect class="n" x="320" y="30" width="200" height="36" rx="6" />
      <text class="t-sm" x="420" y="48">Algılayıcılar</text>

      <rect class="n-info" x="320" y="90" width="200" height="40" rx="6" />
      <text class="t-sm t-on-info" x="420" y="110">Dünya şu an nasıl?</text>

      <rect class="n-info" x="320" y="150" width="200" height="80" rx="6" />
      <text class="t-sm t-on-info" x="420" y="182">Bu eylemi yaparsam</text>
      <text class="t-sm t-on-info" x="420" y="198">dünya nasıl olur?</text>

      <rect class="n-info" x="320" y="256" width="200" height="44" rx="6" />
      <text class="t-sm t-on-info" x="420" y="278">Bu sonuç ne kadar iyi?</text>

      <rect class="n-accent" x="320" y="330" width="200" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="420" y="355">Hangi eylemi yapmalıyım?</text>

      <rect class="n" x="320" y="408" width="200" height="36" rx="6" />
      <text class="t-sm" x="420" y="426">Eyleyiciler</text>

      <rect class="n" x="40" y="90" width="220" height="36" rx="6" />
      <text class="t-sm" x="150" y="108">İç durum</text>
      <rect class="n" x="40" y="150" width="220" height="36" rx="6" />
      <text class="t-sm" x="150" y="168">Dünya nasıl değişir?</text>
      <rect class="n" x="40" y="196" width="220" height="36" rx="6" />
      <text class="t-sm" x="150" y="214">Eylemlerim ne yapar?</text>

      <rect class="n-tip" x="40" y="248" width="220" height="60" rx="6" />
      <text class="t-sm t-b t-on-tip" x="150" y="268">Fayda fonksiyonu</text>
      <text class="t-xs t-on-tip" x="150" y="288">enerji, süre, risk → sayı</text>

      <path class="l" d="M264 108 H316" marker-start="url(#yzh10-ah)" marker-end="url(#yzh10-ah)" />
      <path class="l" d="M260 168 H316" marker-end="url(#yzh10-ah)" />
      <path class="l" d="M260 214 H316" marker-end="url(#yzh10-ah)" />
      <path class="l" d="M260 278 H316" marker-end="url(#yzh10-ah)" />

      <path class="l" d="M580 48 H524" marker-end="url(#yzh10-ah)" />
      <text class="t-xs t-muted" x="560" y="36">algı</text>
      <path class="l" d="M420 66 V86" marker-end="url(#yzh10-ah)" />
      <path class="l" d="M420 130 V146" marker-end="url(#yzh10-ah)" />
      <path class="l" d="M420 230 V252" marker-end="url(#yzh10-ah)" />
      <path class="l-accent" d="M420 300 V326" marker-end="url(#yzh10-ah-accent)" />
      <text class="t-xs t-accent t-start" x="430" y="314">en yüksek fayda</text>
      <path class="l" d="M420 380 V404" marker-end="url(#yzh10-ah)" />
      <path class="l" d="M520 426 H576" marker-end="url(#yzh10-ah)" />
      <text class="t-xs t-muted" x="560" y="414">eylem</text>
    </svg>
  </DiagramFrame>
</template>
