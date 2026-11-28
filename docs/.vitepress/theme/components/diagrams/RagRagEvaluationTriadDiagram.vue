<template>
  <DiagramFrame caption="RAG üçlüsü. Üç köşe sorgu, bağlam ve cevaptır; her kenar bir ölçüdür. Üç ölçü de referans cevap istemez. Bu yüzden canlı trafikte hesaplanabilir, ama bağlamın kendisi yanlış ya da eksikse bunu göremez.">
    <svg viewBox="0 0 720 300" role="img" aria-labelledby="r13b-title r13b-desc">
      <title id="r13b-title">RAG üçlüsü: bağlam ilgisi, dayanaklılık ve cevap ilgisi</title>
      <desc id="r13b-desc">Bir üçgen. Üst köşede soru, sol alt köşede bağlam, sağ alt köşede cevap. Soru ile bağlam arasındaki kenar bağlam ilgisi, bağlam ile cevap arasındaki kenar dayanaklılık, soru ile cevap arasındaki kenar cevap ilgisidir. Üçgenin ortasında referans gerekmez notu var.</desc>

      <path class="l-info" d="M330 64 L185 220" />
      <path class="l-info" d="M390 64 L535 220" />
      <path class="l-info" d="M230 242 H490" />

      <rect class="n-strong" x="300" y="20" width="120" height="44" rx="8" />
      <text class="t-sm t-b" x="360" y="42">Soru</text>

      <rect class="n-strong" x="90" y="220" width="140" height="44" rx="8" />
      <text class="t-sm t-b" x="160" y="242">Bağlam</text>

      <rect class="n-strong" x="490" y="220" width="140" height="44" rx="8" />
      <text class="t-sm t-b" x="560" y="242">Cevap</text>

      <text class="t-sm t-b t-info t-end" x="245" y="126">bağlam ilgisi</text>
      <text class="t-xs t-muted t-end" x="245" y="144">parçalar soruyla ilgili mi?</text>

      <text class="t-sm t-b t-info t-start" x="475" y="126">cevap ilgisi</text>
      <text class="t-xs t-muted t-start" x="475" y="144">cevap soruyu karşılıyor mu?</text>

      <text class="t-sm t-b t-info" x="360" y="262">dayanaklılık</text>
      <text class="t-xs t-muted" x="360" y="280">cevap bağlama dayanıyor mu?</text>

      <text class="t-xs t-muted" x="360" y="160">referans cevap gerekmez</text>
    </svg>
  </DiagramFrame>
</template>
