<template>
  <DiagramFrame caption="768 boyutlu tek bir vektörün sayı türüne göre kapladığı yer ve bir milyon vektör için toplam. float16 yarı yer kaplar, int8 dörtte bir, ikili (her boyut için 1 bit) otuz ikide bir. Küçülen her adım biraz hassasiyet kaybettirir. Bu hesaba indeksin ve üst verinin yeri dahil değildir.">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="vce6-title vce6-desc">
      <title id="vce6-title">Sayı türüne göre vektör boyutu</title>
      <desc id="vce6-desc">Dört yatay çubuk. float32: 3072 bayt, bir milyon vektörde 2,86 GiB. float16: 1536 bayt, 1,43 GiB. int8: 768 bayt, 0,72 GiB. İkili: 96 bayt, 0,09 GiB.</desc>

      <text class="t-xs t-muted t-start" x="20" y="26">Sayı türü</text>
      <text class="t-xs t-muted t-start" x="140" y="26">Bir vektör (768 boyut)</text>
      <text class="t-xs t-muted t-end" x="700" y="26">1 milyon vektör</text>
      <path class="l l-thin" d="M20 40 H700" />

      <text class="t-sm t-mono t-start" x="20" y="68">float32</text>
      <text class="t-xs t-muted t-start" x="20" y="84">4 bayt/sayı</text>
      <rect class="n-accent" x="140" y="58" width="420" height="28" rx="4" />
      <text class="t-sm t-on-accent" x="350" y="72">3072 bayt</text>
      <text class="t-sm t-mono t-end" x="700" y="72">2,86 GiB</text>

      <text class="t-sm t-mono t-start" x="20" y="118">float16</text>
      <text class="t-xs t-muted t-start" x="20" y="134">2 bayt/sayı</text>
      <rect class="n-info" x="140" y="108" width="210" height="28" rx="4" />
      <text class="t-sm t-on-info" x="245" y="122">1536 bayt</text>
      <text class="t-sm t-mono t-end" x="700" y="122">1,43 GiB</text>

      <text class="t-sm t-mono t-start" x="20" y="168">int8</text>
      <text class="t-xs t-muted t-start" x="20" y="184">1 bayt/sayı</text>
      <rect class="n-tip" x="140" y="158" width="105" height="28" rx="4" />
      <text class="t-sm t-on-tip" x="192" y="172">768 bayt</text>
      <text class="t-sm t-mono t-end" x="700" y="172">0,72 GiB</text>

      <text class="t-sm t-mono t-start" x="20" y="218">ikili</text>
      <text class="t-xs t-muted t-start" x="20" y="234">1 bit/sayı</text>
      <rect class="n-warn" x="140" y="208" width="13" height="28" rx="2" />
      <text class="t-sm t-start" x="162" y="222">96 bayt</text>
      <text class="t-sm t-mono t-end" x="700" y="222">0,09 GiB</text>
    </svg>
  </DiagramFrame>
</template>
