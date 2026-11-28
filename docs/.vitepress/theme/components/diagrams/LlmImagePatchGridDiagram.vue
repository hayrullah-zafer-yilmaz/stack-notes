<template>
  <DiagramFrame caption="Görüntü, piksel piksel değil kare kare işlenir. Claude'un belgelerine göre her kare 28 × 28 pikseldir ve bir görsel token sayılır. 1000 × 1000 piksellik bir görüntü her yönde 36 kareye bölünür ve 36 × 36 = 1.296 görsel token tutar. Şekildeki 6 × 6 ızgara bu bölünmenin küçültülmüş bir çizimidir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="lmb13-title lmb13-desc">
      <title id="lmb13-title">Bir görüntünün karelere bölünüp görsel token'lara çevrilmesi</title>
      <desc id="lmb13-desc">Solda karelere bölünmüş bir görüntü, bir karesi vurgulanmış. Ok sağa, satır satır dizilmiş görsel token kutularına gider. Altta formül kutusu: 1000 bölü 28 yukarı yuvarlanınca 36, 36 çarpı 36 eşittir 1.296 görsel token.</desc>
      <defs>
        <marker id="lmb13-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path class="ah" d="M0 0 L10 5 L0 10 z" />
        </marker>
      </defs>

      <rect class="n-plain" x="40" y="30" width="180" height="180" />
      <rect class="n-accent" x="40" y="30" width="30" height="30" />
      <path class="l l-thin" d="M70 30 V210 M100 30 V210 M130 30 V210 M160 30 V210 M190 30 V210" />
      <path class="l l-thin" d="M40 60 H220 M40 90 H220 M40 120 H220 M40 150 H220 M40 180 H220" />
      <text class="t-xs t-muted" x="130" y="20">1000 piksel</text>
      <text class="t-xs t-muted" x="130" y="228">her kare: 28 × 28 piksel</text>

      <path class="l" d="M230 120 H286" marker-end="url(#lmb13-ah)" />

      <text class="t-xs t-muted" x="490" y="84">satır satır dizilen görsel token'lar</text>
      <rect class="n-accent" x="300" y="100" width="40" height="36" rx="4" />
      <text class="t-xs t-mono t-on-accent" x="320" y="118">g1</text>
      <rect class="n" x="346" y="100" width="40" height="36" rx="4" />
      <text class="t-xs t-mono" x="366" y="118">g2</text>
      <rect class="n" x="392" y="100" width="40" height="36" rx="4" />
      <text class="t-xs t-mono" x="412" y="118">g3</text>
      <rect class="n" x="438" y="100" width="40" height="36" rx="4" />
      <text class="t-xs t-mono" x="458" y="118">g4</text>
      <rect class="n" x="484" y="100" width="40" height="36" rx="4" />
      <text class="t-xs t-mono" x="504" y="118">g5</text>
      <text class="t-b" x="552" y="118">…</text>
      <rect class="n" x="580" y="100" width="70" height="36" rx="4" />
      <text class="t-xs t-mono" x="615" y="118">g1296</text>

      <rect class="n-info" x="300" y="160" width="400" height="60" rx="6" />
      <text class="t-sm t-b t-on-info" x="500" y="180">⌈1000 / 28⌉ × ⌈1000 / 28⌉ = 36 × 36</text>
      <text class="t-xs t-on-info" x="500" y="202">= 1.296 görsel token (⌈ ⌉: yukarı yuvarla)</text>
    </svg>
  </DiagramFrame>
</template>
