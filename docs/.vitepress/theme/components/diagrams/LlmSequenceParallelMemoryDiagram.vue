<template>
  <DiagramFrame caption="GPT-3 175B boyutlarında bir katmanın aktivasyon belleği. Tensör paralelliği belleği 2,87 GB'tan 0,58 GB'a indirir ama LayerNorm ve Dropout kısmı bölünmeden kalır. Dizi paralelliği bu kısmı da böler ve toplam, tam olarak 8'e bölünmüş hale gelir: 0,36 GB.">
    <svg viewBox="0 0 720 200" role="img" aria-labelledby="lmo14-title lmo14-desc">
      <title id="lmo14-title">Dizi paralelliğinin aktivasyon belleğine etkisi</title>
      <desc id="lmo14-desc">Üç yatay çubuk: paralellik yokken katman başına 2,87 GB, 8 yönlü tensör paralelliğiyle 0,58 GB, tensör ve dizi paralelliği birlikte 0,36 GB.</desc>

      <text class="t-sm t-end" x="190" y="53">paralellik yok</text>
      <rect class="n-danger" x="200" y="40" width="430.5" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="638.5" y="53">2,87 GB</text>
      <text class="t-sm t-end" x="190" y="93">tensör (t = 8)</text>
      <rect class="n-warn" x="200" y="80" width="87" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="295" y="93">0,58 GB</text>
      <text class="t-sm t-end" x="190" y="133">tensör + dizi (t = 8)</text>
      <rect class="n-tip" x="200" y="120" width="54" height="26" rx="3" />
      <text class="t-sm t-b t-start" x="262" y="133">0,36 GB</text>
      <text class="t-xs t-muted t-start" x="20" y="18">Bir katmanın aktivasyon belleği, bir GPU'da (GPT-3 175B boyutları, s = 2048, b = 1, 16 bit)</text>
      <text class="t-xs t-muted t-start" x="20" y="180">Formül: Korthikanti ve diğerleri (2022), denklem 1, 2 ve 4. Seçici yeniden hesaplama dahil değil.</text>
    </svg>
  </DiagramFrame>
</template>
