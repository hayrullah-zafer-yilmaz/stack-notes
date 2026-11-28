<template>
  <DiagramFrame caption="Model tabanlı refleks ajan. Ajan, şimdiki algıyı iç durumuyla birleştirir. Dünyanın kendi kendine nasıl değiştiğini ve kendi eylemlerinin ne yaptığını bildiği için göremediği yerleri de tahmin eder. Kurallar bu tahmine bakarak eylemi seçer; iç durum her turda güncellenir.">
    <svg viewBox="0 0 720 400" role="img" aria-labelledby="yzh6-title yzh6-desc">
      <title id="yzh6-title">Model tabanlı refleks ajanın yapısı</title>
      <desc id="yzh6-desc">Ajanın sağ sütununda algılayıcılar, uzun bir dünya şu an nasıl kutusu, hangi eylemi yapmalıyım ve eyleyiciler kutuları vardır. Sol sütunda iç durum, dünya nasıl değişir, eylemlerim ne yapar ve koşul-eylem kuralları kutuları yer alır. İlk üç sol kutu dünya kutusuna, kurallar ise eylem kutusuna bağlanır. İç durum ile dünya kutusu arasındaki ok iki yönlüdür.</desc>
      <defs>
        <marker id="yzh6-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
        <marker id="yzh6-ah-accent" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah-accent" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="520" height="380" rx="10" />
      <text class="t-b t-start" x="40" y="34">Ajan</text>

      <rect class="n-strong" x="580" y="10" width="120" height="380" rx="6" />
      <text class="t-b" x="640" y="200">Ortam</text>

      <rect class="n" x="320" y="30" width="200" height="40" rx="6" />
      <text class="t-sm" x="420" y="50">Algılayıcılar</text>

      <rect class="n-info" x="320" y="100" width="200" height="130" rx="6" />
      <text class="t-sm t-on-info" x="420" y="150">Dünya şu an</text>
      <text class="t-sm t-on-info" x="420" y="168">nasıl?</text>
      <text class="t-xs t-on-info" x="420" y="192">algı + iç durum</text>

      <rect class="n-accent" x="320" y="280" width="200" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="420" y="305">Hangi eylemi yapmalıyım?</text>

      <rect class="n" x="320" y="346" width="200" height="34" rx="6" />
      <text class="t-sm" x="420" y="363">Eyleyiciler</text>

      <rect class="n-accent" x="40" y="100" width="220" height="36" rx="6" />
      <text class="t-sm t-b t-on-accent" x="150" y="118">İç durum</text>
      <rect class="n" x="40" y="147" width="220" height="36" rx="6" />
      <text class="t-sm" x="150" y="165">Dünya nasıl değişir?</text>
      <rect class="n" x="40" y="194" width="220" height="36" rx="6" />
      <text class="t-sm" x="150" y="212">Eylemlerim ne yapar?</text>

      <rect class="n-tip" x="40" y="270" width="220" height="70" rx="6" />
      <text class="t-sm t-b t-on-tip" x="150" y="288">Koşul-eylem kuralları</text>
      <text class="t-xs t-mono t-on-tip" x="150" y="308">kirliyse → Em</text>
      <text class="t-xs t-mono t-on-tip" x="150" y="324">ikisi de temizse → Bekle</text>

      <path class="l-accent" d="M264 118 H316" marker-start="url(#yzh6-ah-accent)" marker-end="url(#yzh6-ah-accent)" />
      <path class="l" d="M260 165 H316" marker-end="url(#yzh6-ah)" />
      <path class="l" d="M260 212 H316" marker-end="url(#yzh6-ah)" />

      <path class="l" d="M580 50 H524" marker-end="url(#yzh6-ah)" />
      <text class="t-xs t-muted" x="560" y="38">algı</text>
      <path class="l" d="M420 70 V96" marker-end="url(#yzh6-ah)" />
      <path class="l" d="M420 230 V276" marker-end="url(#yzh6-ah)" />
      <path class="l" d="M260 305 H316" marker-end="url(#yzh6-ah)" />
      <path class="l" d="M420 330 V342" marker-end="url(#yzh6-ah)" />
      <path class="l" d="M520 363 H576" marker-end="url(#yzh6-ah)" />
      <text class="t-xs t-muted" x="560" y="351">eylem</text>
    </svg>
  </DiagramFrame>
</template>
