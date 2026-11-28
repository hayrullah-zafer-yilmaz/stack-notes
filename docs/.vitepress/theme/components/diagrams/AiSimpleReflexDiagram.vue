<template>
  <DiagramFrame caption="Basit refleks ajan. Algılayıcılardan gelen şimdiki algı, dünyanın şu anki hali olarak yorumlanır. Koşul-eylem kurallarından koşulu tutan ilki eylemi belirler ve eyleyiciler bu eylemi ortama uygular. Ajan geçmişi tutmaz.">
    <svg viewBox="0 0 720 340" role="img" aria-labelledby="yzh5-title yzh5-desc">
      <title id="yzh5-title">Basit refleks ajanın yapısı</title>
      <desc id="yzh5-desc">Kesikli çerçeveli ajanın içinde yukarıdan aşağı algılayıcılar, dünya şu an nasıl, hangi eylemi yapmalıyım ve eyleyiciler kutuları vardır. Soldaki koşul-eylem kuralları kutusu eylem kutusuna bağlanır. Sağdaki ortamdan algılayıcılara algı, eyleyicilerden ortama eylem oku gider.</desc>
      <defs>
        <marker id="yzh5-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-ghost" x="20" y="10" width="520" height="320" rx="10" />
      <text class="t-b t-start" x="40" y="34">Ajan</text>

      <rect class="n-strong" x="580" y="10" width="120" height="320" rx="6" />
      <text class="t-b" x="640" y="170">Ortam</text>

      <rect class="n" x="300" y="30" width="200" height="40" rx="6" />
      <text class="t-sm" x="400" y="50">Algılayıcılar</text>

      <rect class="n-info" x="300" y="110" width="200" height="50" rx="6" />
      <text class="t-sm t-on-info" x="400" y="135">Dünya şu an nasıl?</text>

      <rect class="n-accent" x="300" y="200" width="200" height="50" rx="6" />
      <text class="t-sm t-b t-on-accent" x="400" y="225">Hangi eylemi yapmalıyım?</text>

      <rect class="n" x="300" y="270" width="200" height="40" rx="6" />
      <text class="t-sm" x="400" y="290">Eyleyiciler</text>

      <rect class="n-tip" x="50" y="190" width="200" height="70" rx="6" />
      <text class="t-sm t-b t-on-tip" x="150" y="208">Koşul-eylem kuralları</text>
      <text class="t-xs t-mono t-on-tip" x="150" y="228">kirliyse → Em</text>
      <text class="t-xs t-mono t-on-tip" x="150" y="244">A'daysa → Sağ</text>

      <path class="l" d="M580 50 H504" marker-end="url(#yzh5-ah)" />
      <text class="t-xs t-muted" x="560" y="38">algı</text>
      <path class="l" d="M400 70 V106" marker-end="url(#yzh5-ah)" />
      <path class="l" d="M400 160 V196" marker-end="url(#yzh5-ah)" />
      <path class="l" d="M250 225 H296" marker-end="url(#yzh5-ah)" />
      <path class="l" d="M400 250 V266" marker-end="url(#yzh5-ah)" />
      <path class="l" d="M500 290 H576" marker-end="url(#yzh5-ah)" />
      <text class="t-xs t-muted" x="560" y="278">eylem</text>
    </svg>
  </DiagramFrame>
</template>
